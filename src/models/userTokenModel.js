// userTokenModel.js
const logger = require("../utils/logger");

const random_max = 8999999999999999
function getRandomInt() {
    return Math.floor(Math.random() * random_max);
}

class UserTokenModel {
    constructor() {
        logger.info('UserTokenModel start')
        this.current_token = {}
    }

    make_token() {
        // const token = Math.round(Date.now() / 1000) + 60 // token is valid for 60 seconds
        const token = Math.round(Date.now()) + getRandomInt() // token is valid for 60 seconds
        return token.toString(10)
    }

    add_token(id, strToken) {
        this.current_token[id] = strToken
    }

    make_add_token(id) {
        const strToken = this.make_token()
        this.add_token(id, strToken)
        return strToken
    }

    get_token(id) {
        return this.current_token[id]
    }

    remove_token(id) {
        delete this.current_token[id]
    }

    get_all_token() {
        return this.current_token
    }
}

module.exports = UserTokenModel