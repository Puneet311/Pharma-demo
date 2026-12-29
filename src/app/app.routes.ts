import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home.component').then((m) => m.HomeComponent),
    title: 'Home - UP FSDA Pharmacy Public Disclosure Portal',
  },
  {
    path: 'licence',
    loadComponent: () =>
      import('./pages/licence/licence.component').then((m) => m.LicenceComponent),
    title: 'Drug Licence & Pharmacy Information - UP FSDA Public Disclosure Portal',
  },
  {
    path: 'pharmacist',
    loadComponent: () =>
      import('./pages/pharmacist/pharmacist.component').then((m) => m.PharmacistComponent),
    title: 'Registered Pharmacist Credentials - UP FSDA Public Disclosure Portal',
  },
  {
    path: 'stock',
    loadComponent: () =>
      import('./pages/stock/stock.component').then((m) => m.StockComponent),
    title: 'Medicine Stock Directory - UP FSDA Public Disclosure Portal',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
