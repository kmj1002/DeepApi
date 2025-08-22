# Vslikeinfo API Protocol

* 목적 : Vslikeinfo 통신 규약 정의
* 작성자 : allen.jeon
* 관련자 : 개발팀
* 작성일 : 2024/03/29
* 수정일 : 2024/03/31
* 문서 Version : 0.1.00
* 문서 구분 : 대외비

주요 수정사항

| revision | date | description |
|--------|----------|--------------------------------------------------------------------------|
| 0.1.00   | 2024/03/29 | 문서 개시 및 기본 프로토콜 작성 |
| 0.1.01   | 2024/03/31 | 추가 기능 함수 작성 |


---
## **목차**
Vslikeinfo API Protocol
### [1. 통신 환경](#env)
### [2. API](#api)
* [(1) Create Account : create_account](#create-account)
* [(2) Login : login](#login)
* [(3) Update Score : update_score](#update-score)
* [(4) Logout : logout](#logout)

---
<a name="env"></a>
## 1. 통신 환경
* 통신 인프라 : Restful API
* HOST: ted-rpi4-dev.duckdns.org
* PORT: 62431
* url : http://ted-rpi4-dev.duckdns.org:62431/api/create_account
---
<a name="api"></a>
## 2. API
<a name="create-account"></a>
#### (1) Create Account : create_account
**Format**

| 구분     | 함수 | 내용 |
|---------|-----|-----| 
| Request | create_account | params:  { id: **user id** , pw: **user password** } |
| Result  | SUCCESS | code: 0, data: { success_msg: **success_msg** } |
| Result  | FAIL | code: -1, data: { fail_msg: **fail_msg** } |

* id(string 12) :  user id
* pw(string 24) :  user password
* code(int) : 성공/실패 여부 (SUCCESS: 0, FAIL:-1)
* success_msg(string 64) : 성공 메시지 "New Account Create Success"
* fail_msg(string 64) : 실패 메시지
    * ID가 잘못 되었을때 : "Invalid ID"
    * PW가 잘못 되었을떄 : "Invalid PW"
    * 이미 있는 아이디 일때 : "ID Already Exist"

예제
~~~JSON
// Request
{
	"api": "create_account", 
	"params": 
	{
		"id": "allen",
		"pw": "123456"
	}
}

// Result: SUCCESS
{
	"api": "create_account",
	"code": 0,
	"data": 
	{
		"msg": "New Account Create Success" 
	}

}

// Result: FAIL
{
	"api": "create_account",
	"code": -1,
	"data": 
	{
		"msg": "Invalid ID"
	}
}

~~~

<a name="login"></a>
#### (2) Login : login
**Format**

| 구분     | 함수 | 내용 |
|---------|-----|-----| 
| Request | login | params:  {id: **user id** , pw: **user password** } |
| Result  | SUCCESS | code: 0, data: { success_msg: **success_msg**, score: **score**, token : **token**} |
| Result  | FAIL | code: -1, data: {fail_msg: **fail_msg** } |

* id(string 12) :  user id
* pw(string 24) :  user password
* code(int) : 성공/실패 여부 (SUCCESS: 0, FAIL:-1)
* score(int) : score 값
* token(string 32) : token(토큰)
* success_msg(string 64) : 성공 메시지 "Login Success"
* fail_msg(string 64) : 실패 메시지
    * 해당 ID가 없을때 : "Invalid ID"
    * PW가 틀렸을떄 : "Invalid PW"


예제
~~~JSON
// Request
{
	"api": "login", 
	"params": 
	{
		"id": "allen",
		"pw": "123456"
	}
}

// Result: SUCCESS
{
	"api": "login",
	"code": 0,
	"data": 
	{
		"msg": "Login Success",
		"score" : 350,
		"token" : "X<hQ':c;xqsYGa>$j/7hSzTs<kqP|20-"
	}
}


// Result: FAIL
{
	"api": "login",
	"code": -1,
	"data": 
	{
		"msg": "Invalid ID"
	}
}
~~~

<a name="update-score"></a>
#### (3) Update Score : update_score
**Format**

| 구분     | 함수 | 내용 |
|---------|-----|-----| 
| Request | update_score | params:  { id: **id** , token: **token**, point: **point** } |
| Result  | SUCCESS | code: 0, data: { success_msg : **success_msg**, score : **score** } |
| Result  | FAIL | code: -1, data: { fail_msg: **fail_msg** } |

* id(string 12) : user id
* token(string 32) : token(토큰)
* point(int) :  획득하거나 차감할 포인트
* code(int) : 성공/실패 여부 (SUCCESS: 0, FAIL:-1)
* score(int) : 획득하거나 차감할 포인트가 반영된 새로운 score
* success_msg(string 64) : 성공 메시지 "Update Success"
* fail_msg(string 64) : 실패 메시지
    * 획득한 포인트가 비정상적으로 클때 : "Invalid Point"
    * 차감한 포인트가 비정상적으로 작때 : "Invalid Point"
    * 아이디나 토큰이 틀렸을때 : "Invalid Login Info"


예제
~~~JSON
// Request
{
	"api": "update_score", 
	"params": 
	{
		"id": "allen",
		"token" : "X<hQ':c;xqsYGa>$j/7hSzTs<kqP|20-",
		"point": 500
	}
}

// Result: SUCCESS
{
	"api": "update_score",
	"code": 0,
	"data": 
	{
		"msg" : "Update Success",
		"score" : 750
	}
}


// Result: FAIL
{
	"api": "update_score",
	"code": -1,
	"data": 
	{
		"msg": "Invalid Point" 
	}
}
~~~

<a name="logout"></a>
#### (4) Logout : logout

**Format**

| 구분     | 함수 | 내용 |
|---------|-----|-----| 
| Request | logout | params:  {id: **id** , token: **token** } |
| Result  | SUCCESS | code: 0, data: { success_msg : **success_msg** } |
| Result  | FAIL | code: -1, data: { fail_msg: **fail_msg** } |

* id(string 12) : user id
* token(string 32) : token(토큰)
* code(int) : 성공/실패 여부 (SUCCESS: 0, FAIL:-1)
* success_msg(string 64) : 성공 메시지 "Logout Success"
* fail_msg(string 64) : 실패 메시지
    * 아이디나 토큰이 틀렸을때 : "Logout Failed"

예제
~~~JSON
// Request
{
	"api": "logout", 
	"params": 
	{
		"id": "allen",
		"token": "X<hQ':c;xqsYGa>$j/7hSzTs<kqP|20-"
	}
}

// Result: SUCCESS
{
	"api": "logout",
	"code": 0,
	"data": 
	{
		"msg": "Logout Success" 
	}
}


// Result: FAIL
{
	"api": "logout",
	"code": -1,
	"data": 
	{
		"msg": "Logout Failed" 
	}
}
~~~