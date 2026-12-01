import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { ShippingService, ShippingZone } from './shipping.service.js';

const VALID_ZONES: ShippingZone[] = ['bangkok', 'north', 'south'];

@Controller('shipping')
export class ShippingController {
  constructor(private readonly shippingService: ShippingService) {}

  @Get()
  getShipping(@Query('weight') weightRaw?: string, @Query('zone') zoneRaw?: string) {
    if (weightRaw === undefined || weightRaw.trim() === '') {
      throw new BadRequestException('weight ต้องเป็นตัวเลขมากกว่า 0');
    }

    const weight = Number(weightRaw);
    if (Number.isNaN(weight) || !Number.isFinite(weight) || weight <= 0) {
      throw new BadRequestException('weight ต้องเป็นตัวเลขมากกว่า 0');
    }

    if (!zoneRaw || !VALID_ZONES.includes(zoneRaw as ShippingZone)) {
      throw new BadRequestException('zone ต้องเป็น bangkok, north หรือ south');
    }

    return this.shippingService.calculate(weight, zoneRaw as ShippingZone);
  }
}