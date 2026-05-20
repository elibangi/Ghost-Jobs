import express from 'express';
import * as controller from './auth.controller.js';

let router = express.Router();
export {router};
router.post('/signup', controller.signup);
router.post('/login', controller.login);
router.post('/google', controller.google);
router.post('/logout', controller.signout);
router.get('/me', controller.me);