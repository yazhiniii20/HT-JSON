# HT-JSON

HT-JSON is a structured repository for managing JSON data related to electrical infrastructure components such as APFC systems, LT panels, switchgear, transformers, and substations.

The project focuses on organizing inspection data and configuration data in a consistent format, along with utility scripts to generate circuit-related data.

---

## 🚀 Features

* Organized JSON data by electrical component
* Separation of inspection data and configuration data
* Modular folder structure for scalability
* JavaScript utilities for circuit generation
* Easy integration with applications (e.g., dashboards, inspection tools)

---

## 📁 Project Structure

```
HT-JSON/
│── APFC_Inspection/     # APFC inspection data (checklists, reports)
│── APFC/                # APFC configuration and system data
│── LT-PANEL/            # LT panel configurations
│── SWITCHGEAR/          # Switchgear-related data
│── CAPACITOR/           # Capacitor data
│── CT-PT/               # CT-PT unit logic and data
│── SUBSTATION/          # Substation building data
│── TRANSFORMER/         # Transformer data
│── scripts/
│     ├── generate-circuits.js   # Circuit generation utility
│     ├── convert.js          
      ├── generate-apfc-circuits.js 
```

---

## 🔍 Module Overview

* **APFC/**
  Contains configuration and structural data for APFC systems

* **APFC_Inspection/**
  Contains inspection records, validation fields, and checklist data

* **LT-PANEL/**
  Stores low-tension panel configuration data

* **SWITCHGEAR/**
  Contains switchgear-related JSON data

* **CAPACITOR/**
  Capacitor specifications and related data

* **CT-PT/**
  Current Transformer (CT) and Potential Transformer (PT) related data and scripts

* **SUBSTATION/**
  Substation building and infrastructure data

* **TRANSFORMER/**
  Transformer specifications and configuration data

---

## ⚙️ Usage

###  Clone the repository

```bash
git clone https://github.com/yazhiniii20/HT-JSON.git
cd HT-JSON
```
## 🎯 Use Cases

* Electrical inspection data management
* Standardizing reporting formats
* Backend data source for inspection systems
* Integration with low-code platforms (e.g., Mendix)
* Automation of circuit configuration generation

---

## ⚠️ Notes

* This repository is primarily a **data-layer project**, not a full application
* JSON structure consistency is important for correct usage
* Schema validation is not yet implemented

---

## 🔄 Future Improvements

* Add JSON schema validation
* Introduce API layer for dynamic access
* Build UI/dashboard for visualization
* Improve documentation for each module
