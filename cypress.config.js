const { defineConfig } = require("cypress");
const createBundler = require("@cypress/webpack-preprocessor");
const { addCucumberPreprocessorPlugin } = require("@badeball/cypress-cucumber-preprocessor");
const fix = require("cypress-on-fix");
const fs = require("fs");
const path = require("path");
const xlsx = require("xlsx");

module.exports = defineConfig({
    allowCypressEnv: true,
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 60000,
    e2e: {
        baseUrl: "https://opensource-demo.orangehrmlive.com",
        specPattern: "cypress/e2e/features/**/*.feature",
        async setupNodeEvents(on, config) {
            // Wrap 'on' with cypress-on-fix so multiple before:run / after:run handlers don't overwrite each other
            on = fix(on);

            // Force stepDefinitions paths so BrowserStack VMs always find your step files
            config.env.stepDefinitions = [
                "cypress/e2e/step_definitions/**/*.{js,mjs,ts,tsx}",
                "cypress/support/step_definitions/**/*.{js,mjs,ts,tsx}"
            ];

            await addCucumberPreprocessorPlugin(on, config);

            on(
                "file:preprocessor",
                createBundler({
                    webpackOptions: {
                        resolve: {
                            extensions: [".ts", ".js"],
                        },
                        module: {
                            rules: [
                                {
                                    test: /\.feature$/,
                                    use: [
                                        {
                                            loader: "@badeball/cypress-cucumber-preprocessor/webpack",
                                            options: config,
                                        },
                                    ],
                                },
                            ],
                        },
                    },
                })
            );

            // Setup separate execution log file
            const logDir = path.join(__dirname, "cypress", "logs");
            const logFile = path.join(logDir, "execution.log");

            on("before:run", () => {
                if (!fs.existsSync(logDir)) {
                    fs.mkdirSync(logDir, { recursive: true });
                }
                fs.writeFileSync(logFile, `=== Test Run Started: ${new Date().toISOString()} ===\n`);
            });

            on("task", {
                log(message) {
                    const entry = `[${new Date().toISOString()}] ${message}`;
                    console.log(entry);
                    if (!fs.existsSync(logDir)) {
                        fs.mkdirSync(logDir, { recursive: true });
                    }
                    fs.appendFileSync(logFile, entry + "\n");
                    return null;
                },

                readExcelSheet({ fileName, sheetName }) {
                    const filePath = path.join(__dirname, "cypress", "fixtures", fileName);
                    const workbook = xlsx.readFile(filePath);
                    const sheet = workbook.Sheets[sheetName];
                    if (!sheet) return [];
                    return xlsx.utils.sheet_to_json(sheet);
                },
            });

            return config;
        },
    },
});
