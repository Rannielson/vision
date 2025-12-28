import { Routes } from '@angular/router';

export const CLAIMS_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () => import('./components/claims-list/claims-list.component').then(m => m.ClaimsListComponent)
    },
    {
        path: 'new',
        loadComponent: () => import('./components/claim-create/claim-create.component').then(m => m.ClaimCreateComponent)
    },
    {
        path: ':id',
        loadComponent: () => import('./components/claim-details/claim-details.component').then(m => m.ClaimDetailsComponent)
    }
];
