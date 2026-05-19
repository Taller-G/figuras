import { Component, Input } from '@angular/core';
import { Stamp } from '../../services/stamp.service';

@Component({
  selector: 'app-stamp-list',
  templateUrl: './stamp-list.component.html',
  styleUrls: ['./stamp-list.component.css']
})
export class StampListComponent {
  @Input() stamps: Stamp[] = [];
  @Input() loading = false;
}