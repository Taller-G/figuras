import { Component, Input } from '@angular/core';

export interface Collection {
  id: string;
  name: string;
  description?: string;
  ownerId: string;
  stampCount: number;
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
}

@Component({
  selector: 'app-collection-list',
  templateUrl: './collection-list.component.html',
  styleUrls: ['./collection-list.component.css']
})
export class CollectionListComponent {
  @Input() collections: Collection[] = [];
  @Input() loading = false;

  trackByCollectionId(index: number, collection: Collection): string {
    return collection.id;
  }
}