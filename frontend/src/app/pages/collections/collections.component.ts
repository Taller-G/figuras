import { Component, OnInit } from '@angular/core';
import { Collection } from '../../components/collection-list/collection-list.component';

@Component({
  selector: 'app-collections',
  templateUrl: './collections.component.html',
  styleUrls: ['./collections.component.css']
})
export class CollectionsPageComponent implements OnInit {
  collections: Collection[] = [];
  loading = false;

  ngOnInit(): void {
    this.loadCollections();
  }

  loadCollections(): void {
    this.loading = true;
    
    // Mock data for now - replace with actual service call
    setTimeout(() => {
      this.collections = [
        {
          id: '1',
          name: 'Vintage European Stamps',
          description: 'A collection of vintage stamps from various European countries dating from 1840 to 1950.',
          ownerId: 'user-1',
          stampCount: 45,
          isPublic: true,
          createdAt: new Date('2024-01-15'),
          updatedAt: new Date('2024-01-20'),
        },
        {
          id: '2',
          name: 'Olympic Games Collection',
          description: 'Commemorative stamps from Olympic Games throughout history.',
          ownerId: 'user-1',
          stampCount: 23,
          isPublic: false,
          createdAt: new Date('2024-02-01'),
          updatedAt: new Date('2024-02-01'),
        },
        {
          id: '3',
          name: 'Wildlife and Nature',
          description: 'Beautiful stamps featuring wildlife and natural landscapes from around the world.',
          ownerId: 'user-1',
          stampCount: 67,
          isPublic: true,
          createdAt: new Date('2024-01-10'),
          updatedAt: new Date('2024-02-15'),
        },
      ];
      this.loading = false;
    }, 1000);
  }

  onCreateCollection(): void {
    // TODO: Open create collection dialog
    console.log('Create new collection');
  }
}