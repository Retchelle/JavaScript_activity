// Starter data
const settings = {
  darkMode: true,
  notifications: false,
  autoSave: true,
  spellCheck: false,
  grammarCheck: true
};

// Start coding here...

// Set text color for the whole document
document.documentElement.style.color = "navy";

// 1. List all enabled settings
const enabledSettingsArray = Object.entries(settings).filter(([key, value]) => value === true);

// 2. Count how many are true
const enabledCount = enabledSettingsArray.length;

// 3. Rebuild the filtered object
const filteredSettings = Object.fromEntries(enabledSettingsArray);

// 4. Display results
const output = document.getElementById("object");

output.innerHTML = `
  <p style="color: green;"><strong>Enabled Settings:</strong></p>
  <ul>
    ${enabledSettingsArray.map(([key, value]) => `<li style="color: teal;">${key}: ${value}</li>`).join('')}
  </ul>

  <p style="color: orange;"><strong>Total Enabled:</strong> ${enabledCount}</p>

  <p style="color: purple;"><strong>Rebuilt Enabled Settings Object:</strong></p>
  <pre style="color: maroon;">${JSON.stringify(filteredSettings, null, 2)}</pre>`;
