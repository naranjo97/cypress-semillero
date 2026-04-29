class RegistroGuru {

    getTxtFirstPrimerNombre() {
        return cy.xpath('//input[@name="firstName"]')
    }

    getTxtLastApellido() {
        return cy.xpath('//input[@name="lastName"]')
    }

    getTxtPhone() {
        return cy.get('input[name="phone"]')
    }

    getTxtEmail() {
        return cy.get('input[id="userName"]')
    }

    getTxtAddress() {
        return cy.get('input[name="address1"]')
    }

    getTxtCity() {
        return cy.get('input[name="city"]')
    }

    getTxtState() {
        return cy.get('input[name="state"]')
    }

    getTxtPostalCode() {
        return cy.get('input[name="postalCode"]')
    }

    getSelectCountry() {
        return cy.xpath('//select[@name="country"]')
    }

    getTxtUserName() {
        return cy.get('input[id="email"]')
    }

    getTxtPassword() {
        return cy.get('input[name="password"]')
    }

    getTxtConfirmPassword() {
        return cy.get('input[name="confirmPassword"]')
    }
}

module.exports = RegistroGuru;   