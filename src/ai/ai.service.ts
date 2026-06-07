import OpenAI from 'openai';
import Anthropic from '@anthropic-ai/sdk';
import { ENV } from '../config/env';

const openai = new OpenAI({ apiKey: ENV.OPENAI_API_KEY });
const anthropic = new Anthropic({ apiKey: ENV.ANTHROPIC_API_KEY });

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export const chatWithAI = async (
  messages: Message[],
  systemPrompt?: string
): Promise<string> => {

    // Mode mock pour tester sans clé API
  if (ENV.AI_PROVIDER === 'mock') {
    const lastMessage = messages[messages.length - 1].content;
    return `[Mock AI] Tu as dit: "${lastMessage}". Configure OPENAI_API_KEY ou ANTHROPIC_API_KEY pour une vraie réponse.`;
  }
  
  if (ENV.AI_PROVIDER === 'anthropic') {
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: systemPrompt || 'You are a helpful assistant.',
      messages,
    });

    return (response.content[0] as { text: string }).text;
  }

  // OpenAI par défaut
  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: systemPrompt || 'You are a helpful assistant.' },
      ...messages,
    ],
  });

  return response.choices[0].message.content || '';
};