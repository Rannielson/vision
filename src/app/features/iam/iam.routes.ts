import { Routes } from '@angular/router';

export const IAM_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () => import('./components/profile/profile.component').then(m => m.ProfileComponent)
    }
];
