const path = require("path");
const fs = require("fs");

(async () => {
    const { generate } = await import("multiple-cucumber-html-reporter");

    const jsonDir = path.resolve(__dirname, "cypress/reports/cucumber-json");
    const reportPath = path.resolve(__dirname, "cypress/reports/html-report");

    if (!fs.existsSync(jsonDir)) {
        console.warn(`Cucumber JSON directory not found at: ${jsonDir}. Skipping local HTML report generation (expected on BrowserStack cloud runs).`);
        process.exit(0);
    }

    const jsonFiles = fs.readdirSync(jsonDir).filter((file) => file.endsWith(".json"));
    if (jsonFiles.length === 0) {
        console.warn(`No Cucumber JSON files found in: ${jsonDir}. Skipping local HTML report generation.`);
        process.exit(0);
    }

    generate({
        jsonDir: jsonDir,
        reportPath: reportPath,
        pageTitle: "OrangeHRM Cypress Cucumber Execution Report",
        reportName: "OrangeHRM BDD Automation Dashboard",
        displayDuration: true,
        displayReportTime: true,
        metadata: {
            browser: {
                name: "chrome",
                version: "latest",
            },
            device: "Local / BrowserStack Cloud",
            platform: {
                name: "Windows",
                version: "11",
            },
        },
        customData: {
            title: "Execution Summary",
            data: [
                { label: "Project", value: "OrangeHRM Cypress Cucumber POM" },
                { label: "Execution Environment", value: "BrowserStack Parallel + GitHub Actions" },
                { label: "Execution Date", value: new Date().toLocaleString() },
            ],
        },
    });
})();
