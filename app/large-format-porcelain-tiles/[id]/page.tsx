/* eslint-disable */
import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/collections/ProductDetailClient";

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

export function generateStaticParams() {
  const productsDir = path.join(process.cwd(), "public", "images", "products");
  const ids = new Set<string>();

  if (fs.existsSync(productsDir)) {
    const sizeFolders = fs.readdirSync(productsDir, { withFileTypes: true })
      .filter(dirent => dirent.isDirectory())
      .map(dirent => dirent.name);

    for (const size of sizeFolders) {
      const lowerSize = size.toLowerCase();
      if (!lowerSize.includes("600x1200") && !lowerSize.includes("800x1600") && !lowerSize.includes("1200x1800")) {
        continue;
      }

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
          productName = productName.replace(/\.(jpg|jpeg|png|webp|avif)$/i, "");
          const baseName = getBaseName(productName);
          const id = encodeURIComponent(baseName.replace(/\s+/g, '-').toLowerCase());
          ids.add(id);
        }
      }
    }
  }

  return Array.from(ids).map(id => ({ id }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const productsDir = path.join(process.cwd(), "public", "images", "products");
  const previewsDir = path.join(process.cwd(), "public", "images", "previews");
  const products: any[] = [];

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
      const lowerSize = size.toLowerCase();
      if (!lowerSize.includes("600x1200") && !lowerSize.includes("800x1600") && !lowerSize.includes("1200x1800")) {
        continue;
      }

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
  }

  // Group products by base name
  const groupedMap = new Map<string, any>();
  products.forEach(p => {
    const baseName = getBaseName(p.name);
    const groupId = encodeURIComponent(baseName.replace(/\s+/g, '-').toLowerCase());
    if (!groupedMap.has(groupId)) {
      groupedMap.set(groupId, {
        id: groupId,
        baseName: baseName,
        name: baseName,
        size: p.size,
        category: p.category,
        variations: []
      });
    }
    groupedMap.get(groupId).variations.push(p);
  });

  const matchedGroup = groupedMap.get(id);

  if (!matchedGroup || matchedGroup.variations.length === 0) {
    notFound();
  }

  return <ProductDetailClient group={matchedGroup} />;
}
