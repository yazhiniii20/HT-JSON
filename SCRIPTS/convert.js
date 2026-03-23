const fs = require("fs");

// read original json
const input = JSON.parse(fs.readFileSync("input.json", "utf8"));

const output = input.map(field => {
  return {
    FieldId: field.FieldId || "",
    label: field.label || "",
    InputType: field.InputType || "",
    Options: field.Options || "",
    Mandatory: "N",
    ValidationType: "",
    Dependency: field.Dependency || "",
    DependencyValue: field.DependencyValue || "",
    GroupName: field.GroupName || "",
    DefultValue: field.DefaultValue || "",
    RemarkFieldRequired: "N"
  };
});

// write converted json
fs.writeFileSync(
  "required-not-required.json",
  JSON.stringify(output, null, 2)
);

console.log("✅ JSON conversion complete");