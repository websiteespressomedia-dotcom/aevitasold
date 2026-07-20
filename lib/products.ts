import fs from "fs";
import path from "path";

export interface RawProduct {
  name: string;
  image: string;
  previewImage: string;
  size: string;
  category: string;
}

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
    .replace(/_r\d+.*$/gi, "")
    .replace(/\sr\d+.*$/gi, "")
    .replace(/_hl_.*$/gi, "")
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

export function getAllProducts(): RawProduct[] {
  const productsDir = path.join(process.cwd(), "public", "images", "products");
  const previewsDir = path.join(process.cwd(), "public", "images", "previews");
  const products: RawProduct[] = [];

  if (!fs.existsSync(productsDir)) return products;

  // Read preview files
  const previewFiles = getFilesRecursively(previewsDir).map(p => {
    const rel = path.relative(path.join(previewsDir, "..", ".."), p).replace(/\\/g, "/");
    const encodedPath = rel.split('/').map(segment => encodeURIComponent(segment)).join('/');
    return {
      name: path.parse(p).name,
      path: "/" + encodedPath
    };
  });

  const sizeFolders = fs.readdirSync(productsDir, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name);

  for (const size of sizeFolders) {
    const sizeDirPath = path.join(productsDir, size);
    
    // Read all contents in the size directory
    const sizeContents = fs.readdirSync(sizeDirPath, { withFileTypes: true });

    // Handle files directly under the size directory (e.g. 600x1200)
    const directFiles = sizeContents
      .filter(dirent => dirent.isFile() && /\.(jpg|jpeg|png|webp|avif)$/i.test(dirent.name))
      .map(dirent => dirent.name);

    for (const file of directFiles) {
      let productName = path.parse(file).name;
      productName = productName.replace(/\.(jpg|jpeg|png|webp|avif)$/i, "");
      const productPublicPath = `/images/products/${encodeURIComponent(size)}/${encodeURIComponent(file)}`;
      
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
        previewImage: bestScore > 50 ? bestMatch.path : productPublicPath,
        size: size,
        category: "Standard" // default finish category
      });
    }

    // Handle subdirectories under the size directory (e.g. 1200x1800/Glossy)
    const finishFolders = sizeContents
      .filter(dirent => dirent.isDirectory())
      .map(dirent => dirent.name);

    for (const finish of finishFolders) {
      const finishDirPath = path.join(sizeDirPath, finish);
      const files = fs.readdirSync(finishDirPath, { withFileTypes: true })
        .filter(dirent => dirent.isFile() && /\.(jpg|jpeg|png|webp|avif)$/i.test(dirent.name))
        .map(dirent => dirent.name);

      for (const file of files) {
        let productName = path.parse(file).name;
        productName = productName.replace(/\.(jpg|jpeg|png|webp|avif)$/i, "");
        const productPublicPath = `/images/products/${encodeURIComponent(size)}/${encodeURIComponent(finish)}/${encodeURIComponent(file)}`;
        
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
          previewImage: bestScore > 50 ? bestMatch.path : productPublicPath,
          size: size,
          category: finish
        });
      }
    }
  }

  return products;
}

export function getBaseName(fileName: string): string {
  let name = fileName.replace(/\.[^/.]+$/, "").toUpperCase();
  name = name.replace(/_EN/g, "");
  name = name.replace(/_?F\d+/g, "");
  name = name.replace(/\(IDKC-005\)/g, "");
  name = name.replace(/COPY/g, "");
  name = name.replace(/\(\d+\)/g, "");
  name = name.replace(/_R\d+.*$/i, "");
  name = name.replace(/\sR\d+.*$/i, "");
  name = name.replace(/_HL.*$/i, "");
  name = name.replace(/\s\d+[A-Z]?$/i, "");
  
  let words = name.split(/[\s_-]+/);
  words = words.filter(w => w.length > 0);
  return words.join(" ");
}
