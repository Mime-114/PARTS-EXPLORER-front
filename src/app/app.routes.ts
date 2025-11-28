import { Routes } from '@angular/router';
import { Login } from '../app/login/login';
import{Explore} from "./explore/explore"
import{PartsList} from "./parts-list/parts-list"

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'explore', component: Explore },
  { path: 'PartsList', component:PartsList}
];