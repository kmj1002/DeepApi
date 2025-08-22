# scenario_api

## 1 director api
### 1.1 Env 
- node version: 18.15.0
### 1.1.2 Preparation
- ref: [nvm으로 node version관리 하기](nvm_with_nodejs_2025-05-23_01.md)
- Change Node Version
~~~shell
# Check node version list
nvm ls-remote --lts
nvm current
nvm install v18
nvm use v18.20.8
nvm alias default v18.20.8
~~~
### 1.3 Download from github
~~~shell
git clone https://github.com/deepest-3/navi.director.api.git
cd navi.director.api
npm install
~~~
### 1.4 Setup config
- File: navi.director.api/config/config.json
~~~ini
// DB 접속 정보 설정 
"DB": {
    "HOST": "10.1.4.16",
    "PORT": 3306,
    "USER": "app_director",
    "PASSWORD": "XXXX",
    "DATABASE": "navi"
},
// director.api 서버 접속 정보 설정
"COMMON": {  
  "PORT": 20814,
  "HOST": "0.0.0.0"
}
~~~
### 1.5 Build
express 기반의 JavaScript 이므로 별도의 Build 핑요 없음
#### 1.1.6 Run Service
~~~shell
npm start 
# or
node ./src/server.js
~~~
### 1.7 Test Service
- TEST URL: http://localhost:20814/api/get_all_scenario_list
~~~shell
curl -X GET http://localhost:20814/api/get_all_scenario_list -H "Content-Type: application/json"
curl -X GET http://localhost:20814/api/get_all_scenario_list -H "Content-Type: application/json"  -d '{"api": "create_account", "params": {"id": "fuhaha4", "pw": "12334323242" } }'
~~~