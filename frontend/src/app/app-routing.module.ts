import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { StampsPageComponent } from './pages/stamps/stamps.component';
import { CollectionsPageComponent } from './pages/collections/collections.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'stamps', component: StampsPageComponent },
  { path: 'collections', component: CollectionsPageComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }