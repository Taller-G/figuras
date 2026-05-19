import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  features = [
    {
      icon: 'collections_bookmark',
      title: 'Manage Your Stamps',
      description: 'Catalog and organize your stamp collection with detailed information and images.'
    },
    {
      icon: 'folder',
      title: 'Create Collections',
      description: 'Group your stamps into custom collections by theme, country, or any criteria you choose.'
    },
    {
      icon: 'search',
      title: 'Advanced Search',
      description: 'Find stamps quickly with powerful search filters by country, year, condition, and more.'
    },
    {
      icon: 'trending_up',
      title: 'Track Value',
      description: 'Monitor the estimated value of your stamps and track market trends.'
    }
  ];
}