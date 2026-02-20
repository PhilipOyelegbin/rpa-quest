# Crawling from Linux

Perform web crawling on a target website using a Linux system. Extract specific data and process it accordingly.

---

## Requirements

1. Setup: Use command-line tools (e.g., curl, wget) or frameworks (e.g., Scrapy, Selenium) on Linux.
2. Crawl: Extract relevant data (text, images, links) from the target site.
3. Linux Environment: Ensure compatibility with Linux, handling system-specific issues like permissions and network access.
4. Automation: Automate the crawling process (e.g., using cron jobs), handle login/authentication if required.
5. Error Handling: Implement robust error handling (site downtime, connection issues, etc.).

---

## Setup Instruction

The script uses firefox browser to scrape the website.

- Clone the repo using the command below

  ```bash
  git clone https://github.com/PhilipOyelegbin/rpa-quest.git
  cd quest4
  ```

- Install required dependency

  ```bash
  pnpm install
  ```

- Run the command below

  ```bash
  node index.js <URL> <output.json>
  # e.g
  node index.js https://weworkremotely.com output.json
  ```

- Set the cron job to run every 5 minutes by running the command below

  ```bash
  crontab -e

  */5 * * * * node /home/philip/Desktop/nodeapps/rpa-quest/quest4/index.js https://weworkremotely.com /home/philip/Desktop/nodeapps/rpa-quest/quest4/output.json >> /home/philip/Desktop/nodeapps/rpa-quest/quest4/cron.log 2>&1
  ```

> The output file will be generated in the project folder

---
