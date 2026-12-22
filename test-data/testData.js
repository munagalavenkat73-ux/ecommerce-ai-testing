const testData = {

    login: {
        validUser: {
            username: 'standard_user',
            password: 'secret_sauce'
        },

        invalidUser: {
            username: 'invalid_user',
            password: 'secret_sauce'
        },

        invalidPassword: {
            username: 'standard_user',
            password: 'wrong_password'
        },

        lockedUser: {
            username: 'locked_out_user',
            password: 'secret_sauce'
        },

        invalidCredentials: {
            username: 'wrong_user',
            password: 'wrong_password'
        }
    },

    customer: {
        firstName: 'Surya',
        lastName: 'Teja',
        postalCode: '500032'
    },

    products: {
        backpack: 'Sauce Labs Backpack',
        bikeLight: 'Sauce Labs Bike Light'
    }

}

module.exports = { testData }