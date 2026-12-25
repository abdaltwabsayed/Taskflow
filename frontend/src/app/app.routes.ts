import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'login', component: Login },
    { path: 'about', component: About },
    { path: 'not-found', component: NotFound },
    { path: '**', redirectTo: 'not-found', pathMatch: 'full'}
];
