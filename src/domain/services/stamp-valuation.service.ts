import { Stamp } from '../entities/stamp.entity';
import { Price } from '../value-objects/price.vo';
import { StampCondition } from '../value-objects/stamp-condition.vo';

export interface MarketData {
  basePrice: Price;
  recentSales: Price[];
  averagePrice: Price;
  priceRange: {
    min: Price;
    max: Price;
  };
}

export class StampValuationService {
  calculateEstimatedValue(stamp: Stamp, marketData?: MarketData): Price {
    const basePrice = marketData?.basePrice || stamp.price;
    const conditionMultiplier = this.getConditionMultiplier(stamp.condition);
    const ageMultiplier = this.getAgeMultiplier(stamp.year);
    const rarityMultiplier = this.getRarityMultiplier(stamp);

    const estimatedAmount = 
      basePrice.getAmount() * 
      conditionMultiplier * 
      ageMultiplier * 
      rarityMultiplier;

    return Price.create(
      Math.round(estimatedAmount * 100) / 100,
      basePrice.getCurrency(),
    );
  }

  compareStampValues(stamp1: Stamp, stamp2: Stamp): {
    stamp1Value: Price;
    stamp2Value: Price;
    difference: Price;
    moreValuable: 'stamp1' | 'stamp2' | 'equal';
  } {
    const value1 = this.calculateEstimatedValue(stamp1);
    const value2 = this.calculateEstimatedValue(stamp2);

    let moreValuable: 'stamp1' | 'stamp2' | 'equal';
    let difference: Price;

    if (value1.isGreaterThan(value2)) {
      moreValuable = 'stamp1';
      difference = value1.subtract(value2);
    } else if (value2.isGreaterThan(value1)) {
      moreValuable = 'stamp2';
      difference = value2.subtract(value1);
    } else {
      moreValuable = 'equal';
      difference = Price.create(0, value1.getCurrency());
    }

    return {
      stamp1Value: value1,
      stamp2Value: value2,
      difference,
      moreValuable,
    };
  }

  assessPriceAccuracy(stamp: Stamp, marketData: MarketData): {
    currentPrice: Price;
    estimatedValue: Price;
    accuracy: 'undervalued' | 'overvalued' | 'accurate';
    deviation: number; // percentage
  } {
    const currentPrice = stamp.price;
    const estimatedValue = this.calculateEstimatedValue(stamp, marketData);
    
    const deviation = 
      ((currentPrice.getAmount() - estimatedValue.getAmount()) / 
       estimatedValue.getAmount()) * 100;

    let accuracy: 'undervalued' | 'overvalued' | 'accurate';
    if (Math.abs(deviation) <= 5) {
      accuracy = 'accurate';
    } else if (deviation < 0) {
      accuracy = 'undervalued';
    } else {
      accuracy = 'overvalued';
    }

    return {
      currentPrice,
      estimatedValue,
      accuracy,
      deviation: Math.abs(deviation),
    };
  }

  private getConditionMultiplier(condition: StampCondition): number {
    const numericValue = condition.getNumericValue();
    // Linear mapping from condition value (2-10) to multiplier (0.3-1.5)
    return 0.3 + ((numericValue - 2) / 8) * 1.2;
  }

  private getAgeMultiplier(year: number): number {
    const currentYear = new Date().getFullYear();
    const age = currentYear - year;

    if (age < 10) return 1.0;
    if (age < 25) return 1.1;
    if (age < 50) return 1.3;
    if (age < 100) return 1.6;
    return 2.0; // Very old stamps
  }

  private getRarityMultiplier(stamp: Stamp): number {
    // This is a simplified rarity assessment
    // In a real system, this would use comprehensive catalog data
    let multiplier = 1.0;

    // Country-based rarity (simplified)
    const rareCountries = ['MONACO', 'LIECHTENSTEIN', 'SAN MARINO'];
    if (rareCountries.includes(stamp.country.toUpperCase())) {
      multiplier *= 1.2;
    }

    // Year-based rarity (very old or very new)
    if (stamp.year < 1900 || stamp.year === new Date().getFullYear()) {
      multiplier *= 1.15;
    }

    // Catalog number pattern (simplified heuristic)
    if (stamp.catalogNumber?.includes('ERROR') || stamp.catalogNumber?.includes('MISPRINT')) {
      multiplier *= 1.5;
    }

    return multiplier;
  }
}