const {Router} = require('express');
const newRouter = Router();
const {createUsernameGet, createUsernamePost} = require('../controllers/newController');


newRouter.get('/', createUsernameGet);
newRouter.post('/create', createUsernamePost);


module.exports = newRouter; 