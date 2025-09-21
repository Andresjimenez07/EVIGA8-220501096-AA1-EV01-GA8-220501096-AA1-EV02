import { Router } from 'express';
import { userController } from '../controllers/user.controller.js';

const router = Router();

router.post('/registro', userController.create);
router.post("/login", (req, res) => userController.login(req, res));
router.get('/', userController.findAll);
router.get('/:id', userController.findById);
router.put('/:id', userController.update);
router.delete('/:id', userController.delete);

export default router;
