const { defineConfig } = require("cypress");
require("dotenv").config({ path: `.env.${process.env.ENV || 'qa'}` }); 
const mysql= require('mysql2/promise')

module.exports = defineConfig({
  e2e: {
    baseUrl: process.env.BASE_URL,
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    env: {
      username: process.env.CYPRESS_USERNAME,
      password: process.env.CYPRESS_PASSWORD
    },
    retries:{

      runMode:2,  // when using ci
      openMode:2  // when using locally


    },
    reporter: 'cypress-mochawesome-reporter',
    reporterOptions: {
      reportDir: "cypress/reports",  // Directory where reports will be stored
      overwrite: false,
      html: true,
      json: true,
      charts: true
    },
    setupNodeEvents(on, config) {
      on('task', {
        async queryDatabase(query) {
          const connection = await mysql.createConnection({
            host: 'localhost',      // or your DB host
            user: 'root',           // your MySQL username
            password: 'root',   // your MySQL password
            database: 'employee'        // your database name
          });

          const [rows] = await connection.execute(query);
          await connection.end();
          return rows;
        }
      });

      return config;
    },

  },

});
