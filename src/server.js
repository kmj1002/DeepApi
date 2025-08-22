const app = require('./app');
const UserController = require('./frame/user/user.Controller');

const config = app.locals.config
const port = config.COMMON.PORT || 3000;
const host = config.COMMON.HOST || 'localhost';

const userController = new UserController.UserController(app);

/* app.listen(port, () => {
    console.log(`Server running on port ${port}`);
})
*/
(async () => {
    await userController.initializeNodePool().then(() => {
        app.listen(port, host, () => {
            console.log(`Server running on host ${host}, port: ${port}`);
        })
    })
})(); 