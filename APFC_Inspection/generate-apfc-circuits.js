const fs = require("fs");

const circuits = [];

for (let i = 1; i <= 12; i++) {

  // Circuit Label (acts as parent)
  circuits.push({
    FieldId: `CKT_${i}`,
    label: `Circuit ${i}`,
    InputType: "LABEL",
    Options: "",
    Mandatory: "N",
    ValidationType: "",
    Dependency: "",
    DependencyValue: "",
    GroupName: "APFC",
    DefultValue: "",
    RemarkFieldRequired: "N"
  });

  // Wire/Link
  circuits.push({
    FieldId: `WIRE_LINK_${i}`,
    label: "Wire / Link",
    InputType: "RADIOBUTTON",
    Options: "Wire/Link",
    Mandatory: "N",
    ValidationType: "",
    Dependency: "",
    DependencyValue: "",
    GroupName: "APFC",
    DefultValue: "",
    RemarkFieldRequired: "N"
  });

  // MCCB
  circuits.push({
    FieldId: `MCCB_${i}`,
    label: "MCCB",
    InputType: "RADIOBUTTON",
    Options: "OK/NOT OK",
    Mandatory: "N",
    ValidationType: "",
    Dependency: "",
    DependencyValue: "",
    GroupName: "APFC",
    DefultValue: "",
    RemarkFieldRequired: "N"
  });

  // Contactor
  circuits.push({
    FieldId: `CONTACTOR_${i}`,
    label: "Contactor",
    InputType: "RADIOBUTTON",
    Options: "OK/NOT OK",
    Mandatory: "N",
    ValidationType: "",
    Dependency: "",
    DependencyValue: "",
    GroupName: "APFC",
    DefultValue: "",
    RemarkFieldRequired: "N"
  });

  // Capacitor Healthiness
  circuits.push({
    FieldId: `CAP_HEALTH_${i}`,
    label: "Capacitor Healthiness",
    InputType: "RADIOBUTTON",
    Options: "OK/NOT OK",
    Mandatory: "N",
    ValidationType: "",
    Dependency: "",
    DependencyValue: "",
    GroupName: "APFC",
    DefultValue: "",
    RemarkFieldRequired: "N"
  });
}

// write file
fs.writeFileSync(
  "apfc-circuits.json",
  JSON.stringify(circuits, null, 2)
);

console.log("✅ APFC Circuits JSON generated");