const fs = require("fs");

// Load your base JSON
const base = JSON.parse(fs.readFileSync("lt-panel-16circuits.json", "utf8"));

let output = [...base];

// -----------------------------
// Z STRIP CIRCUITS
// -----------------------------
for (let i = 1; i <= 24; i++) {
  output.push({
    FieldId: `Z-STRIP_CKT${i}`,
    label: "Phases",
    InputType: "CHECKBOX",
    Options: "R/Y/B",
    Mandatory: "N",
    ValidationType: "",
    Dependency: "Z-STRIP",
    DependencyValue: `${i}`,
    GroupName: "LT PANEL",
    DefultValue: "",
    RemarkFieldRequired: "N"
  });
}

// -----------------------------
// SS LT PANEL CIRCUIT SELECTION
// -----------------------------
for (let i = 1; i <= 24; i++) {
  output.push({
    FieldId: `SS_LT_PANEL_THERMO_SCAN_75_YES_RYB${i}`,
    label: "Select Component",
    InputType: "CHECKBOX",
    Options: "R/Y/B",
    Mandatory: "N",
    ValidationType: "",
    Dependency: "SS_LT_PANEL_THERMO_SCAN_75_YES",
    DependencyValue: `${i}`,
    GroupName: "LT PANEL",
    DefultValue: "",
    RemarkFieldRequired: "N"
  });

  ["R", "Y", "B"].forEach(phase => {
    output.push({
      FieldId: `SS_LT_PANEL_THERMO_SCAN_75_YES_${phase}_TEMP${i}`,
      label: "Temperature",
      InputType: "TEXTBOX",
      Options: "",
      Mandatory: "N",
      ValidationType: "",
      Dependency: `SS_LT_PANEL_THERMO_SCAN_75_YES_RYB${i}`,
      DependencyValue: phase,
      GroupName: "LT PANEL",
      DefultValue: "",
      RemarkFieldRequired: "N"
    });
  });
}

// Save new JSON
fs.writeFileSync(
  "lt-panel-24circuits.json",
  JSON.stringify(output, null, 2)
);

console.log("✅ JSON generated for 24 circuits");