import { Injectable } from '@nestjs/common';

export type BookType = 'general' | 'reserve' | 'reference';

@Injectable()
export class FineService {
  private readonly rates: Record<BookType, number> = {
    general: 5,
    reserve: 20,
    reference: 50,
  };

  private readonly maxFine = 500;

  calculate(days: number, type: BookType) {
    const chargeableDays = Math.max(0, days - 3);
    const rate = this.rates[type];
    const rawTotal = chargeableDays * rate;
    const total = Math.round(Math.min(this.maxFine, rawTotal));

    return {
      days,
      type,
      chargeableDays,
      rate,
      total,
    };
  }
}