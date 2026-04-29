# 🧪 Cypress Automation Framework | E2E Testing

![Cypress](https://img.shields.io/badge/Cypress-Testing-green?logo=cypress)
![Node.js](https://img.shields.io/badge/Node.js-Backend-brightgreen?logo=node.js)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow?logo=javascript)
![Status](https://img.shields.io/badge/Status-Active-success)

Framework de automatización de pruebas End-to-End desarrollado con **Cypress + Cucumber (BDD)**, aplicando buenas prácticas como **Page Object Model (POM)** y manejo de datos externos.

---

## 🎯 Objetivo del proyecto

Automatizar escenarios de prueba para validar flujos críticos de una aplicación web, asegurando calidad, mantenibilidad y escalabilidad en los tests.

---

## 🧱 Tecnologías utilizadas

* ⚡ Cypress
* 🟢 Node.js
* 📜 JavaScript (ES6+)
* 🥒 Cucumber (Gherkin)

---

## 📁 Estructura del proyecto

```bash
cypress/
│
├── e2e/
│   ├── LoginGuru/
│   │   ├── LoginGuru.feature
│   │   ├── LoginGuru.js
│   │
│   ├── pageObject/
│   │   ├── homeGuru.js
│   │   ├── inicioSesionGuru.js
│   │   ├── registroGuru.js
│
├── fixtures/
│   ├── excelData.xlsx
│   ├── xlsxData.json
│
├── support/
│   ├── commands.js
│   ├── e2e.js
│
cypress.config.js
package.json
```

---

## ⚙️ Instalación

Clonar repositorio:

```
git clone https://github.com/naranjo97/cypress-semillero.git
```

Instalar dependencias:

```
npm install
```

---

## ▶️ Ejecución de pruebas

Modo interactivo:

```
npx cypress open
```

Modo headless:

```
npx cypress run
```

---

## 🧠 Buenas prácticas implementadas

* ✅ Page Object Model (POM)
* ✅ Automatización basada en BDD (Cucumber)
* ✅ Separación de datos (fixtures)
* ✅ Código modular y reutilizable
* ✅ Exclusión de dependencias (`node_modules`)

---

## 📊 Reportes

El proyecto permite generar reportes mediante:

```
node generate-report.js
```

---

## 👨‍💻 Autor

**Naranjo**
QA Automation | Software Developer

---

## 🚀 Valor agregado

Este proyecto demuestra:

* Capacidad de estructurar frameworks de automatización
* Uso de patrones de diseño en testing (POM)
* Integración de herramientas modernas de testing
* Preparación para entornos reales de QA

---
