![Spreadsheet Preview](./assets/events.png)

![in foConfig](./assets/config.png)



# 📅 Google Sheets to Calendar Sync

> Automated Google Calendar syncing, built for those who live in spreadsheets.

-----

## 🛠 Why this exists

Built to solve the friction of manual event entry.  (I didn't want to manually input 20 basketball games!) This tool allows for batch-processing events from a Google Sheet into a specified Google Calendar with a focus on a clean "Happy Path" UI and low-friction maintenance.

## 🚀 Quick Start

For a non-technical setup guide and a "ready-to-use" template, visit the **[isallcaps Lab](https://www.lab.isallcaps.com/calendar-sync)**.

## 📄 Official Template
To get started with the pre-configured layout, data validation, and script binding, use the official template:

**[🚀 Launch Google Sheets](https://docs.google.com/spreadsheets/d/1ER0YhRaJLycFGIppcmL5sKoF6C3xPliG-8iTktE-QhE/copy?usp=sharing)**

*Note: This template includes dummy data and the `_Config` tab setup for immediate testing.*

### For Developers:

1.  Create a new **Google Sheet**.
2.  Go to `Extensions > Apps Script`.
3.  Copy the files from the `/src` folder of this repo into your project.
4.  Update the `Constants.js` file with your specific Sheet names and Column indices.
5.  Refresh your sheet to see the **Sync to Calendar** menu.

## ✨ Key Features

* **Selective Capture:** Highlight specific rows to control exactly what gets synced.
* **Status Tracking:** Automatically tags synced rows with `ADDED` to prevent duplicate entries.
* **Minimalist Sidebar:** A custom HTML workspace for managing the sync process without leaving the sheet.
* **ADHD-Friendly:** Designed as a "brain-dump" destination that organizes itself into a calendar.

## 🧹 Maintenance & Safety

The script includes a defensive maintenance suite to keep the sheet performant and clean over long-term use:

* **Clear Events:** Wipes the data sheet while preserving headers, borders, and alternating row formatting.
* **Reset Planner:** Targeted clearing of manual date ranges defined in the `_Config` tab.
* **Self-Healing UI:** Destructive actions require a UI confirmation (YES/NO) to prevent accidental data loss.
* **Feedback Loops:** Uses `ss.toast` to provide non-intrusive confirmation of successful maintenance tasks.

## 🔒 Security & Privacy

Because this is an independent, non-commercial project, Google will show an "Unverified App" warning during the first authorization.

* **No Third-Party Access:** Your data never leaves the Google ecosystem. It moves directly from your Sheet to your Calendar via the Google API.
* **Transparent Code:** Every line of logic is open-source here for audit. You are running your own private instance of the script.
* **How to bypass the warning:** Click **"Advanced"** → **"Go to [Project Name] (unsafe)"**.

## 📂 Project Structure

```text
├── src/
│   ├── Constants.js    # Global variables, sheet names, and column indices
│   ├── Main.js         # Core logic and Calendar API integration
│   ├── Maintenance.js  # Cleanup scripts and data reset logic
│   ├── UI.js           # Custom Menu and Sidebar initialization
│   └── Sidebar.html    # Custom HTML UI for the sidebar workspace
└── README.md
```