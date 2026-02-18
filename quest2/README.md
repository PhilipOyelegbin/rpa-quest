# Merging PDFs

Merge two PDF files into a single document.

---

## Requirements

1. Merge PDFs: Combine a 10-page PDF (A) and a 3-page PDF (B) into one 13-page document.
2. Optimization: Ensure a simple and efficient merging process.

---

## Setup Instruction

- Clone the repo using the command below

  ```bash
  git clone https://github.com/PhilipOyelegbin/rpa-quest.git
  cd quest2
  ```

- Install required dependency

  ```bash
  pnpm install
  ```

- Place your PDFs (Adoc.pdf and Bdoc.pdf) in the project folder

- Run the command below to merge the pdf files

  ```bash
  node index.js <pdfA> <pdfB> <output>

  # e.g
  node index.js Adoc.pdf Bdoc.pdf merged.pdf
  ```

> The output file `merged.pdf` should now eist in the working directory

---
