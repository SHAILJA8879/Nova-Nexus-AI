import { Router } from 'express';
import { register, login, verify, me } from '../controllers/auth.controller';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/verify', authenticate, verify);
router.get('/me', authenticate, me);

export default router;
