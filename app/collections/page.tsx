/* eslint-disable */
import fs from "fs";
import path from "path";
import CollectionsClient from "./CollectionsClient";

function getFilesRecursively(dir: string): string[] {
  let results: string[] = [];
  if (!fs.existsSync(dir)) return results;
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getFilesRecursively(filePath));
    } else {
      if (/\.(jpg|jpeg|png|webp|avif)$/i.test(file)) {
        results.push(filePath);
      }
    }
  });
  return results;
}

function matchScore(prodName: string, prevName: string): number {
  const cleanProdExt = prodName.replace(/\.(jpg|jpeg|png|webp|gif|avif)$/i, "");
  const cleanPrevExt = prevName.replace(/\.(jpg|jpeg|png|webp|gif|avif)$/i, "");

  const p = cleanProdExt.toLowerCase().replace(/[^a-z0-9]/g, "");
  const v = cleanPrevExt.toLowerCase().replace(/[^a-z0-9]/g, "");
  
  if ((p === "n" || p === "n2" || p === "n3") && v === "icebrown") return 100;

  const cleanProd = cleanProdExt.toLowerCase()
    .replace(/\(idkc-005\)/g, "")
    .replace(/f\d+.*$/g, "")
    .replace(/copy/g, "")
    .replace(/[^a-z0-9]/g, "");
    
  const cleanPrev = cleanPrevExt.toLowerCase()
    .replace(/2k/g, "")
    .replace(/_en/g, "")
    .replace(/[^a-z0-9]/g, "");

  if (cleanProd === cleanPrev) return 90;
  if (cleanProd.includes(cleanPrev) || cleanPrev.includes(cleanProd)) return 80;
  if (p.includes(v) || v.includes(p)) return 70;
  return 0;
}

function getBaseName(fileName: string): string {
  let name = fileName.replace(/\.[^/.]+$/, "").toUpperCase();
  name = name.replace(/_EN/g, "");
  name = name.replace(/_?F\d+/g, "");
  name = name.replace(/\(IDKC-005\)/g, "");
  name = name.replace(/COPY/g, "");
  name = name.replace(/\(\d+\)/g, "");
  
  let words = name.split(/[\s_-]+/);
  words = words.filter(w => w.length > 0);
  return words.join(" ");
}

// Since we read the filesystem at build/request time, this must be a Server Component
export default function CollectionsPage() {
  const productsDir = path.join(process.cwd(), "public", "images", "products");
  const previewsDir = path.join(process.cwd(), "public", "images", "previews");
  const products: any[] = [];

  // Read preview files
  const previewFiles = getFilesRecursively(previewsDir).map(p => {
    const rel = path.relative(path.join(previewsDir, "..", ".."), p).replace(/\\/g, "/");
    const encodedPath = rel.split('/').map(segment => encodeURIComponent(segment)).join('/');
    return {
      name: path.parse(p).name,
      path: "/" + encodedPath
    };
  });
  
  if (fs.existsSync(productsDir)) {
    const sizeFolders = fs.readdirSync(productsDir, { withFileTypes: true })
      .filter(dirent => dirent.isDirectory())
      .map(dirent => dirent.name);

    for (const size of sizeFolders) {
      const sizeDirPath = path.join(productsDir, size);
      
      const finishFolders = fs.readdirSync(sizeDirPath, { withFileTypes: true })
        .filter(dirent => dirent.isDirectory())
        .map(dirent => dirent.name);

      for (const finish of finishFolders) {
        const finishDirPath = path.join(sizeDirPath, finish);
        
        const files = fs.readdirSync(finishDirPath, { withFileTypes: true })
          .filter(dirent => dirent.isFile() && /\.(jpg|jpeg|png|webp|avif)$/i.test(dirent.name))
          .map(dirent => dirent.name);

        for (const file of files) {
          let productName = path.parse(file).name;
          // Handle cases with double extensions like .jpg.jpg or .png.jpg
          productName = productName.replace(/\.(jpg|jpeg|png|webp|avif)$/i, "");
          const productPublicPath = `/images/products/${encodeURIComponent(size)}/${encodeURIComponent(finish)}/${encodeURIComponent(file)}`;
          
          // Match the product with the best preview image
          let bestMatch: any = null;
          let bestScore = 0;
          for (const prev of previewFiles) {
            const score = matchScore(productName, prev.name);
            if (score > bestScore) {
              bestScore = score;
              bestMatch = prev;
            }
          }

          products.push({
            name: productName,
            image: productPublicPath,
            previewImage: bestScore > 50 ? bestMatch.path : productPublicPath, // fallback to normal product image if no preview
            size: size,
            category: finish
          });
        }
      }
    }
  }

  // Group products by base name
  const groupedMap = new Map<string, any>();
  products.forEach(p => {
    const baseName = getBaseName(p.name);
    if (!groupedMap.has(baseName)) {
      groupedMap.set(baseName, {
        id: encodeURIComponent(baseName.replace(/\s+/g, '-').toLowerCase()),
        baseName: baseName,
        name: baseName, // for backwards compatibility with the listing component's search
        image: p.image,
        previewImage: p.previewImage,
        size: p.size,
        category: p.category,
        variations: []
      });
    }
    groupedMap.get(baseName).variations.push(p);
  });

  const groupedProducts = Array.from(groupedMap.values());

  return <CollectionsClient products={groupedProducts} />;
}
