import { Injectable } from '@nestjs/common';

export type ShippingZone = 'bangkok' | 'north' | 'south';

@Injectable()
export class ShippingService {
  private readonly zoneFees: Record<ShippingZone, number> = {
    bangkok: 0,
    north: 10,
    south: 25,
  };

  calculate(weight: number, zone: ShippingZone) {
    const extraKg = weight > 1 ? Math.ceil(weight - 1) : 0;
    const baseFee = Math.round(50 + extraKg * 18);
    const zoneFee = Math.round(this.zoneFees[zone]);
    const total = Math.round(baseFee + zoneFee);

    return {
      weight,
      zone,
      baseFee,
      zoneFee,
      total,
    };
  }
}