import AdmZip from 'adm-zip';
import fs from 'fs';
import path from 'path';

try {
  console.log("=== Preparing to zip the project using adm-zip ===");
  
  // Make sure public directory exists
  if (!fs.existsSync('public')) {
    fs.mkdirSync('public', { recursive: true });
  }

  // Delete existing zip/tar fallback to prevent recursive inclusion
  if (fs.existsSync('public/project.zip')) {
    fs.unlinkSync('public/project.zip');
  }
  if (fs.existsSync('public/project.tar.gz')) {
    fs.unlinkSync('public/project.tar.gz');
  }

  const zip = new AdmZip();

  const excludeDirs = ['node_modules', 'dist', '.git', '.vite'];
  const excludeFiles = ['project.zip', 'project.tar.gz', 'zip-project.js'];

  const items = fs.readdirSync('.');
  for (const item of items) {
    const stat = fs.statSync(item);
    if (stat.isDirectory()) {
      if (!excludeDirs.includes(item)) {
        console.log(`Adding folder: ${item}`);
        zip.addLocalFolder(item, item);
      }
    } else {
      if (!excludeFiles.includes(item)) {
        console.log(`Adding file: ${item}`);
        zip.addLocalFile(item);
      }
    }
  }

  zip.writeZip('public/project.zip');
  console.log("=== Project successfully zipped into public/project.zip ===");
} catch (error) {
  console.error("Native zip failed:", error);
}
