import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () => import('./components/tenant-list/tenant-list.component').then(m => m.TenantListComponent)
    },
    {
        path: 'new',
        loadComponent: () => import('./components/tenant-form/tenant-form.component').then(m => m.TenantFormComponent)
    },
    {
        path: ':id',
        loadComponent: () => import('./components/tenant-form/tenant-form.component').then(m => m.TenantFormComponent)
    }
];
