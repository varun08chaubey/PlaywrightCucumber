const fs = require('fs');
const path = require('path');

const vscodeDir = path.join(__dirname, '.vscode');
const settingsFile = path.join(vscodeDir, 'settings.json');

// Create .vscode directory if it doesn't exist
if (!fs.existsSync(vscodeDir)) {
  fs.mkdirSync(vscodeDir, { recursive: true });
  console.log('✓ Created .vscode directory');
}

// Create settings.json with Cucumber configuration
const settings = {
  "cucumber.glue": ["src/test/steps/**/*.ts"],
  "cucumber.features": ["src/test/features/**/*.feature"],
  "cucumber.parallelRun": false,
  "cucumber.rerunFailedScenarios": true
};

fs.writeFileSync(settingsFile, JSON.stringify(settings, null, 2));
console.log('✓ Created .vscode/settings.json');
console.log('\nCucumber extension will now recognize your step definitions!');
console.log('Restart VS Code if CTRL+click still doesn\'t work.');
