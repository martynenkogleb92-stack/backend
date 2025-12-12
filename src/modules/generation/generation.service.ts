import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';
import { ThreadsSearchService } from '../threads-search/threads-search.service';

@Injectable()
export class GenerationService {
  private openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  constructor(private readonly threadsSearch: ThreadsSearchService) {}

  async generatePosts(topic: string, count: number) {
    // Получаем тренды по теме
    const trends = await this.threadsSearch.search(topic);

    const trendsText = trends
      .map((t, i) => `${i + 1}) ${t.title} — ${t.description}`)
      .join('\n');

    const prompt = `
Ты — эксперт по созданию вирусных постов для Threads.
Проанализируй тренды ниже и создай ${count} свежих, оригинальных постов, которые попадут в рекомендации.

ТРЕНДЫ Threads:
${trendsText}

ТРЕБОВАНИЯ:
• Формат: короткие, цепляющие, хук в начале.
• Эмоциональный стиль.
• Без воды.
• Каждый пост на новой строке.
• Посты должны быть уникальными и цепляющими.

Сгенерируй ${count} постов на тему "${topic}".
    `;

    const completion = await this.openai.chat.completions.create({
      model: 'gpt-4.1',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 4000,
    });

    const raw = completion.choices[0].message.content || '';
    const posts = raw.split('\n').filter((p) => p.trim() !== '');

    return posts;
  }
}
