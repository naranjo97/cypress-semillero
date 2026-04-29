const { defineConfig } = require("cypress");
const xlsx = require('node-xlsx').default;
const fs = require('fs');
const path = require('path');
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const { addCucumberPreprocessorPlugin } = require("@badeball/cypress-cucumber-preprocessor");
const { createEsbuildPlugin } = require("@badeball/cypress-cucumber-preprocessor/esbuild");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://demo.guru99.com/test/newtours",  // ← baseUrl
    chromeWebSecurity: false,                           // ← chromeWebSecurity
    specPattern: "cypress/e2e/**/*.feature",            // ← reemplaza testFiles

    async setupNodeEvents(on, config) {
      
      await addCucumberPreprocessorPlugin(on, config);
      
      on("file:preprocessor", createBundler({
        plugins: [createEsbuildPlugin(config)],
      }));

      on('task', {
        parseXlsx({ filePath }) {
          return new Promise((resolve, reject) => {
            try {
              const jsonData = xlsx.parse(fs.readFileSync(filePath));
              resolve(jsonData);
            } catch (e) {
              reject(e);
            }
          });
        },
        readXlsx({ filePath, sheet }) {
          return new Promise((resolve, reject) => {
            try {
              const workbook = xlsx.parse(fs.readFileSync(filePath));
              const sheetData = workbook.find(s => s.name === sheet);
              resolve(sheetData ? sheetData.data : []);
            } catch (e) {
              reject(e);
            }
          });
        }
      });

      return config;
    },
  },
});