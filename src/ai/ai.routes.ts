import { Router } from 'express';
import { chat } from './ai.controller';
import { protect } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { chatSchema } from './ai.validation';

const router = Router();

/**
 * @swagger
 * /api/ai/chat:
 *   post:
 *     summary: Chat avec l'IA
 *     tags: [AI]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [message]
 *             properties:
 *               message:
 *                 type: string
 *                 example: Bonjour, qui es-tu ?
 *               systemPrompt:
 *                 type: string
 *                 example: Tu es un assistant utile.
 *               history:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     role:
 *                       type: string
 *                       enum: [user, assistant]
 *                     content:
 *                       type: string
 *     responses:
 *       200:
 *         description: Réponse de l'IA
 *       500:
 *         description: Erreur IA
 */
router.post('/chat', protect, validate(chatSchema), chat);

export default router;