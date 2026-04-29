class InicioSesionGuru {

    getbtnRegister() {
        return cy.xpath('//a[contains(text(),"REGISTER")]')
    }
}

module.exports = InicioSesionGuru;