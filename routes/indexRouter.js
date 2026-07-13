const {Router} = require('express');
const indexRouter = Router();
const {getUser} = require('../controllers/indexController');

indexRouter.get('/', getUser);

module.exports = indexRouter;