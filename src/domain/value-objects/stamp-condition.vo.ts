export enum ConditionGrade {
  MINT = 'MINT',
  NEAR_MINT = 'NEAR_MINT',
  EXCELLENT = 'EXCELLENT',
  VERY_FINE = 'VERY_FINE',
  FINE = 'FINE',
  AVERAGE = 'AVERAGE',
  POOR = 'POOR',
}

export class StampCondition {
  private constructor(private readonly grade: ConditionGrade) {}

  static mint(): StampCondition {
    return new StampCondition(ConditionGrade.MINT);
  }

  static nearMint(): StampCondition {
    return new StampCondition(ConditionGrade.NEAR_MINT);
  }

  static excellent(): StampCondition {
    return new StampCondition(ConditionGrade.EXCELLENT);
  }

  static veryFine(): StampCondition {
    return new StampCondition(ConditionGrade.VERY_FINE);
  }

  static fine(): StampCondition {
    return new StampCondition(ConditionGrade.FINE);
  }

  static average(): StampCondition {
    return new StampCondition(ConditionGrade.AVERAGE);
  }

  static poor(): StampCondition {
    return new StampCondition(ConditionGrade.POOR);
  }

  static fromString(grade: string): StampCondition {
    const upperGrade = grade.toUpperCase() as ConditionGrade;
    if (!Object.values(ConditionGrade).includes(upperGrade)) {
      throw new Error(`Invalid stamp condition: ${grade}`);
    }
    return new StampCondition(upperGrade);
  }

  getGrade(): ConditionGrade {
    return this.grade;
  }

  getValue(): string {
    return this.grade;
  }

  getNumericValue(): number {
    const values = {
      [ConditionGrade.MINT]: 10,
      [ConditionGrade.NEAR_MINT]: 9,
      [ConditionGrade.EXCELLENT]: 8,
      [ConditionGrade.VERY_FINE]: 7,
      [ConditionGrade.FINE]: 6,
      [ConditionGrade.AVERAGE]: 4,
      [ConditionGrade.POOR]: 2,
    };
    return values[this.grade];
  }

  getDescription(): string {
    const descriptions = {
      [ConditionGrade.MINT]: 'Perfect condition, as new',
      [ConditionGrade.NEAR_MINT]: 'Nearly perfect with very minor flaws',
      [ConditionGrade.EXCELLENT]: 'Very good condition with minor wear',
      [ConditionGrade.VERY_FINE]: 'Good condition with some visible wear',
      [ConditionGrade.FINE]: 'Acceptable condition with moderate wear',
      [ConditionGrade.AVERAGE]: 'Below average with significant wear',
      [ConditionGrade.POOR]: 'Poor condition with major defects',
    };
    return descriptions[this.grade];
  }

  isBetterThan(other: StampCondition): boolean {
    return this.getNumericValue() > other.getNumericValue();
  }

  isWorseThan(other: StampCondition): boolean {
    return this.getNumericValue() < other.getNumericValue();
  }

  equals(other: StampCondition): boolean {
    return this.grade === other.grade;
  }

  toString(): string {
    return this.grade.replace('_', ' ');
  }

  toJSON(): string {
    return this.grade;
  }
}