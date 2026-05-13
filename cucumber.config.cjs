const isSauce = process.env.SAUCE_LABS === "true";

const config = {
  paths: ["features/**/*.feature"],
  requireModule: ["ts-node/register"],
  require: [
    "src/support/world.ts",
    "src/support/hooks.ts",
    "src/steps/**/*.ts",
  ],
  format: [
    "progress-bar",
    "json:reports/cucumber-report.json",
  ],
  formatOptions: {
    snippetInterface: "async-await",
  },
  worldParameters: {
    useSauceLabs: isSauce,
    sauceUsername: process.env.SAUCE_USERNAME || "",
    sauceAccessKey: process.env.SAUCE_ACCESS_KEY || "",
  },
  parallel: 1,
};

module.exports = config;
