/*
* File: app.routes.ts
* Author: Kazi Máté Benjámin
* Copyright: 2026, Kazi Máté Benjámin
* Group: Szoft II-E
* Date: 2026-12-22
* Github: https://github.com/kadraen/
* Licenc: MIT
*/

import { Routes } from '@angular/router';
import { Home } from './home/home';
import { PaintingList } from './painting-list/painting-list';
import { About } from './about/about';

export const routes: Routes = [
  { path: '', component: Home, title: 'Főoldal | Festi' },
  { path: 'paintings', component: PaintingList, title: 'Festmények | Festi' },
  { path: 'about', component: About, title: 'Névjegy | Festi' },
  { path: '**', redirectTo: '' },
];
