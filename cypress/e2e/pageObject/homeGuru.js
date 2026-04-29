class HomeGuru {

    getLblWelcome() {
        return cy.xpath('//b[contains(text(),"Note: Your user")]')
    }
}

module.exports = HomeGuru;