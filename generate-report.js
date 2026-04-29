const report = require("multiple-cucumber-html-reporter");

report.generate({
  jsonDir: "Report",
  reportPath: "Report/html",
  metadata: {
    browser: {
      name: "chrome",
      version: "147",
    },
    device: "Local test machine",
    platform: {
      name: "Windows",
      version: "11 Pro",
    },
  },
  customData: {
    title: "Run info",
    data: [
      { label: "Project", value: "Cypress Semillero" },
      { label: "Release", value: "1.0.0" },
      { label: "Autor", value: "Julio Cesar" },
      { label: "Execution Start Time", value: new Date().toLocaleString() },
    ],
  },
});