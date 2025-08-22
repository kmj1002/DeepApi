// libMariaDB.js
const mysql = require('mysql2/promise');
const logger = require('../utils/logger');
const mysql1 = require('mysql2');

class LibMariaDB {
    constructor(logger, host, _port, user, passwd, database) {
        this.logger = logger
        this.logger.info('LibMariaDB start');
        this.dbConfig = {
            host: host,
            user: user,
            password: passwd,
            database: database,
            port: _port,
            connectTimeout: 10000,
            // 연결 유지를 위한 설정 추가
            keepAliveInitialDelay: 10000,
            enableKeepAlive: true,
            // 연결이 끊어졌을 때 자동 재연결 설정
            waitForConnections: true,
            // 연결 타임아웃 설정
            connectionLimit: 10
        };

        this.db_connection = null; // 초기 연결 상태는 null
    }


// Create the connection pool. The pool-specific settings are the defaults

    async getConnection() {
        try {
            // 연결이 없거나 닫혀있는 경우 새로운 연결 생성
            if (!this.db_connection || this.db_connection.state === 'disconnected') {
                this.db_connection = await mysql.createConnection(this.dbConfig);

                // 에러 이벤트 핸들러 추가
                this.db_connection.on('error', async (err) => {
                    this.logger.error(`Database connection error: ${err.message}`);
                    if (err.code === 'PROTOCOL_CONNECTION_LOST') {
                        this.db_connection = null; // 연결 객체 초기화
                    }
                });

                this.logger.info('Database connection successfully established');
            }
            return this.db_connection;
        } catch (error) {
            this.logger.error(`Database connection error: ${error.message}\n${error.stack}`);
            throw error;
        }
    }

    async execute(query, params = []) {
        try {
            const connection = await this.getConnection();
            const [rows, fields] = await connection.execute(query, params);
            return {
                rows: rows,
                fields: fields,
                message: ''
            };
        } catch (error) {
            const str_error = `ERROR DB exec : ${error.message}`;
            this.logger.error(`${str_error}\n${error.stack}`);
            // 연결이 끊어진 경우 연결 객체 초기화
            if (error.message.includes('closed state')) {
                this.db_connection = null;
            }
            return {
                message: str_error
            };
        }
    }

    async select(query) {
        try {
            const connection = await this.getConnection();
            const [rows, fields] = await connection.execute(query);
            return {
                rows: rows,
                fields: fields,
                message: ''
            };
        } catch (error) {
            const str_error = `ERROR DB exec : ${error.message}`;
            this.logger.error(`${str_error}\n${error.stack}`);
            // 연결이 끊어진 경우 연결 객체 초기화
            if (error.message.includes('closed state')) {
                this.db_connection = null;
            }
            return {
                message: str_error
            };
        }
    }
}

module.exports = LibMariaDB;
