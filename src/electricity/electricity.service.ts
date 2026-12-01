import { Injectable } from '@nestjs/common';

export type MeterType = 'residential' | 'business';

@Injectable()
export class ElectricityService {
  private readonly serviceCharges: Record<MeterType, number> = {
    residential: 40,
    business: 90,
  };

  calculate(units: number, type: MeterType) {
    const tier1Units = Math.min(units, 150);
    const tier2Units = Math.max(0, units - 150);
    const energyCharge = Math.round(tier1Units * 3 + tier2Units * 4);
    const serviceCharge = Math.round(this.serviceCharges[type]);
    const total = Math.round(energyCharge + serviceCharge);

    return {
      units,
      type,
      energyCharge,
      serviceCharge,
      total,
    };
  }
}