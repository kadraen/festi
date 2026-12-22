import Router from 'express'
const router = Router()

import AuthController from '../controllers/authController.js';
import UserController from '../controllers/userController.js';
import verifyToken from '../middleware/authjwt.js';
import PaintingController from '../controllers/paintingController.js';
 
router.post('/register', AuthController.register)
router.post('/login', AuthController.login)
router.get('/users', [verifyToken], UserController.index)
router.get('/users/:id', [verifyToken], UserController.show)
router.put('/users/:id/password', [verifyToken], UserController.updatePassword)
router.delete('/users/:id', [verifyToken], UserController.destroy)

router.get('/paintings', PaintingController.index);
router.get('/paintings/:id', PaintingController.show);
router.post('/paintings', PaintingController.store);
router.put('/paintings/:id', PaintingController.update);
router.delete('/paintings/:id', PaintingController.destroy);

export default router
