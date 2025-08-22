// user.Service.js
const libDB = require('../../libs/libMariaDB')
const logger = require('../../utils/logger');
const UserTokenModel = require('../../models/userTokenModel')
const fs = require('fs')
const { v4: uuidv4 } = require('uuid')
const nodes = require('../../utils/nodes')

class UserService {
    constructor(app) {
        this.app = app
        this.config = app.locals.config
        this.logger = app.locals.logger
        logger.info('UserService start')
        this.maria_db = new libDB(this.logger, this.config.DB.HOST, this.config.DB.PORT, this.config.DB.USER, this.config.DB.PASSWORD,  this.config.DB.DATABASE)
        this.users_token = new UserTokenModel()
        this.app.locals.maria_db = this.maria_db  // MariaDB 초기화 (app 전체 instance 공유)
    }

    async svr_init_token() {
        try {
            const select_query = `SELECT id, token  FROM tb_vslike_logindata WHERE token is not NULL`
            const select_result  = await this.maria_db.select(select_query)
            if (select_result.rows === undefined || select_result.rows.length === 0) {
                // FAIL
                const str_error =`ERROR DB exec : ${error.message}`
                this.logger.error(`${str_error}`)
                return { result: false, message: str_error }
            }
            // SUCCESS
            for (const row of select_result.rows) {
                const id = row.id
                const token = row.token
                this.users_token.add_token(id, token)
            }

        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: false, message: str_error }
        }
        this.logger.info(`svr_init_token SUCCESS`)
    }

    async svr_get_user(id, password) {
        try {
            const query = `INSERT INTO tb_vslike_logindata (id, pw) VALUES ('${id}', '${password}')`
            const result = await this.maria_db.execute(query)
            if (result.rows === undefined || result.rows.affectedRows !== 1)
            {
                return { result: false, message: result.message }
            }
            // SUCCESS
            return { result: true, message: '' }
        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: false, message: str_error }
        }
    }

    async svr_login(id, password) {
        try {
            const select_query = `SELECT id, pw, score  FROM tb_vslike_logindata WHERE id = '${id}' AND pw = '${password}'`
            const select_result  = await this.maria_db.select(select_query)
            if (select_result.rows === undefined || select_result.rows.length === 0) {
                // FAIL
                return { message: select_result.message }
            }
            // SUCCESS
            const score = select_result.rows[0].score
            const str_token = this.users_token.make_token()
            const update_query = `UPDATE tb_vslike_logindata SET token = '${str_token}' WHERE id = '${id}'`
            const update_result = await this.maria_db.execute(update_query)
            if (update_result.rows === undefined || update_result.rows.affectedRows !== 1 ) {
                // FAIL
                const str_error =`ERROR DB exec : Token update Fail`
                this.logger.error(`${str_error}`)
                return { message: str_error }
            }
            // SUCCESS
            this.users_token.add_token(id, str_token)
            return { score: score, token: str_token, message: '' }

        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { message: str_error }
        }
    }

    async svr_update_score(id, token, point) {
        try {
            const save_token = this.users_token.get_token(id)
            if (save_token === undefined || save_token !== token) {
                // FAIL
                const str_error =`Don't have Token or Invalid Token`
                this.logger.error(`${str_error}`)
                return { message: str_error }
            }

            const select_query = `SELECT id, score  FROM tb_vslike_logindata WHERE id = '${id}'`
            const select_result  = await this.maria_db.select(select_query)
            if (select_result.rows === undefined || select_result.rows.length === 0) {
                // FAIL
                return { message: select_result.message }
            }
            const score = select_result.rows[0].score
            const new_score = score + point
            if (0 > new_score) {
                const str_error =`Don't have Token or Invalid Token`
                return { message: select_result.message }
            }

            const update_query = `UPDATE tb_vslike_logindata SET score = ${new_score} WHERE id = '${id}'`
            const update_result = await this.maria_db.execute(update_query)
            if (update_result.rows === undefined || update_result.rows.affectedRows !== 1 ) {
                // FAIL
                const str_error =`ERROR DB exec : Score update Fail`
                this.logger.error(`${str_error}`)
                return { message: update_result.message }
            }
            // SUCCESS
            return { score: new_score, message: '' }

        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { message: str_error }
        }
    }

    async svr_logout(id, token) {
        try {
            const save_token = this.users_token.get_token(id)
            if (save_token === undefined || save_token !== token) {
                // FAIL
                const str_error =`Don't have Token or Invalid Token`
                this.logger.error(`${str_error}`)
                return { result: false, message: str_error }
            }

            const update_query = `UPDATE tb_vslike_logindata SET token = NULL WHERE id = '${id}'`
            const update_result = await this.maria_db.execute(update_query)
            if (update_result.rows === undefined || update_result.rows.affectedRows !== 1 ) {
                // FAIL
                const str_error =`ERROR DB exec : Score update Fail`
                this.logger.error(`${str_error}`)
                return { result: false, message: update_result.message }
            }
            // SUCCESS
            this.users_token.remove_token(id)
            return { result: true, message: '' }

        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: false, message: str_error }
        }
    }

    async svr_find_group(group_nm) {
        try {
            const query = `SELECT * FROM node_groups WHERE group_nm = '${group_nm}'`

            const result = await this.maria_db.execute(query)
            if (result.rows === undefined || result.rows.length === 0)
            {
                return { result: 0, message: result.message }
            }
            // SUCCESS
            return { result: 1, message: '' }
        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: -1, message: str_error }
        }
    }

    async svr_add_group(group_nm) {
        try {
            const query = 'INSERT INTO node_groups (group_nm, description) VALUES(?, ?)'

            const result = await this.maria_db.execute(query, [group_nm, group_nm + ' desc'])
            if (result.rows === undefined || result.rows.affectedRows !== 1)
            {
                return { result: false, message: result.message }
            }
            // SUCCESS
            return { result: true, message: '' }
        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: false, message: str_error }
        }
    }

    async svr_find_node_type(node_type) {
        try {
            const query = `SELECT * FROM node_types WHERE node_type = '${node_type}'`

            const result = await this.maria_db.execute(query)
            if (result.rows === undefined || result.rows.length === 0)
            {
                return { result: 0, message: result.message }
            }
            // SUCCESS
            return { result: 1, message: '' }
        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: -1, message: str_error }
        }
    }

    async svr_find_node(node_nm) {
        try {
            const query = `SELECT * FROM nodes WHERE node_nm = '${node_nm}'`

            const result = await this.maria_db.execute(query)
            if (result.rows === undefined || result.rows.length === 0)
            {
                return { result: 0, message: result.message }
            }
            // SUCCESS
            return { result: 1, message: '' }
        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: -1, message: str_error }
        }
    }

    async svr_add_node_type(node_type, node_group_nm) {
        try {
            const query = 'INSERT INTO node_types (node_group_nm, node_type, description) VALUES(?, ?, ?)'

            const result = await this.maria_db.execute(query, [node_group_nm, node_type, node_type + ' desc'])
            if (result.rows === undefined || result.rows.affectedRows !== 1)
            {
                return { result: false, message: result.message }
            }
            // SUCCESS
            return { result: true, message: '' }
        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: false, message: str_error }
        }
    }

    async svr_delete_node_type(node_type) {
        try {
            const query = 'DELETE FROM node_types WHERE node_type = ?'

            const result = await this.maria_db.execute(query, [node_type])
            if (result.rows === undefined || result.rows.affectedRows !== 1)
            {
                return { result: false, message: result.message }
            }
            // SUCCESS
            return { result: true, message: '' }
        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: false, message: str_error }
        }
    }

    async svr_add_node_info(info) {
        try {
            let ret
            let tags
            if (info?.tags !== undefined) {
                if (Array.isArray(info.tags)) {
                    tags = info.tags.toString();
                } else {
                    tags = info.tags
                }
            } else {
                tags = info.category
            }

            ret = await this.svr_find_group(tags)
            if (ret.result < 0) {
                return { result: false, message: 'svr_find_group er:' + tags}
            } else if (ret.result == 0) {
                if (false == await this.svr_add_group(tags)) {
                    return { result: false, message: 'svr_add_group er:' + tags}
                }
            } else;

            ret = await this.svr_find_node_type(info.category)
            if (ret.result < 0) {
                return { result: false, message: 'svr_find_node_type er:' + info.category}
            } else if (ret.result == 0) {
                if (false == await this.svr_add_node_type(info.category, tags)) {
                    return { result: false, message: 'svr_add_node_type er:' + info.category}
                }
            } else;

            ret = await this.svr_find_node(info.name)
            if (ret.result < 0) {
                return { result: false, message: 'svr_find_node er:' + info.name}
            } else if (ret.result !== 0) {
                return { result: false, message: 'svr_find_node: already exist: ' + info.name}
            } else;

            let settings = JSON.stringify(info)
            const query = 'INSERT INTO nodes (node_nm, node_group_nm, node_type, description, settings) VALUES(?, ?, ?, ?, ?)'

            const result = await this.maria_db.execute(query, [info.name, tags, info.category, info.description ?? '', settings])
            if (result.rows === undefined || result.rows.affectedRows !== 1)
            {
                return { result: false, message: result.message }
            }
            // SUCCESS
            return { result: true, message: '' }
        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: false, message: str_error }
        }
    }

    async svr_del_all_nodes() {
        try {
            let query = 'DELETE FROM nodes'

            let result = await this.maria_db.execute(query)
            if (result.rows === undefined)
            {
                return { result: false, message: result.message }
            }

            query = 'DELETE FROM node_types'
            if (result.rows === undefined)
            {
                return { result: false, message: result.message }
            }

            // SUCCESS
            return { result: true, message: '' }
        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: false, message: str_error }
        }
    }

    async svr_add_nodes_from_file(filePath) {
        try {
            // JSON 파일 읽기
            const fileContent = fs.readFileSync(filePath, 'utf8');
            const jsonData = JSON.parse(fileContent);

            // JSON 데이터를 순회하면서 insert 수행
            for (const node_nm in jsonData) {
                if (jsonData.hasOwnProperty(node_nm)) {
                    const {result, message} = await this.svr_add_node_info(jsonData[node_nm])

                    if (!result) {
                        return { result: false, message: result.message }
                    }
                }
            }

            return { result: true, message: '' }
        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: false, message: str_error }
        }
    }

    async svr_get_all_nodes() {
        this.logger.info(`svr_get_all_nodes(): start`)
        try {
            const select_query = `SELECT settings FROM nodes`
            const select_result  = await this.maria_db.select(select_query)
            if (select_result.rows === undefined || select_result.rows.length === 0) {
                this.logger.info(`svr_get_all_nodes(): empty record`)
                return { result: true, message: 'empty record', nodes: [] }
            }

            let retNodes = []
            for (const row of select_result.rows) {
                let node = row.settings

                if (node === undefined || node == null || node == '')
                    continue
                if (typeof node === 'string') {
                    node = JSON.parse(row.settings)
                }
                if (typeof node !== 'object') {
                    return { result: false, message: 'err: node info not object' }
                }

                if (node?.icon === undefined)
                    node.icon = ''
                if (node?.category === undefined)
                    node.category = ''
                
                if (nodes.use.length > 0 && !nodes.use.includes(node.name))
                    continue;

                retNodes.push(node)
            }

            this.logger.info(`svr_get_all_nodes(): result ${retNodes.length}`)

            return { result: true, message: '', nodes: retNodes }
        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: false, message: str_error }
        }

        this.logger.info(`svr_get_all_nodes SUCCESS`)
    }

    async svr_insert_node(info) {
        const node = info.node
        try {
            let ret
            let tags
            if (info?.tags !== undefined) {
                if (Array.isArray(info.tags)) {
                    tags = info.tags.toString();
                } else {
                    tags = info.tags
                }
            } else {
                tags = info.category
            }

            ret = await this.svr_find_group(tags)
            if (ret.result < 0) {
                return { result: false, message: 'svr_find_group er:' + tags}
            } else if (ret.result == 0) {
                if (false == await this.svr_add_group(tags)) {
                    return { result: false, message: 'svr_add_group er:' + tags}
                }
            } else;

            ret = await this.svr_find_node_type(info.category)
            if (ret.result < 0) {
                return { result: false, message: 'svr_find_node_type er:' + info.category}
            } else if (ret.result == 0) {
                if (false == await this.svr_add_node_type(info.category, tags)) {
                    return { result: false, message: 'svr_add_node_type er:' + info.category}
                }
            } else;

            ret = await this.svr_find_node(info.name)
            if (ret.result < 0) {
                return { result: false, message: 'svr_find_node er:' + info.name}
            } else if (ret.result !== 0) {
                return { result: false, message: 'svr_find_node: already exist: ' + info.name}
            } else;

            let settings = JSON.stringify(node)
            const query = 'INSERT INTO nodes (node_nm, node_group_nm, node_type, description, settings) VALUES(?, ?, ?, ?, ?)'

            const result = await this.maria_db.execute(query, [info.name, tags, info.category, node.description ?? '', settings])
            if (result.rows === undefined || result.rows.affectedRows !== 1)
            {
                return { result: false, message: result.message }
            }
            // SUCCESS
            return { result: true, message: '' }
        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: false, message: str_error }
        }
    }

    async svr_update_node(info) {
        const node = info.node
        try {
            let ret
            ret = await this.svr_find_node_type(info.category)
            if (ret.result < 0) {
                return { result: false, message: 'svr_find_node_type er:' + info.category}
            } else if (ret.result == 0) {
                return { result: false, message: 'svr_find_node_type: not found: ' + info.category}
            } else;

            ret = await this.svr_find_node(info.name)
            if (ret.result < 0) {
                return { result: false, message: 'svr_find_node er:' + info.name}
            } else if (ret.result == 0) {
                return { result: false, message: 'svr_find_node: nor found: ' + info.name}
            } else;

            let settings = JSON.stringify(node)
            const query = 'UPDATE nodes SET settings = ? WHERE node_nm = ?'

            const result = await this.maria_db.execute(query, [settings, info.name])
            if (result.rows === undefined || result.rows.affectedRows !== 1)
            {
                return { result: false, message: result.message }
            }
            // SUCCESS
            return { result: true, message: '' }
        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: false, message: str_error }
        }
    }

    async svr_delete_node(info) {
        try {
            let ret
/*            
            ret = await this.svr_find_node_type(info.category)
            if (ret.result < 0) {
                return { result: false, message: 'svr_find_node_type er:' + info.category}
            } else if (ret.result == 0) {
                return { result: false, message: 'svr_find_node_type: not found: ' + info.category}
            } else;
*/
            ret = await this.svr_find_node(info.name)
            if (ret.result < 0) {
                return { result: false, message: 'svr_find_node er:' + info.name}
            } else if (ret.result == 0) {
                return { result: false, message: 'svr_find_node: nor found: ' + info.name}
            } else;
/*
            ret = await this.svr_delete_node_type(info.category)
            if (ret.result == false) {
                return { result: false, message: 'svr_delete_node_type er:' + info.category}
            }
*/
            const query = 'DELETE FROM nodes WHERE node_nm = ?'

            const result = await this.maria_db.execute(query, [info.name])
            if (result.rows === undefined || result.rows.affectedRows !== 1)
            {
                return { result: false, message: result.message }
            }
            // SUCCESS
            return { result: true, message: '' }
        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: false, message: str_error }
        }
    }

    async svr_find_scenario_name(scenario_name) {
        try {
            const query = `SELECT * FROM scenarios WHERE nm = '${scenario_name}'`

            const result = await this.maria_db.execute(query)
            if (result.rows === undefined || result.rows.length === 0)
            {
                return { result: 0, message: result.message }
            }
            // SUCCESS
            return { result: 1, message: '' }
        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: -1, message: str_error }
        }
    }

    async svr_insert_scenario(info) {
        try {
            let ret
            ret = await this.svr_find_scenario_name(info.name)
            if (ret.result < 0) {
                return { result: -1, message: 'svr_find_scenario_name er:' + info.name}
            } else if (ret.result > 0) {
                return { result: 0, message: 'svr_find_scenario_name: exist: ' + info.name}
            } else;

            let design = JSON.stringify(info.flowData)
            let scenario = info.playData

            const uuid = uuidv4()
            const query = 'INSERT INTO scenarios (scenario_id, ver, user_seq, cat_id, nm, title, description, design, scenario) \
                 VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?)'

            const result = await this.maria_db.execute(query, [uuid, info.ver, info.userSeq, info.catId, info.name, info.title, info.description, design, scenario])
            if (result.rows === undefined || result.rows.affectedRows !== 1)
            {
                return { result: 0, message: result.message }
            }
            // SUCCESS
            return { result: 1, message: '', data: uuid }
        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: -1, message: str_error }
        }
    }

    async svr_update_scenario(info) {
        try {
            let id = info.id
            let design = JSON.stringify(info.flowData)
            let scenario = info.playData
            
            const query = 'UPDATE scenarios SET design = ?, scenario = ? WHERE scenario_id = ?'

            const result = await this.maria_db.execute(query, [design, scenario, id])
            if (result.rows === undefined || result.rows.affectedRows !== 1)
            {
                return { result: false, message: result.message, data: {} }
            }

            // SUCCESS
            return { result: true, message: '', data: {id: info.id, name: info.name, flowData: info.flowData} }
        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: false, message: str_error }
        }
    }

    async svr_get_scenario(info) {
        try {
            const select_query = `SELECT nm as name, title, description, design as flowData FROM scenarios WHERE scenario_id = '${info.id}'`
            const select_result  = await this.maria_db.select(select_query)
            if (select_result.rows === undefined || select_result.rows.length === 0) {
                this.logger.info(`svr_get_scenario(): not found record: ${info.id}`)
                return { result: true, message: 'empty record', data: {} }
            }

            return { result: true, message: '', data: select_result.rows[0] }
        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: false, message: str_error }
        }

        this.logger.info(`svr_get_scenario SUCCESS`)
    }

    async svr_get_scenario_by_nm(info) {
        try {
            const select_query = `SELECT scenario_id as id FROM scenarios WHERE nm = '${info.name}'`
            const select_result  = await this.maria_db.select(select_query)
            if (select_result.rows === undefined || select_result.rows.length === 0) {
                this.logger.info(`svr_get_scenario_by_nm(): not found record: ${info.name}`)
                return { result: false, message: `"${info.name}" scenario not found`, data: {} }
            }

            return { result: true, message: '', data: select_result.rows[0] }

        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: false, message: str_error }
        }

        this.logger.info(`svr_get_scenario SUCCESS`)
    }

    async svr_get_all_scenario_list() {
        try {
            const select_query = `SELECT scenario_id as id, nm as name, design as flowData, CONCAT(DATE_FORMAT(upd_dtime, '%Y-%m-%dT%H:%i:%s'),'.000Z') AS updatedDate from scenarios ORDER BY upd_dtime DESC`
            const select_result  = await this.maria_db.select(select_query)
            if (select_result.rows === undefined || select_result.rows.length === 0) {
                this.logger.info(`svr_get_all_scenario_list(): empty record`)
                return { result: false, message: 'empty record', data: [] }
            }

            return { result: true, message: '', data: select_result.rows }

        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: false, message: str_error }
        }

        this.logger.info(`svr_get_all_scenario_list SUCCESS`)
    }

    async svr_get_scenario_list() {
        try {
            const select_query = 'SELECT nm as name, description as `desc` from scenarios ORDER BY nm ASC'
            const select_result  = await this.maria_db.select(select_query)
            if (select_result.rows === undefined || select_result.rows.length === 0) {
                this.logger.info(`svr_get_scenario_list(): empty record`)
                return { result: false, message: 'empty record', data: [] }
            }

            return { result: true, message: '', data: select_result.rows }

        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: false, message: str_error }
        }

        this.logger.info(`svr_get_all_scenario_list SUCCESS`)
    }

    async svr_get_llm_dist_model() {
        try {
            const select_query = "SELECT model_distributor.distributor_nm as dist, IFNULL(llm_models.model_nm, '') as model \
                                    FROM model_distributor \
                                    LEFT JOIN llm_models ON model_distributor.distributor_nm = llm_models.model_distributor and llm_models.model_type = 'chat' \
                                    ORDER BY model_distributor.distributor_nm"
            const select_result  = await this.maria_db.select(select_query)
            if (select_result.rows === undefined || select_result.rows.length === 0) {
                this.logger.info(`svr_get_llm_dist_model(): empty record`)
                return { result: false, message: 'empty record', llms: [] }
            }

            const distModels = {};

            select_result.rows.forEach(({ dist, model }) => {
            if (!distModels[dist]) {
                distModels[dist] = [];
            }

            if (model) {
                distModels[dist].push(model.trim());
            }
            });

            // 정렬
            Object.keys(distModels).forEach(key => {
                distModels[key].sort(); // 오름차순 정렬 (대소문자 구분)
            })
            
            return { result: true, message: '', llms: distModels }
        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: false, message: str_error }
        }

        this.logger.info(`svr_get_all_scenario_list SUCCESS`)
    }

    async svr_delete_scenario(info) {
        try {
            const query = 'DELETE FROM scenarios WHERE scenario_id = ?'

            const result = await this.maria_db.execute(query, [info.id])
            if (result.rows === undefined || result.rows.affectedRows !== 1) {
                return { result: false, message: result.message }
            }

            // SUCCESS
            return { result: true, message: ''} 
        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: false, message: str_error }
        }
    }

    async svr_get_node(info) {
        try {
            const select_query = `SELECT settings as info FROM nodes WHERE node_nm = '${info.name}'`
            const select_result  = await this.maria_db.select(select_query)
            if (select_result.rows === undefined || select_result.rows.length === 0) {
                this.logger.info(`svr_get_node(): not found record: ${info.name}`)
                return { result: false, message: 'empty record', data: {} }
            }

            return { result: true, message: '', data: select_result.rows[0] }
        } catch (error) {
            const str_error =`ERROR DB exec : ${error.message}`
            this.logger.error(`${str_error}\n${error.stack}`)
            return { result: false, message: str_error }
        }

        this.logger.info(`svr_get_scenario SUCCESS`)
    }
}

module.exports = UserService