// protocolSchema.js
const schemaHttpRequestAccount = {
    type: "object",
    properties: {
        api: { type: "string", enum: ["create_account", "login"] },
        params: {
            type: "object",
            properties: {
                id: { type: "string" },
                pw: { type: "string" }
            },
            required: ["id", "pw"],
            additionalProperties: false
        }
    },
    required: ["api", "params"],
    additionalProperties: false
}

const schemaHttpRequestUpdateScore = {
    type: "object",
    properties: {
        api: { type: "string", enum: ["update_score"] },
        params: {
            type: "object",
            properties: {
                id: { type: "string" },
                token: { type: "string" },
                point: { type: "number" }
            },
            required: ["id", "token", "point"],
            additionalProperties: false
        }
    },
    required: ["api", "params"],
    additionalProperties: false
}

const schemaHttpRequestLogout = {
    type: "object",
    properties: {
        api: { type: "string", enum: ["logout"] },
        params: {
            type: "object",
            properties: {
                id: { type: "string" },
                token: { type: "string" }
            },
            required: ["id", "token"],
            additionalProperties: false
        }
    },
    required: ["api", "params"],
    additionalProperties: false
}

const schemaHttpResponse = {
    type: "object",
    properties: {
        api: { type: "string", enum: ["login", "create_account", "update_score", "logout"] },
        code: { type: "number", enum: [0, -1] },
        data: {
            type: "object",
            properties: {
                msg: { type: "string" }
            },
            required: ["msg"],
            additionalProperties: false
        }
    },
    required: ["api", "data"],
    additionalProperties: false
}

const schemaHttpLoginResponse = {
    type: "object",
    properties: {
        api: { type: "string", enum: ["login"] },
        code: { type: "number", enum: [0, -1] },
        data: {
            type: "object",
            properties: {
                msg: { type: "string" },
                score: { type: "number" },
                token: { type: "string" }
            },
            required: ["msg", "score", "token"],
            additionalProperties: false
        }
    },
    required: ["api", "data"],
    additionalProperties: false
};

const schemaHttpUpdateScoreResponse = {
    type: "object",
    properties: {
        api: { type: "string", enum: ["update_score"] },
        code: { type: "number", enum: [0, -1] },
        data: {
            type: "object",
            properties: {
                msg: { type: "string" },
                score: { type: "number" },
            },
            required: ["msg", "score"],
            additionalProperties: false
        }
    },
    required: ["api", "data"],
    additionalProperties: false
};

module.exports = {
    schemaHttpRequestAccount,
    schemaHttpRequestUpdateScore,
    schemaHttpRequestLogout,
    schemaHttpResponse,
    schemaHttpLoginResponse,
    schemaHttpUpdateScoreResponse
}