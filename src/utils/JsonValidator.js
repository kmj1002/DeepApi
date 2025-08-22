// JsonValidator.js
const Ajv = require("ajv");
const ajv = new Ajv();

class JsonValidator extends Object {
    constructor(modelSchema, data) {
        super()
        this.validate = ajv.compile(modelSchema)
        let data_object;
        if( typeof data === "string") {
            data_object = JSON.parse(json)
        } else if (typeof data === "object") {
            data_object = data
        }
        this.b_valid = this.validate(data_object);
        if(this.b_valid) {
            Object.assign(this, data_object);
        }
        // console.log(this.b_valid)
    }

    checkValidate() {
        this.b_valid = this.validate(this);
        return this.b_valid
    }

    isValidate() {
        return this.b_valid
    }

    isAvailable() {
        return this.isValidate()
    }
}

module.exports = JsonValidator
