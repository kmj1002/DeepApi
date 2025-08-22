#!/bin/bash
#curl -X POST http://localhost:65500/api/create_account -H "Content-Type: application/json" -d '{"api": "create_account", "params": {"id": "fuhaha4", "pw": "12334323242" } }'
#curl -X POST http://localhost:65500/api/create_account -H "Content-Type: application/json" -d '{"aaa": "create_account", "params": {"id": "fuhaha4", "pw": "12334323242" } }'
#curl -X POST http://localhost:65500/api/login -H "Content-Type: application/json" -d '{"api": "login", "params": {"id": "fuhaha4", "pw": "12334323242" } }/'
#curl -X POST http://localhost:65500/api/update_score -H "Content-Type: application/json" -d '{"api": "update_score", "params": {"id": "fuhaha4", "token": "3152487221754554", "point" : 320 } }'
#curl -X POST http://localhost:65500/api/logout -H "Content-Type: application/json" -d '{"api": "logout", "params": {"id": "fuhaha4", "token": "3152487221754554" } }'

curl -X POST http://ted-c17.duckdns.org:65500/api/create_account -H "Content-Type: application/json" -d '{"aaa": "create_account", "params": {"id": "fuhaha4", "pw": "12334323242" } }'




