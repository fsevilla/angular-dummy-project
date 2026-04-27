import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Movies } from './pages/movies/movies';
import { Users } from './pages/users/users';
import { UserDetails } from './pages/users/user-details/user-details';
import { Login } from './pages/login/login';
import { NotFound } from './pages/not-found/not-found';
import { UsersList } from './pages/users/users-list/users-list';
import { CreateUser } from './pages/users/create-user/create-user';

// ng g c pages/home

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'login', component: Login },
    { path: 'movies', component: Movies },
    { path: 'users', component: Users, children: [
        { path: '', component: UsersList },
        { path: 'new', component: CreateUser },
        { path: ':id', component: UserDetails }
    ] },
    { path: '**', component: NotFound }
];
