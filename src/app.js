const config = require('./utils/config')
const logger = require('./utils/logger')
const cors = require('cors')
const express = require('express')
const app = express()

app.locals.config = config  // config 초기화 (app 전체 instance 공유)
app.locals.logger = logger  // logger 초기화 (app 전체 instance 공유)

const initializeUserRoutes = require('./frame/user/user.Route');


// serRoutes를 초기화하고 app 객체를 전달합니다.
const userRoutes = initializeUserRoutes(app)

// User Token 정보 초기화
app.use(async (req, res, next) => {
/*      if(!app.locals.token) {
        app.locals.token = await userRoutes.init_token()
    }
*/        
    next()
 });

app.use(cors())

// JSON 요청 크기 제한 (50MB)
app.use(express.json({ limit: "50mb" }));

// x-www-form-urlencoded 요청 크기 제한 (50MB)
app.use(express.urlencoded({ limit: "50mb", extended: true }));

app.use(express.json())
app.use('/api', userRoutes.router)
app.use('/', userRoutes.router)

// 기타 미들웨어 및 라우트 등록

module.exports = app;