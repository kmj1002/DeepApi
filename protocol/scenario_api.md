# 시나리오 API 프로토콜 - JSON 예시

* 목적: 시나리오 관리 API 통신 규약 정의
* 작성자: 전성욱
* 관련자: 개발팀
* 작성일: 2024/04/06
* 문서 Version: 1.0.00
* 문서 구분: 대외비

## 1. 통신 환경

* 통신 인프라: Restful API
* HOST: ted-rpi4-dev.duckdns.org
* PORT: 62431
* BASE URL: http://ted-rpi4-dev.duckdns.org:62431/api/

## 2. API 목록
### [1. 통신 환경](#env)
### [2. API](#api)
* [(1) Get Scenario by id: get_scenario_by_id](#get-scenario-id)
* [(2) Get Scenario by name: get_scenario_by_name](#get-scenario-name)
* [(3) Get Scenarios by user id: get_scenarios_by_user_id](#get-scenarios-user-id)
* [(4) Create Scenario : create_scenario](#create-scenario)
* [(5) Update Scenario : update_Scenario](#update-scenario)
* [(6) Delete Scenario : delete_score](#delete-scenario)
* [(7) Set Scenario to beta : set_scenario_to_beta](#set-scenario-beta)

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

<a name="get-scenario-id"></a>
### (1) id로 시나리오 조회: get_scenario_by_id

**Format**

| 구분 | 함수 | 내용                                                                                                                                                                                                                                                                                                                                                               |
|------|------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Request | get_scenario_by_id | params: { scenario_id: **시나리오 id** }                                                                                                                                                                                                                                                                                                                             |
| Result | SUCCESS | code: 0, data: { scenario: {scenario_id: **디렉터에서 생성한 시나리오 아이디** , ver: **시나리오 버전** , user_seq: **시나리오 생성자 아이디** , cat_id: **카타고리 id**, nm: **시나리오 이름** , title: **시나리오 제목** , description: **시나리오 설명** , scenario: **시나리오**, design: **Director 에서 렌더링에 필요한 데이터** , deploy_state: **운영환경 배포 상태**, in_use: **사용여부**, reg_dtime: **등록일시**, upd_dtime: **수정일시** } } |
| Result | FAIL | code: -1, data: { msg: **fail_msg** }                                                                                                                                                                                                                                                                                                                            |

**Request**
```json
{
	"api": "get_scenario_by_id",
	"params": {
		"scenario_id": "7440df56-ebbb-468e-93ef-1fb0e2a41021"
	}
}
```

**Response (Success)**
```json
{
    "code": 0,
    "data": {
        "scenario": {
            "scenario_id": "7440df56-ebbb-468e-93ef-1fb0e2a41021",
            "ver": "1.01",
            "user_seq": 12,
            "cat_id": null,
            "nm": "scenario_case_03_3_rag",
            "title": "재미있는 시나리오",
            "description": "test1 scenario",
            "scenario": "{'workflow': {'name': 'GDAC 불법거래감시 정책검색 시스템 키워드 사용', 'env_data': {'Key': {'NEWS_API_KEY': '3d67d07ef8b346b5a0f', 'TAVILY_API_KEY': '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', 'UPSTAGE_API_KEY': 'up_si7Y1q9Y3m2Vj3vaZBALiWXes2MDc'}}, 'prompt_chain': {'end': 'end1', 'links': {'end1': {'id': 'end1', 'next': null, 'note': '종료', 'type': 'end'}, 'llm1': {'id': 'llm1', 'next': 'retrieve1', 'note': 'llm이 Keyword 검색', 'type': 'llm', 'prompt': null, 'input_params': [{'question': 'start1.output'}], 'prompt_filename': 'prompt_03_2_llm1.txt'}, 'llm2': {'id': 'llm2', 'next': 'end1', 'note': 'llm이 검색 결과 RAG 처리', 'type': 'llm', 'prompt': null, 'input_params': [{'context': 'retrieve1.output'}], 'prompt_filename': 'prompt_03_1_llm2.txt'}, 'start1': {'id': 'start1', 'next': 'llm1', 'note': '시작', 'type': 'start', 'question': null, 'input_params': null}, 'retrieve1': {'id': 'retrieve1', 'next': 'llm2', 'note': 'chromadb 검색', 'type': 'chromadb'}}, 'start': 'start1', 'chat.prompt': null}}}",
            "design": "{'workflow': {'name': 'GDAC 불법거래감시 정책검색 시스템 키워드 사용', 'env_data': {'Key': {'NEWS_API_KEY': '3d67d07ef8b346b5a0f', 'TAVILY_API_KEY': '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', 'UPSTAGE_API_KEY': 'up_si7Y1q9Y3m2Vj3vaZBALiWXes2MDc'}}, 'prompt_chain': {'end': 'end1', 'links': {'end1': {'id': 'end1', 'next': null, 'note': '종료', 'type': 'end'}, 'llm1': {'id': 'llm1', 'next': 'retrieve1', 'note': 'llm이 Keyword 검색', 'type': 'llm', 'prompt': null, 'input_params': [{'question': 'start1.output'}], 'prompt_filename': 'prompt_03_2_llm1.txt'}, 'llm2': {'id': 'llm2', 'next': 'end1', 'note': 'llm이 검색 결과 RAG 처리', 'type': 'llm', 'prompt': null, 'input_params': [{'context': 'retrieve1.output'}], 'prompt_filename': 'prompt_03_1_llm2.txt'}, 'start1': {'id': 'start1', 'next': 'llm1', 'note': '시작', 'type': 'start', 'question': null, 'input_params': null}, 'retrieve1': {'id': 'retrieve1', 'next': 'llm2', 'note': 'chromadb 검색', 'type': 'chromadb'}}, 'start': 'start1', 'chat.prompt': null}}}",
            "deploy_state": "TEST",
            "reg_dtime": "2024-10-04 20:39:37",
            "upd_dtime": "2024-10-04 20:39:37"
        }
    }
}
```

**Response (Fail)**
```json
{
  "code": -1,
  "data": {
    "msg": "ERROR(17): DB연결에 실패했습니다."
  }
}
```

<a name="get-scenario-name"></a>
### (2) name으로 시나리오 조회: get_scenario_by_name

**Format**

| 구분 | 함수 | 내용                                                                                                                                                                                                                                                                                                                                                               |
|------|------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Request | get_scenario_by_name | params: { scenario_name: **시나리오 이름** }                                                                                                                                                                                                                                                                                                                           |
| Result | SUCCESS | code: 0, data: { scenario: {scenario_id: **디렉터에서 생성한 시나리오 아이디** , ver: **시나리오 버전** , user_seq: **시나리오 생성자 아이디** , cat_id: **카타고리 id**, nm: **시나리오 이름** , title: **시나리오 제목** , description: **시나리오 설명** , scenario: **시나리오**, design: **Director 에서 렌더링에 필요한 데이터** , deploy_state: **운영환경 배포 상태**, in_use: **사용여부**, reg_dtime: **등록일시**, upd_dtime: **수정일시** } } |
| Result | FAIL | code: -1, data: { msg: **fail_msg** }                                                                                                                                                                                                                                                                                                                            |

**Request**
```json
{
	"api": "get_scenario_by_name",
	"params": {
		"scenario_id": "scenario_case_03_1_rag"
	}
}
```

**Response (Success)**
```json
{
    "code": 0,
    "data": {
        "scenario": {
            "scenario_id": "7440df56-ebbb-468e-93ef-1fb0e2a41021",
            "ver": "1.01",
            "user_seq": 12,
            "cat_id": null,
            "nm": "scenario_case_03_1_rag",
            "title": "재미있는 시나리오",
            "description": "test1 scenario",
            "scenario": "{'workflow': {'name': 'GDAC 불법거래감시 정책검색 시스템 키워드 사용', 'env_data': {'Key': {'NEWS_API_KEY': '3d67d07ef8b346b5a0f', 'TAVILY_API_KEY': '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', 'UPSTAGE_API_KEY': 'up_si7Y1q9Y3m2Vj3vaZBALiWXes2MDc'}}, 'prompt_chain': {'end': 'end1', 'links': {'end1': {'id': 'end1', 'next': null, 'note': '종료', 'type': 'end'}, 'llm1': {'id': 'llm1', 'next': 'retrieve1', 'note': 'llm이 Keyword 검색', 'type': 'llm', 'prompt': null, 'input_params': [{'question': 'start1.output'}], 'prompt_filename': 'prompt_03_2_llm1.txt'}, 'llm2': {'id': 'llm2', 'next': 'end1', 'note': 'llm이 검색 결과 RAG 처리', 'type': 'llm', 'prompt': null, 'input_params': [{'context': 'retrieve1.output'}], 'prompt_filename': 'prompt_03_1_llm2.txt'}, 'start1': {'id': 'start1', 'next': 'llm1', 'note': '시작', 'type': 'start', 'question': null, 'input_params': null}, 'retrieve1': {'id': 'retrieve1', 'next': 'llm2', 'note': 'chromadb 검색', 'type': 'chromadb'}}, 'start': 'start1', 'chat.prompt': null}}}",
            "design": "{'workflow': {'name': 'GDAC 불법거래감시 정책검색 시스템 키워드 사용', 'env_data': {'Key': {'NEWS_API_KEY': '3d67d07ef8b346b5a0f', 'TAVILY_API_KEY': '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', 'UPSTAGE_API_KEY': 'up_si7Y1q9Y3m2Vj3vaZBALiWXes2MDc'}}, 'prompt_chain': {'end': 'end1', 'links': {'end1': {'id': 'end1', 'next': null, 'note': '종료', 'type': 'end'}, 'llm1': {'id': 'llm1', 'next': 'retrieve1', 'note': 'llm이 Keyword 검색', 'type': 'llm', 'prompt': null, 'input_params': [{'question': 'start1.output'}], 'prompt_filename': 'prompt_03_2_llm1.txt'}, 'llm2': {'id': 'llm2', 'next': 'end1', 'note': 'llm이 검색 결과 RAG 처리', 'type': 'llm', 'prompt': null, 'input_params': [{'context': 'retrieve1.output'}], 'prompt_filename': 'prompt_03_1_llm2.txt'}, 'start1': {'id': 'start1', 'next': 'llm1', 'note': '시작', 'type': 'start', 'question': null, 'input_params': null}, 'retrieve1': {'id': 'retrieve1', 'next': 'llm2', 'note': 'chromadb 검색', 'type': 'chromadb'}}, 'start': 'start1', 'chat.prompt': null}}}",
            "deploy_state": "TEST",
            "reg_dtime": "2024-10-04 20:39:37",
            "upd_dtime": "2024-10-04 20:39:37"
        }
    }
}
```

**Response (Fail)**
```json
{
  "code": -1,
  "data": {
    "msg": "ERROR(17): DB연결에 실패했습니다."
  }
}
```

<a name="get-scenarios-user-id"></a>
### (3) name으로 시나리오 조회: get_scenarios_by_user_id
- 사용자 id로 시나리오 조회: 사용자가 작성한 여러개의 사나리오 list 조회
**Format**

| 구분 | 함수 | 내용                                                                                                                                                                                                                                                                                                                                                                         |
|------|------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Request | get_scenarios_by_user_id | params: { user_id: **사용자 ID** }                                                                                                                                                                                                                                                                                                                                            |
| Result | SUCCESS | code: 0, data: { scenarios: [{scenario_id: **디렉터에서 생성한 시나리오 아이디** , ver: **시나리오 버전** , user_seq: **시나리오 생성자 아이디** , cat_id: **카타고리 id**, nm: **시나리오 이름** , title: **시나리오 제목** , description: **시나리오 설명** , scenario: **시나리오**, design: **Director 에서 렌더링에 필요한 데이터** , deploy_state: **운영환경 배포 상태**, in_use: **사용여부**, reg_dtime: **등록일시**, upd_dtime: **수정일시** }, {...}] } |
| Result | FAIL | code: -1, data: { msg: **fail_msg** }                                                                                                                                                                                                                                                                                                                                      |

**Request**
```json
{
	"api": "get_scenarios_by_user_id",
	"params": {
		"user_id": 12
	}
}
```

**Response (Success)**
```json
{
    "code": 0,
    "data": {
        "scenario": {
            "scenario_id": "7440df56-ebbb-468e-93ef-1fb0e2a41021",
            "ver": "1.01",
            "user_seq": 12,
            "cat_id": null,
            "nm": "scenario_case_03_1_rag",
            "title": "재미있는 시나리오",
            "description": "test1 scenario",
            "scenario": "{'workflow': {'name': 'GDAC 불법거래감시 정책검색 시스템 키워드 사용', 'env_data': {'Key': {'NEWS_API_KEY': '3d67d07ef8b346b5a0f', 'TAVILY_API_KEY': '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', 'UPSTAGE_API_KEY': 'up_si7Y1q9Y3m2Vj3vaZBALiWXes2MDc'}}, 'prompt_chain': {'end': 'end1', 'links': {'end1': {'id': 'end1', 'next': null, 'note': '종료', 'type': 'end'}, 'llm1': {'id': 'llm1', 'next': 'retrieve1', 'note': 'llm이 Keyword 검색', 'type': 'llm', 'prompt': null, 'input_params': [{'question': 'start1.output'}], 'prompt_filename': 'prompt_03_2_llm1.txt'}, 'llm2': {'id': 'llm2', 'next': 'end1', 'note': 'llm이 검색 결과 RAG 처리', 'type': 'llm', 'prompt': null, 'input_params': [{'context': 'retrieve1.output'}], 'prompt_filename': 'prompt_03_1_llm2.txt'}, 'start1': {'id': 'start1', 'next': 'llm1', 'note': '시작', 'type': 'start', 'question': null, 'input_params': null}, 'retrieve1': {'id': 'retrieve1', 'next': 'llm2', 'note': 'chromadb 검색', 'type': 'chromadb'}}, 'start': 'start1', 'chat.prompt': null}}}",
            "design": "{'workflow': {'name': 'GDAC 불법거래감시 정책검색 시스템 키워드 사용', 'env_data': {'Key': {'NEWS_API_KEY': '3d67d07ef8b346b5a0f', 'TAVILY_API_KEY': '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', 'UPSTAGE_API_KEY': 'up_si7Y1q9Y3m2Vj3vaZBALiWXes2MDc'}}, 'prompt_chain': {'end': 'end1', 'links': {'end1': {'id': 'end1', 'next': null, 'note': '종료', 'type': 'end'}, 'llm1': {'id': 'llm1', 'next': 'retrieve1', 'note': 'llm이 Keyword 검색', 'type': 'llm', 'prompt': null, 'input_params': [{'question': 'start1.output'}], 'prompt_filename': 'prompt_03_2_llm1.txt'}, 'llm2': {'id': 'llm2', 'next': 'end1', 'note': 'llm이 검색 결과 RAG 처리', 'type': 'llm', 'prompt': null, 'input_params': [{'context': 'retrieve1.output'}], 'prompt_filename': 'prompt_03_1_llm2.txt'}, 'start1': {'id': 'start1', 'next': 'llm1', 'note': '시작', 'type': 'start', 'question': null, 'input_params': null}, 'retrieve1': {'id': 'retrieve1', 'next': 'llm2', 'note': 'chromadb 검색', 'type': 'chromadb'}}, 'start': 'start1', 'chat.prompt': null}}}",
            "deploy_state": "TEST",
            "reg_dtime": "2024-10-04 20:39:37",
            "upd_dtime": "2024-10-04 20:39:37"
        }
    }
}
```

**Response (Fail)**
```json
{
  "code": -1,
  "data": {
    "msg": "ERROR(17): DB연결에 실패했습니다."
  }
}
```

<a name="create-scenario"></a>
### (2) 신규 시나리오 생성: get_scenario_by_name
**Format**

| 구분 | 함수 | 내용 |
|------|------|------|
| Request | create_scenario | params: { id: **id**, name: **name**, design_data: **design_data**, play_data: **play_data** } |
| Result | SUCCESS | code: 0, data: { success_msg: **success_msg** } |
| Result | FAIL | code: -1, data: { fail_msg: **fail_msg** } |


**Request**
```json
{
    "id": "550e8400-e29b-41d4-a716-446655440002",
    "name": "새로운 시나리오",
    "design_data": {
        "nodes": [
            {"id": "start", "type": "start", "position": {"x": 100, "y": 100}},
            {"id": "end", "type": "end", "position": {"x": 300, "y": 300}}
        ],
        "edges": [
            {"source": "start", "target": "end"}
        ]
    },
    "play_data": {
        "start_point": "start",
 
        "conditions": []
    }
}
```

**Response (Success)**
```json
{
    "code": 0,
    "data": {
        "success_msg": "시나리오가 성공적으로 생성되었습니다"
    }
}
```

### (3) 시나리오 수정: update_scenario

**Format**

| 구분 | 함수 | 내용 |
|------|------|------|
| Request | update_scenario | params: { id: **id**, name: **name**, design_data: **design_data**, play_data: **play_data** } |
| Result | SUCCESS | code: 0, data: { success_msg: **success_msg** } |
| Result | FAIL | code: -1, data: { fail_msg: **fail_msg** } |


**Request**
```json
{
    "id": "550e8400-e29b-41d4-a716-446655440002",
    "name": "수정된 시나리오",
    "design_data": {
        "nodes": [
            {"id": "start", "type": "start", "position": {"x": 150, "y": 150}},
            {"id": "middle", "type": "action", "position": {"x": 250, "y": 250}},
            {"id": "end", "type": "end", "position": {"x": 350, "y": 350}}
        ],
        "edges": [
            {"source": "start", "target": "middle"},
            {"source": "middle", "target": "end"}
        ]
    },
    "play_data": {
        "start_point": "start",
        "variables": {"score": 0},
        "conditions": [{"type": "score", "value": 100}]
    }
}
```

**Response (Success)**
```json
{
    "code": 0,
    "data": {
        "success_msg": "시나리오가 성공적으로 수정되었습니다"
    }
}
```

### (4) 시나리오 삭제: delete_scenario

**Format**

| 구분 | 함수 | 내용 |
|------|------|------|
| Request | delete_scenario | params: { id: **id** } |
| Result | SUCCESS | code: 0, data: { success_msg: **success_msg** } |
| Result | FAIL | code: -1, data: { fail_msg: **fail_msg** } |

**Request**
```json
{
    "id": "550e8400-e29b-41d4-a716-446655440002"
}
```

**Response (Success)**
```json
{
    "code": 0,
    "data": {
        "success_msg": "시나리오가 성공적으로 삭제되었습니다"
    }
}
```

### (5) ID로 시나리오 조회: get_scenario_by_id

**Format**

| 구분 | 함수 | 내용 |
|------|------|------|
| Request | get_scenario_by_id | params: { id: **id** } |
| Result | SUCCESS | code: 0, data: { id: **id**, name: **name**, design_data: **design_data**, play_data: **play_data** } |
| Result | FAIL | code: -1, data: { fail_msg: **fail_msg** } |

**Request**
```json
{
    "id": "550e8400-e29b-41d4-a716-446655440002"
}
```

**Response (Success)**
```json
{
    "code": 0,
    "data": {
        "id": "550e8400-e29b-41d4-a716-446655440002",
        "name": "수정된 시나리오",
        "design_data": {
            "nodes": [...],
            "edges": [...]
        },
        "play_data": {
            "start_point": "start",
            "variables": {...},
            "conditions": [...]
        }
    }
}
```

### (6) 이름으로 시나리오 조회: get_scenario_by_name

**Format**

| 구분 | 함수 | 내용 |
|------|------|------|
| Request | get_scenario_by_name | params: { name: **name** } |
| Result | SUCCESS | code: 0, data: { id: **id**, name: **name**, design_data: **design_data**, play_data: **play_data** } |
| Result | FAIL | code: -1, data: { fail_msg: **fail_msg** } |

### (7) 베타 테스트 설정: set_beta_test

**Format**

| 구분 | 함수 | 내용 |
|------|------|------|
| Request | set_beta_test | params: { id: **id** } |
| Result | SUCCESS | code: 0, data: { success_msg: **success_msg** } |
| Result | FAIL | code: -1, data: { fail_msg: **fail_msg** } |

### (8) 중복 체크: check_duplicate

**Format**

| 구분 | 함수 | 내용 |
|------|------|------|
| Request | check_duplicate | params: { id: **id**, name: **name** } |
| Result | SUCCESS | code: 0, data: { is_duplicate: **is_duplicate** } |
| Result | FAIL | code: -1, data: { fail_msg: **fail_msg** } |

## 3. 데이터 타입 정의

* id: string(36) - 시나리오 고유 ID (UUID)
* name: string(50) - 시나리오 이름
* title: string(100) - 시나리오 제목
* description: string(500) - 시나리오 설명
* design_data: JSON - 시나리오 디자인 데이터
* play_data: JSON - 시나리오 실행 데이터
* reg_dtime: datetime - 등록일시
* upd_dtime: datetime - 수정일시
* success_msg: string(64) - 성공 메시지
* fail_msg: string(64) - 실패 메시지
* is_duplicate: boolean - 중복 여부 (true/false)