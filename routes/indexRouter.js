const {Router} = require('express');
const indexRouter = Router();
const {getUser, searchUser, deleteUser} = require('../controllers/indexController');

indexRouter.get('/', getUser);
indexRouter.get('/index/search', searchUser)
indexRouter.get('/index/delete', deleteUser)

module.exports = indexRouter;