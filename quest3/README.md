# Translate PDF from Korean to English

Convert the text in a Korean PDF to English using Google Translate.

---

### Requirements

1. Extract Text: Retrieve text from the Korean PDF.
2. Translate: Use Google Translate or similar service to convert the text to English.
3. Reformat: Overlap the translated text back into the PDF.

---

## Setup Instruction

- Clone the repo using the command below

  ```bash
  git clone https://github.com/PhilipOyelegbin/rpa-quest.git
  cd quest3
  ```

- Install required dependency

  ```bash
  pnpm install
  ```

- Place your Korean PDF in the project folder (e.g., Korean.pdf)

- Run the command below

  ```bash
  node index.js <input.pdf> <output.pdf>
  # e.g
  node index.js korean.pdf translate.pdf
  ```

> The output file will be generated in the project folder

---
