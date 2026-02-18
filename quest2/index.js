import fs from "fs";
import { PDFDocument } from "pdf-lib";

(async function mergePDFs() {
  if (process.argv.length !== 5) {
    console.log("Usage: node index.js <pdfA> <pdfB> <output>");
    process.exit(1);
  }
  const pdfABytes = fs.readFileSync(process.argv[2]);
  const pdfBBytes = fs.readFileSync(process.argv[3]);

  const pdfA = await PDFDocument.load(pdfABytes);
  const pdfB = await PDFDocument.load(pdfBBytes);

  const mergedPdf = await PDFDocument.create();

  const pagesA = await mergedPdf.copyPages(pdfA, pdfA.getPageIndices());
  pagesA.forEach((page) => mergedPdf.addPage(page));

  const pagesB = await mergedPdf.copyPages(pdfB, pdfB.getPageIndices());
  pagesB.forEach((page) => mergedPdf.addPage(page));

  const mergedBytes = await mergedPdf.save();
  fs.writeFileSync(process.argv[4], mergedBytes);

  console.log(`✅ Merged PDF created: ${process.argv[4]}`);
})();
