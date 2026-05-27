const { defineConfig } = require("cypress");
const fs = require("fs");
const { beforeRunHook } = require("cypress-mochawesome-reporter/lib");
const {downloadFile} = require('cypress-downloadfile/lib/addPlugin')

module.exports = defineConfig({
  e2e: {
    reporter: "cypress-mochawesome-reporter",
    reporterOptions: {
      reportDir: "mochawesome-report",
      charts: true,
      reportPageTitle: "Logiware Report",
      embeddedScreenshots: true,
      inlineAssets: true,
      ignoreVideos: true,
    },
    setupNodeEvents(on, config) {
      require("cypress-mochawesome-reporter/plugin")(on);
      on('task', {downloadFile});
      on("before:run", async (details) => {
        fs.rmSync("mochawesome-report", { recursive: true, force: true });
        await beforeRunHook(details);
      });
      return config;
    },
    chromeWebSecurity: false,
    numTestsKeptInMemory:0,
    defaultCommandTimeout: 30000,
    video: false,
    experimentalRunAllSpecs: true,
    retries: {
      openMode: 0,
      runMode: 0,
    },
  },
});
