import { Routes } from '@angular/router';


export const routes: Routes = [
  // The empty path '' redirects to 'users' – already done for you.
  {
    path: '',
    redirectTo: 'users',
    pathMatch: 'full',
  },

  // Path to Material Table for users
  {
    path: 'users',
    loadComponent: () =>
    import('./pages/user-list/user-list.component')
    .then(m => m.UserListComponent),
  },
  
  // Path to User Detail 
  {
    path: 'users/:id',
    loadComponent: () =>
    import('./pages/user-detail/user-detail.component')
    .then(m => m.UserDetailComponent),
  },

  // Paths used for error handling
 {
    path: 'error',
    loadComponent: () => import('./pages/error/error.component').then(m => m.ErrorComponent),
  },

  {
    path: '**',
    loadComponent: () => import('./pages/error/error.component').then(m => m.ErrorComponent),
  }
];
