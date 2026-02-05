import { Routes } from '@angular/router';
import { afternoonsRoutes } from './features/afternoons/afternoons.routes';
import { AfternoonStore } from './features/afternoons/store';
import { HomePage } from './pages/home.page/home.page';

export const routes: Routes = [
  {
    path: 'afternoons',
    children: afternoonsRoutes,
    providers: [ AfternoonStore ]
  },
  {
    path: '',
    component: HomePage,
    providers: [ AfternoonStore]
  }
];
