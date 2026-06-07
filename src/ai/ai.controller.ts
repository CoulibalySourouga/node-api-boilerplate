import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { chatWithAI } from './ai.service';

export const chat = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { message, systemPrompt, history } = req.body;

    const messages = [
      ...history,
      { role: 'user' as const, content: message },
    ];

    const reply = await chatWithAI(messages, systemPrompt);

    res.status(200).json({
      reply,
      history: [
        ...messages,
        { role: 'assistant', content: reply },
      ],
    });
  } catch (error) {
    console.error('AI Error:', error); // 👈 log ajouté
    res.status(500).json({ message: "Erreur lors de l'appel IA" });
  }
};