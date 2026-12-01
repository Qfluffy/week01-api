import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { BookType, FineService } from './fine.service.js';

const VALID_TYPES: BookType[] = ['general', 'reserve', 'reference'];

@Controller('fine')
export class FineController {
  constructor(private readonly fineService: FineService) {}

  @Get()
  getFine(@Query('days') daysRaw?: string, @Query('type') typeRaw?: string) {
    if (daysRaw === undefined || daysRaw.trim() === '') {
      throw new BadRequestException('days ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    const days = Number(daysRaw);
    if (!Number.isInteger(days) || days < 0) {
      throw new BadRequestException('days ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    if (!typeRaw || !VALID_TYPES.includes(typeRaw as BookType)) {
      throw new BadRequestException('type ต้องเป็น general, reserve หรือ reference');
    }

    return this.fineService.calculate(days, typeRaw as BookType);
  }
}