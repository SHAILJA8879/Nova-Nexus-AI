import { Router } from 'express';
import { createRequest, getRequests, respondToRequest } from '../controllers/request.controller';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

// Both routes are protected and require a valid JWT
router.use(authenticate);

router.post('/', createRequest);
router.get('/', getRequests);
router.put('/:id/respond', respondToRequest);

export default router;
