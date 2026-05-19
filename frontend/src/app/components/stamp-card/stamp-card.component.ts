import { Component, Input } from '@angular/core';
import { Stamp } from '../../services/stamp.service';

@Component({
  selector: 'app-stamp-card',
  templateUrl: './stamp-card.component.html',
  styleUrls: ['./stamp-card.component.css']
})
export class StampCardComponent {
  @Input() stamp!: Stamp;

  get displayPrice(): string {
    return `${this.stamp.price.amount.toFixed(2)} ${this.stamp.price.currency}`;
  }

  get conditionColor(): string {
    const grade = this.stamp.condition.grade;
    switch (grade) {
      case 'MINT':
      case 'NEAR_MINT':
        return 'success';
      case 'EXCELLENT':
      case 'VERY_FINE':
        return 'primary';
      case 'FINE':
        return 'accent';
      case 'AVERAGE':
        return 'warn';
      case 'POOR':
        return 'danger';
      default:
        return 'primary';
    }
  }
}