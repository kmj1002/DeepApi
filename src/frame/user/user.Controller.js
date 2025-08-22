// user.Controller.js
const path = require('path');

const ModelJson = require('../../utils/JsonValidator')
const schema = require('../../schemate/protocolSchema')
const UserService = require('./user.Service')
let bIinitializeNodePool = false
let nodesPool = []

class UserController {
    constructor(app) {
        this.app = app
        // this.config = app.locals.cofig
        this.logger = app.locals.logger
        this.logger.info('UserController')
        this.svc_user = new UserService(this.app)
    }

    check_format(json_schema, json_data) {
        const httpResponse = new ModelJson(json_schema, json_data)
        const rst = httpResponse.isValidate()
        if(rst) {
            this.logger.info(`result format check: ${rst}`)
        } else {
            this.logger.error(`result format check: ${rst}`)
        }

    }

    exception_error(error_msg, json_schema, json_data, error) {
        if( error === undefined) {
            const str_error = `${error_msg}`
            json_data.code = -1
            json_data.data.msg = str_error
            this.check_format(json_schema, json_data)
            this.logger.error(`${str_error}`)
        } else {
            const str_error = `${error_msg}: ${error.message}`
            json_data.code = -1
            if (json_data?.msg !== undefined) {
                json_data.msg = str_error
            } else {
                json_data.data.msg = str_error
            }
            this.check_format(json_schema, json_data)
            this.logger.error(`${str_error}\n${error.stack}`)
        }
    }

    async ctl_init_token() {
        await this.svc_user.svr_init_token()
    }

    async initializeNodePool() {
        this.logger.info(`initializeNodePool(): ${bIinitializeNodePool}`)
        
        if (bIinitializeNodePool == false) {
            const {result, message, nodes} = await this.svc_user.svr_get_all_nodes()

            if (result) {
                nodesPool = nodes
/*                 nodes.forEach((node) => {
                    nodesPool.push(node)
                })
 */
                this.logger.info(`initializeNodePool():nodesPool ${nodesPool.length}`)

                bIinitializeNodePool = true
            }
        } else {
            this.logger.info(`initializeNodePool(): true`)
        }
    }

    ctl_create_account = async (req, res) => {
        this.logger.info(`ctl_create_account(): start`)
        const api_name = 'create_account'
        let httpResponseData = {
            api: api_name,
            code: -1,
            data: {
                msg: ''
            }
        }
        try {
            const httpRequestCreateAccount = new ModelJson(schema.schemaHttpRequestAccount, req.body)
            if(httpRequestCreateAccount.isValidate() === false) {
                // FAIL
                const str_error = `${api_name} failed`
                this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData)
                res.status(401).json(httpResponseData)
            } else {
                // BIZ LOGIC ///////////////////////////////////////////////////////////////////////
                const id = httpRequestCreateAccount.params.id
                const passwd = httpRequestCreateAccount.params.pw
                // const {result, message} = {result: true, message: ''}
                const {result, message} = await this.svc_user.svr_get_user(id, passwd)
                if (result) {
                    // SUCCESS
                    const str_msg = `${api_name} Success`
                    httpResponseData.code = 0
                    httpResponseData.data.msg = str_msg
                    this.check_format(schema.schemaHttpResponse, httpResponseData)
                    res.json(httpResponseData);
                } else {
                    // FAIL
                    const str_error = `${api_name}: ${message}`
                    this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData)
                    res.status(401).json(httpResponseData)
                }
            }
        } catch (error) {
            // FAIL
            const str_error = `${api_name} Exception`
            this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData, error)
            res.status(401).json(httpResponseData)
        }
    }

    ctl_login = async (req, res) => {
        this.logger.info(`ctl_login(): start`)
        const api_name = 'login'
        let httpResponseData = {
            api: api_name,
            code: -1,
            data: {
                msg: ''
            }
        }
        try {
            const httpRequestCreateAccount = new ModelJson(schema.schemaHttpRequestAccount, req.body)
            if(httpRequestCreateAccount.isValidate() === false) {
                // FAIL
                const str_error = `${api_name} failed`
                this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData)
                res.status(401).json(httpResponseData)
            } else {
                // BIZ LOGIC ///////////////////////////////////////////////////////////////////////
                const id = httpRequestCreateAccount.params.id
                const passwd = httpRequestCreateAccount.params.pw
                // const {score, token, message} = {score:0, token:'8hfs9hdf9ew8ua9ew', message:''}
                const {score, token, message} = await this.svc_user.svr_login(id, passwd)
                if (score !== undefined && token !== undefined) {
                    // SUCCESS
                    const str_msg = `${api_name} Success`
                    httpResponseData.code = 0
                    httpResponseData.data.msg = str_msg
                    httpResponseData.data.score = score
                    httpResponseData.data.token = token
                    this.check_format(schema.schemaHttpLoginResponse, httpResponseData)
                    res.json(httpResponseData);
                } else {
                    // FAIL
                    const str_error = `${api_name}: ${message}`
                    this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData)
                    res.status(401).json(httpResponseData)
                }
            }
        } catch (error) {
            // FAIL
            const str_error = `${api_name} Exception`
            this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData, error)
            res.status(401).json(httpResponseData)
        }
    }

    ctl_update_score = async (req, res) => {
        this.logger.info(`ctl_update_score(): start`)
        const api_name = 'update_score'
        let httpResponseData = {
            api: api_name,
            code: -1,
            data: {
                msg: ''
            }
        }
        try {
            const httpRequestUpdateScore = new ModelJson(schema.schemaHttpRequestUpdateScore, req.body)
            if(httpRequestUpdateScore.isValidate() === false) {
                // FAIL
                const str_error = `${api_name} failed`
                this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData)
                res.status(401).json(httpResponseData)
            } else {
                // BIZ LOGIC ///////////////////////////////////////////////////////////////////////
                const id = httpRequestUpdateScore.params.id
                const token = httpRequestUpdateScore.params.token
                const point = httpRequestUpdateScore.params.point
                // const {score, message} = {score:0,  message:''}
                const {score, message} = await this.svc_user.svr_update_score(id, token, point)
                if (score !== undefined) {
                    // SUCCESS
                    const str_msg = `${api_name} Success`
                    httpResponseData.code = 0
                    httpResponseData.data.msg = str_msg
                    httpResponseData.data.score = score
                    this.check_format(schema.schemaHttpUpdateScoreResponse, httpResponseData)
                    res.json(httpResponseData);
                } else {
                    // FAIL
                    const str_error = `${api_name}: ${message}`
                    this.exception_error(str_error, schema.schemaHttpUpdateScoreResponse, httpResponseData)
                    res.status(401).json(httpResponseData)
                }
            }
        } catch (error) {
            // FAIL
            const str_error = `${api_name} Exception`
            this.exception_error(str_error, schema.schemaHttpUpdateScoreResponse, httpResponseData, error)
            res.status(401).json(httpResponseData)
        }
    }

    ctl_logout = async (req, res) => {
        this.logger.info(`ctl_logout(): start`)
        const api_name = 'logout'
        let httpResponseData = {
            api: api_name,
            code: -1,
            data: {
                msg: ''
            }
        }
        try {
            const httpRequestLogout = new ModelJson(schema.schemaHttpRequestLogout, req.body)
            if(httpRequestLogout.isValidate() === false) {
                // FAIL
                const str_error = `${api_name} failed`
                this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData)
                res.status(401).json(httpResponseData)
            } else {
                // BIZ LOGIC ///////////////////////////////////////////////////////////////////////
                const id = httpRequestLogout.params.id
                const token = httpRequestLogout.params.token
                // const {result, message} = {result:true,  message:''}
                const {result, message} = await this.svc_user.svr_logout(id, token)
                if (result === true) {
                    // SUCCESS
                    const str_msg = `${api_name} Success`
                    httpResponseData.code = 0
                    httpResponseData.data.msg = str_msg
                    this.check_format(schema.schemaHttpResponse, httpResponseData)
                    res.json(httpResponseData);
                } else {
                    // FAIL
                    const str_error = `${api_name}: ${message}`
                    this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData)
                    res.status(401).json(httpResponseData)
                }
            }
        } catch (error) {
            // FAIL
            const str_error = `${api_name} Exception`
            this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData, error)
            res.status(401).json(httpResponseData)
        }
    }

    ctl_init_nodes = async (req, res) => {
        this.logger.info(`ctl_init_nodes(): start`)
        this.logger.info(`ctl_init_nodes(): ${__dirname}`)
        this.logger.info(`ctl_init_nodes():path.resolve:  ${path.resolve(__dirname)}`)
        this.logger.info(`ctl_init_nodes():process.cwd:  ${process.cwd()}`)

        const api_name = 'init_nodes'
        let httpResponseData = {
            api: api_name,
            code: -1,
            data: {
                msg: ''
            }
        }
        try {
            const {result, message} = await this.svc_user.svr_del_all_nodes()
            if (result === true) {
                // SUCCESS
                let fname
                if (req.body?.param === undefined)
                    fname = 'AllNode.json'
                else
                    fname = req.body?.param

                let datFile = process.cwd() + '/' + fname
                const {result, message} = await this.svc_user.svr_add_nodes_from_file(datFile)
                if (result === true) {
                    const reload = await this.reload_nodes()
                    if (reload.code === 0) {
                        // SUCCESS
                        const str_msg = `${api_name} Success`
                        httpResponseData.code = 0
                        httpResponseData.msg = str_msg
                    } else {
                        httpResponseData.code = -1
                        httpResponseData.msg = `${api_name} reload er: ${reload.msg}`
                    }
                    res.json(httpResponseData)
                } else {
                    const str_msg = `${api_name} Fail`
                    httpResponseData.code = 1
                    httpResponseData.data.msg = str_msg
                    res.json(httpResponseData);
                }
            } else {
                // FAIL
                const str_msg = `${api_name} svr_del_all_nodes Fail`
                httpResponseData.data.msg = str_msg 
                res.json(httpResponseData);
            }
        } catch (error) {
            // FAIL
            const str_error = `${api_name} Exception`
            this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData, error)
            res.status(401).json(httpResponseData)
        }
    }

    reload_nodes = async () => {
        let responseData = {
            code: -1,
            msg: ''
        }

        try {
            bIinitializeNodePool = false

            const {result, message, nodes} = await this.svc_user.svr_get_all_nodes()
            if (result === true) {
                nodesPool = nodes
                bIinitializeNodePool = true
    
                // SUCCESS
                responseData.code = 0
                return responseData
            } else {
                responseData.code = -1
                responseData.msg = message
                return responseData
            }
        } catch (error) {
            responseData.code = -1
            responseData.msg = error.name + ': ' + error.message
            return responseData
        }
    }

    ctl_reload_nodes = async (req, res) => {
        this.logger.info(`ctl_reload_nodes(): start`)

        const api_name = 'reload_nodes'
        let httpResponseData = {
            api: api_name,
            code: -1,
            data: {
                msg: ''
            }
        }

        try {
            bIinitializeNodePool = false

            const {result, message, nodes} = await this.svc_user.svr_get_all_nodes()
            if (result === true) {
                nodesPool = nodes
                bIinitializeNodePool = true
    
                // SUCCESS
                const str_msg = `${api_name} Success`
                httpResponseData.code = 0
                httpResponseData.msg = str_msg
                res.json(httpResponseData)
            } else {
                // FAIL
                const str_msg = `${api_name} fail:${message}`
                httpResponseData.msg = str_msg
                res.json(httpResponseData)
            }
        } catch (error) {
            // FAIL
            const str_error = `${api_name} Exception`
            this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData, error)
            res.status(401).json(httpResponseData)
        }
    }

    ctl_get_all_nodes = async (req, res) => {
        this.logger.info(`ctl_get_all_nodes(): start`)

        const api_name = 'get_all_nodes'
        let httpResponseData = {
            api: api_name,
            code: -1,
            msg: '',
            data: []
        }

        this.logger.info(`ctl_get_all_nodes(): bIinitializeNodePool ${bIinitializeNodePool}`)

        if (bIinitializeNodePool == true && nodesPool.length > 0) {
            const str_msg = `${api_name} Success`
            httpResponseData.code = 0
            httpResponseData.msg = str_msg

/*             const nodes = []
            nodesPool.forEach((node) => {
                nodes.push(node)
            })

            httpResponseData.data = nodes
 */    
            httpResponseData.data = nodesPool

            this.logger.info(`ctl_get_all_nodes(): ret ${nodesPool.length}`)

            res.json(httpResponseData)
            return
        }

        try {
            const {result, message, nodes} = await this.svc_user.svr_get_all_nodes()
            if (result === true) {
                bIinitializeNodePool = true
                nodesPool = nodes

                // SUCCESS
                const str_msg = `${api_name} Success`
                httpResponseData.code = 0
                httpResponseData.msg = str_msg
                httpResponseData.data = nodes
                res.json(httpResponseData)
            } else {
                // FAIL
                const str_error = `${api_name}: ${message}`
                this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData)
                res.status(401).json(httpResponseData)
            }
        } catch (error) {
            // FAIL
            const str_error = `${api_name} Exception`
            this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData, error)
            res.status(401).json(httpResponseData)
        }
    }

    ctl_insert_node = async (req, res) => {
        this.logger.info(`ctl_insert_node(): start`)

        const api_name = 'insert_node'
        let httpResponseData = {
            api: api_name,
            code: -1,
            msg: '',
            data: ''
        }

        try {
            const {result, message, data} = await this.svc_user.svr_insert_node(req.body)
            if (result === true) {
                const reload = await this.reload_nodes()
                if (reload.code === 0) {
                    // SUCCESS
                    const str_msg = `${api_name} Success`
                    httpResponseData.code = 0
                    httpResponseData.msg = str_msg
                    httpResponseData.data = data
                } else {
                    httpResponseData.code = -1
                    httpResponseData.msg = `${api_name} reload er: ${reload.msg}`
                }
                res.json(httpResponseData)
            } else {
                // FAIL
                const str_msg = `${api_name} fail`
                httpResponseData.msg = message
                res.json(httpResponseData)
            }
        } catch (error) {
            // FAIL
            const str_error = `${api_name} Exception`
            this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData, error)
            res.status(401).json(httpResponseData)
        }
    }

    ctl_update_node = async (req, res) => {
        this.logger.info(`ctl_update_node(): start`)

        const api_name = 'update_node'
        let httpResponseData = {
            api: api_name,
            code: -1,
            msg: '',
            data: ''
        }

        try {
            const {result, message, data} = await this.svc_user.svr_update_node(req.body)
            if (result === true) {
                const reload = await this.reload_nodes()
                if (reload.code === 0) {
                    // SUCCESS
                    const str_msg = `${api_name} Success`
                    httpResponseData.code = 0
                    httpResponseData.msg = str_msg
                    httpResponseData.data = data
                } else {
                    httpResponseData.code = -1
                    httpResponseData.msg = `${api_name} reload er: ${reload.msg}`
                }

                this.logger.info(httpResponseData.msg)

                res.json(httpResponseData)
            } else {
                // FAIL
                const str_msg = `${api_name} fail`
                httpResponseData.msg = message
                res.json(httpResponseData)
            }
        } catch (error) {
            // FAIL
            const str_error = `${api_name} Exception`
            this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData, error)
            res.status(401).json(httpResponseData)
        }
    }

    ctl_delete_node = async (req, res) => {
        this.logger.info(`ctl_delete_node(): start`)

        const api_name = 'delete_node'
        let httpResponseData = {
            api: api_name,
            code: -1,
            msg: '',
            data: ''
        }

        try {
            const {result, message, data} = await this.svc_user.svr_delete_node(req.body)
            if (result === true) {
                const reload = await this.reload_nodes()
                if (reload.code === 0) {
                    // SUCCESS
                    const str_msg = `${api_name} Success`
                    httpResponseData.code = 0
                    httpResponseData.msg = str_msg
                    httpResponseData.data = data
                } else {
                    httpResponseData.code = -1
                    httpResponseData.msg = `${api_name} reload er: ${reload.msg}`
                }
                
                res.json(httpResponseData)
            } else {
                // FAIL
                const str_error = `${api_name}: ${message}`
                this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData)
                res.status(401).json(httpResponseData)
            }
        } catch (error) {
            // FAIL
            const str_error = `${api_name} Exception`
            this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData, error)
            res.status(401).json(httpResponseData)
        }
    }

    ctl_find_scenario = async (req, res) => {
        this.logger.info(`ctl_find_scenario(): start`)

        const api_name = 'find_scenario'
        let httpResponseData = {
            api: api_name,
            code: -1,
            msg: '',
        }
        
        try {
            const {result, message} = await this.svc_user.svr_find_scenario_name(req.body?.name)
            if (result === 1) {
                const str_msg = `${api_name}: find`
                httpResponseData.code = 1
                httpResponseData.msg = str_msg
                res.json(httpResponseData)
            } else {
                const str_msg = `${api_name}: not exist`
                httpResponseData.code = 0
                httpResponseData.msg = str_msg
                res.json(httpResponseData)
            }
        } catch (error) {
            // FAIL
            const str_error = `${api_name} Exception`
            this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData, error)
            res.status(401).json(httpResponseData)
        }
    }

    ctl_insert_scenario = async (req, res) => {
        this.logger.info(`ctl_insert_scenario(): start`)

        const api_name = 'insert_scenario'
        let httpResponseData = {
            api: api_name,
            code: -1,
            msg: '',
            data: ''
        }

        try {
            const {result, message, data} = await this.svc_user.svr_insert_scenario(req.body)
            if (result === 1) {
                // SUCCESS
                const str_msg = `${api_name} Success`
                httpResponseData.code = 0
                httpResponseData.msg = str_msg
                httpResponseData.data = data
                res.json(httpResponseData)
            } else if (result === 0) {
                const str_msg = `${api_name} Success`
                httpResponseData.code = -1
                httpResponseData.msg = message
                res.json(httpResponseData)
            } else {
                // FAIL
                const str_error = `${api_name}: ${message}`
                this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData)
                res.status(401).json(httpResponseData)
            }
        } catch (error) {
            // FAIL
            const str_error = `${api_name} Exception`
            this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData, error)
            res.status(401).json(httpResponseData)
        }
    }

    ctl_update_scenario = async (req, res) => {
        this.logger.info(`ctl_update_scenario(): start`)

        const api_name = 'update_scenario'
        let httpResponseData = {
            api: api_name,
            code: -1,
            msg: '',
            data: {}
        }
        
        try {
            const {result, message, data} = await this.svc_user.svr_update_scenario(req.body)
            if (result === true) {
                // SUCCESS
                const str_msg = `${api_name} Success`
                httpResponseData.code = 0
                httpResponseData.msg = str_msg
                httpResponseData.data = data
                res.json(httpResponseData)
            } else {
                // FAIL
                const str_error = `${api_name}: ${message}`
                this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData)
                res.status(401).json(httpResponseData)
            }
        } catch (error) {
            // FAIL
            const str_error = `${api_name} Exception`
            this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData, error)
            res.status(401).json(httpResponseData)
        }
    }

    ctl_get_scenario = async (req, res) => {
        this.logger.info(`ctl_get_scenario(): start`)

        const api_name = 'get_scenario'
        let httpResponseData = {
            api: api_name,
            code: -1,
            msg: '',
            data: {}
        }
        
        try {
            const {result, message, data} = await this.svc_user.svr_get_scenario(req.params)
            if (result === true) {
                // SUCCESS
                const str_msg = `${api_name} Success`
                httpResponseData.code = 0
                httpResponseData.msg = str_msg
                httpResponseData.data = data
                res.json(httpResponseData)
            } else {
                // FAIL
                const str_error = `${api_name}: ${message}`
                this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData)
                res.status(401).json(httpResponseData)
            }
        } catch (error) {
            // FAIL
            const str_error = `${api_name} Exception`
            this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData, error)
            res.status(401).json(httpResponseData)
        }
    }

    ctl_get_scenario_by_nm = async (req, res) => {
        this.logger.info(`ctl_get_scenario_by_nm(): start`)

        const api_name = 'get_scenario_by_nm'
        let httpResponseData = {
            api: api_name,
            code: -1,
            msg: '',
            data: ''
        }
        
        try {
            const {result, message, data} = await this.svc_user.svr_get_scenario_by_nm(req.body)
            if (result === true) {
                // SUCCESS
                const str_msg = `${api_name} Success`
                httpResponseData.code = 0
                httpResponseData.msg = str_msg
                httpResponseData.data = data
                res.json(httpResponseData)
            } else {
                // FAIL
                httpResponseData.msg = message
                res.json(httpResponseData)
            }
        } catch (error) {
            // FAIL
            const str_error = `${api_name} Exception`
            this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData, error)
            res.status(401).json(httpResponseData)
        }
    }

    ctl_get_all_scenario_list = async (req, res) => {
        this.logger.info(`ctl_get_all_scenario_list(): start`)

        const api_name = 'get_all_scenario_list'
        let httpResponseData = {
            api: api_name,
            code: -1,
            msg: '',
            data: []
        }
        
        try {
            const {result, message, data} = await this.svc_user.svr_get_all_scenario_list()
            if (result === true) {
                // SUCCESS
                const str_msg = `${api_name} Success`
                httpResponseData.code = 0
                httpResponseData.msg = str_msg
                httpResponseData.data = data
                res.json(httpResponseData)
            } else {
                // FAIL
                httpResponseData.msg = str_msg
                res.json(httpResponseData)
            }
        } catch (error) {
            // FAIL
            const str_error = `${api_name} Exception`
            this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData, error)
            res.status(401).json(httpResponseData)
        }
    }

    ctl_get_scenario_list = async (req, res) => {
        this.logger.info(`ctl_get_scenario_list(): start`)

        const api_name = 'get_scenario_list'
        let httpResponseData = {
            api: api_name,
            code: -1,
            msg: '',
            data: []
        }
        
        try {
            const {result, message, data} = await this.svc_user.svr_get_scenario_list()
            if (result === true) {
                // SUCCESS
                const str_msg = `${api_name} Success`
                httpResponseData.code = 0
                httpResponseData.msg = str_msg
                httpResponseData.data = data
                res.json(httpResponseData)
            } else {
                // FAIL
                httpResponseData.msg = message
                res.json(httpResponseData)
            }
        } catch (error) {
            // FAIL
            const str_error = `${api_name} Exception`
            this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData, error)
            res.status(401).json(httpResponseData)
        }
    }

    ctl_get_llm_dist_model = async (req, res) => {
        this.logger.info(`ctl_get_llm_dist_model(): start`)

        const api_name = 'get_llm_dist_model'
        let httpResponseData = {
            api: api_name,
            code: -1,
            msg: '',
            data: []
        }
        
        try {
            const {result, message, llms} = await this.svc_user.svr_get_llm_dist_model()
            if (result === true) {
                // SUCCESS
                const str_msg = `${api_name} Success`
                httpResponseData.code = 0
                httpResponseData.msg = str_msg
                httpResponseData.data = llms
                res.json(httpResponseData)
            } else {
                // FAIL
                httpResponseData.msg = message
                res.json(httpResponseData)
            }
        } catch (error) {
            // FAIL
            const str_error = `${api_name} Exception`
            this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData, error)
            res.status(401).json(httpResponseData)
        }
    }

    ctl_delete_scenario = async (req, res) => {
        this.logger.info(`ctl_delete_scenario(): start`)

        const api_name = 'delete_scenario'
        let httpResponseData = {
            api: api_name,
            code: -1,
            msg: '',
            data: ''
        }
        
        try {
            const {result, message} = await this.svc_user.svr_delete_scenario(req.params)
            const str_msg = `${api_name} Success`
            if (result === true) {
                // SUCCESS
                httpResponseData.code = 0
                httpResponseData.msg = str_msg
                httpResponseData.data = data
                res.json(httpResponseData)
            } else {
                httpResponseData.code = -1
                httpResponseData.msg = message
                httpResponseData.data = ''
                res.json(httpResponseData)
            }
        } catch (error) {
            // FAIL
            const str_error = `${api_name} Exception`
            this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData, error)
            res.status(401).json(httpResponseData)
        }
    }

    ctl_get_node = async (req, res) => {
        this.logger.info(`ctl_get_node(): start`)

        const api_name = 'get_node'
        let httpResponseData = {
            api: api_name,
            code: -1,
            msg: '',
            data: {}
        }
        
        try {
            const {result, message, data} = await this.svc_user.svr_get_node(req.params)
            if (result === true) {
                // SUCCESS
                const str_msg = `${api_name} Success`
                httpResponseData.code = 0
                httpResponseData.msg = str_msg
                httpResponseData.data = data
                res.json(httpResponseData)
            } else {
                // FAIL
                const str_msg = `${api_name} Fail`
                httpResponseData.msg = str_msg
                res.json(httpResponseData)
            }
        } catch (error) {
            // FAIL
            const str_error = `${api_name} Exception`
            this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData, error)
            res.status(401).json(httpResponseData)
        }
    }

    ctl_get_design_init_info = async (req, res) => {
        this.logger.info(`ctl_get_design_init_info(): start`)

        const api_name = 'get_design_init_info'
        let httpResponseData = {
            api: api_name,
            code: -1,
            msg: '',
            data: [],
            llms: []
        }

        try {
            const {result, message, nodes} = await this.svc_user.svr_get_all_nodes()
            if (result === true) {
                const {result, message, llms} = await this.svc_user.svr_get_llm_dist_model()
                if (result === true) {
                    const str_msg = `${api_name} Success`
                    httpResponseData.code = 0
                    httpResponseData.msg = str_msg
                    httpResponseData.data = nodes
                    httpResponseData.llms = llms
                } else {
                    const str_msg = `${api_name} fail:${message}`
                    httpResponseData.msg = str_msg
                }
            } else {
                // FAIL
                const str_msg = `${api_name} fail:${message}`
                httpResponseData.msg = str_msg
            }

            res.json(httpResponseData)
        } catch (error) {
            // FAIL
            const str_error = `${api_name} Exception`
            this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData, error)
            res.status(401).json(httpResponseData)
        }
    }

    ctl_simple_query = async (req, res) => {
        this.logger.info(`ctl_simple_query(): start`)

        const api_name = 'simple_query'
        const reply = {
            query_task_id: "57bc6aa30df211f090f5988389194e40",
            query_type: "scenario",
            data: {
              scenario_id: "7440df56-ebbb-468e-93ef-1fb0e2a41021",
              scenario_env: "test",
              arguments: [],
              prompt: "",
              question: "부정거래가 무었인지 그리고 어떻게 검출 할 수 있는지 알려주세요",
              type: "scenario",
              result: "scenario output isn't available."
            },
            req_ts: "2025-03-31 14:38:15.369457",
            res_ts: "2025-03-31 14:38:16.145912",
            latency: 0.776474
        }

        try {
            res.json(reply)
        } catch (error) {
            // FAIL
            const str_error = `${api_name} Exception`
            this.exception_error(str_error, schema.schemaHttpResponse, httpResponseData, error)
            res.status(401).json(httpResponseData)
        }
    }
}

module.exports = { UserController }