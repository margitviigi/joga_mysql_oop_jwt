const express = require('express')
const router = express.Router()
const userController = require('../controllers/user');
const { authRequired, roleRequired } = require('../utils/auth');


router.get('/register', (req, res) => res.render('register'))
router.get('/login', (req, res) => res.render('login'))


router.post('/users/register', (req, res) => userController.register(req, res))
router.post('/users/login', (req, res) => userController.login(req, res))
router.post('/users/change-role', authRequired, roleRequired('admin'), (req, res) => userController.changeRole(req, res))

module.exports = router