// user.Route.js
const express = require('express');
const UserController = require('./user.Controller');

module.exports = function (app) {
     const router = express.Router();
     const userController = new UserController.UserController(app)

     // router.post('/create_account', (req, res) => {
     //     controllerAuth.ctl_createAccount(req, res);
     // });
     router.post('/create_account', userController.ctl_create_account);
     router.post('/login', userController.ctl_login);
     router.post('/update_score', userController.ctl_update_score);
     router.post('/logout', userController.ctl_logout);

     router.post('/init_nodes', userController.ctl_init_nodes);
     router.get('/reload_nodes', userController.ctl_reload_nodes);
     router.get('/get_all_nodes', userController.ctl_get_all_nodes);
     router.post('/insert_node', userController.ctl_insert_node);
     router.post('/update_node', userController.ctl_update_node);
     router.post('/delete_node', userController.ctl_delete_node);
     router.post('/find_scenario', userController.ctl_find_scenario);
     router.post('/insert_scenario', userController.ctl_insert_scenario);
     router.put('/update_scenario/:id', userController.ctl_update_scenario);
     router.get('/get_scenario/:id', userController.ctl_get_scenario);
     router.post('/get_scenario_by_nm', userController.ctl_get_scenario_by_nm);
     router.get('/get_all_scenario_list', userController.ctl_get_all_scenario_list);
     router.get('/delete_scenario/:id', userController.ctl_delete_scenario);
     router.get('/get_node/:name', userController.ctl_get_node);
     router.post('/simple_query', userController.ctl_simple_query);
     router.get('/get_scenario_list', userController.ctl_get_scenario_list);
     router.get('/get_llm_dist_model', userController.ctl_get_llm_dist_model);
     router.get('/get_design_init_info', userController.ctl_get_design_init_info);

     async function init_token() {
          await userController.ctl_init_token()
          return true
     }

     return {router, init_token}
}
