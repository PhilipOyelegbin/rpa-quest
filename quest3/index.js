import fs from "fs";
import { PDFParse } from "pdf-parse";
import { PDFDocument } from "pdf-lib";
import * as fontkit from "fontkit";
import translate from "google-translate-api-x";

async function translatePDF(inputPath, outputPath) {
  const dataBuffer = fs.readFileSync(inputPath);
  const parser = new PDFParse({ data: dataBuffer });
  const pdfData = await parser.getText();
  const koreanText = pdfData.text;
  console.log("✅ Extracted Korean text...");

  function splitText(text, maxLength = 500) {
    const chunks = [];
    let current = "";
    for (const line of text.split("\n")) {
      if ((current + line).length > maxLength) {
        chunks.push(current.trim());
        current = line;
      } else {
        current += " " + line;
      }
    }
    if (current) chunks.push(current.trim());
    return chunks;
  }

  const chunks = splitText(koreanText);
  const translations = [];

  for (const chunk of chunks) {
    try {
      const res = await translate(chunk, {
        from: "ko",
        to: "en",
        forceBatch: false,
        rejectOnPartialFail: false,
      });
      translations.push(res.text);
    } catch (err) {
      console.error("⚠️ Chunk failed:", err.message);
      translations.push("");
    }
  }

  const englishText = translations.join("\n");
  console.log("✅ Translation complete...");

  const pdfDoc = await PDFDocument.create();
  pdfDoc.registerFontkit(fontkit);

  const fontBytes = fs.readFileSync("./font/NotoSansKR-Regular.ttf");
  const font = await pdfDoc.embedFont(fontBytes);

  let page = pdfDoc.addPage();
  const { width, height } = page.getSize();
  const fontSize = 12;
  let y = height - 50;

  const lines = englishText.split("\n");
  for (const line of lines) {
    page.drawText(line, { x: 50, y, size: fontSize, font });
    y -= fontSize + 4;
    if (y < 50) {
      page = pdfDoc.addPage();
      y = height - 50;
    }
  }

  const pdfBytes = await pdfDoc.save();
  fs.writeFileSync(outputPath, pdfBytes);

  console.log(`✅ Translated PDF saved as ${outputPath}`);
}

(async () => {
  if (process.argv.length < 4) {
    console.error("Usage: node index.js <input.pdf> <output.pdf>");
    process.exit(1);
  }
  await translatePDF(process.argv[2], process.argv[3]);
})();
