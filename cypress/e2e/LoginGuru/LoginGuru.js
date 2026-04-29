/// <reference types="cypress-xpath" />
const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");
const InicioSesionGuru = require("../pageObject/inicioSesionGuru");
const RegistroGuru = require("../pageObject/registroGuru");
const HomeGuru = require("../pageObject/homeGuru");

Given('Que estoy en la pagina web de DemoGuru99', () => {
    cy.visit('/index.php')  // ← quita "newtours/"
})

When('Procedo a hacer el registro web', () => {
    cy.task('readXlsx', { 
        filePath: 'cypress/fixtures/excelData.xlsx', 
        sheet: "Datos" 
    }).then((rows) => {
        cy.writeFile("cypress/fixtures/xlsxData.json", { rows })
        cy.fixture('xlsxData').then((data) => {
            const inicioSesion = new InicioSesionGuru()
            const registro = new RegistroGuru()
            inicioSesion.getbtnRegister().click()
            registro.getTxtFirstPrimerNombre().type(data.rows[1][0])
            registro.getTxtLastApellido().type(data.rows[1][1])
            registro.getTxtPhone().type(data.rows[1][2])
            registro.getTxtEmail().type(data.rows[1][3])
            registro.getTxtAddress().type(data.rows[1][4])
            registro.getTxtCity().type(data.rows[1][5])
            registro.getTxtState().type(data.rows[1][6])
            registro.getTxtPostalCode().type(data.rows[1][7])
            registro.getSelectCountry().select(data.rows[1][8])
            registro.getTxtUserName().type(data.rows[1][9])
            registro.getTxtPassword().type('123456')
            registro.getTxtConfirmPassword().type('123456{enter}')
        })
    })
})

Then('Verifico que el registro se haya realizado con exito', () => {
    const home = new HomeGuru()
    home.getLblWelcome().should('be.visible')
})