import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { ElectricityService, MeterType } from './electricity.service.js';

const VALID_METER_TYPES: MeterType[] = ['residential', 'business'];

@Controller('electricity')
export class ElectricityController {
  constructor(private readonly electricityService: ElectricityService) {}

  @Get()
  getElectricity(@Query('units') unitsRaw?: string, @Query('type') typeRaw?: string) {
    if (unitsRaw === undefined || unitsRaw.trim() === '') {
      throw new BadRequestException('units ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    const units = Number(unitsRaw);
    if (!Number.isInteger(units) || units < 0) {
      throw new BadRequestException('units ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    if (!typeRaw || !VALID_METER_TYPES.includes(typeRaw as MeterType)) {
      throw new BadRequestException('type ต้องเป็น residential หรือ business');
    }

    return this.electricityService.calculate(units, typeRaw as MeterType);
  }
}