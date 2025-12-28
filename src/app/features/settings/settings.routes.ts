import { Routes } from '@angular/router';

export const SETTINGS_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () => import('./components/settings-dashboard/settings-dashboard.component').then(m => m.SettingsDashboardComponent)
    },
    {
        path: 'event-types',
        loadComponent: () => import('./components/event-type-list/event-type-list.component').then(m => m.EventTypeListComponent)
    },
    {
        path: 'event-types/:id',
        loadComponent: () => import('./components/event-type-form/event-type-form.component').then(m => m.EventTypeFormComponent)
    }
];

