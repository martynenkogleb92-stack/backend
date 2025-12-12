import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class ThreadsSearchService {
  async search(query: string) {
    const apiKey = process.env.ZENSERP_KEY;

    if (!apiKey) {
      throw new Error('ZENSERP_KEY is missing in .env');
    }

    const url = 'https://app.zenserp.com/api/v2/search';

    const response = await axios.get(url, {
      params: {
        apikey: apiKey,
        q: `${query} site:threads.net`,
      },
    });

    const data: any = response.data; // 👈 добавили явный тип

    return data.organic ?? [];
  }
}
