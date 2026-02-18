# Crawling (RPA)

Build an RPA process to automatically extract PDF data from a target website.

---

## Requirements

1. Setup: Use Windows OS to access the target site and perform the crawl.
2. Crawl: Search for an address, retrieve PDF files, and save them locally.
3. Optimization: Aim to reduce the crawling time (target: ≤ 16 seconds).

---

## Setup Instrcution

- Clone the repo using the command below

  ```bash
  git clone https://github.com/PhilipOyelegbin/rpa-quest.git
  cd quest1
  ```

- Install required dependency

  ```bash
  pnpm install
  ```

- Run the script using the command below

  ```bash
  node index.js <URL> <SELECTOR> <TEXT>

  # e.g
  node index.js https://pdfdrive.webs.nf input[name='q'] "the smart woman money"
  ```

> The download was limited to 3 to optimize the query

---
