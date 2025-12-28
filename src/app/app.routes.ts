import { Routes } from '@angular/router';
import { LoginComponent } from './core/auth/login.component';
import { authGuard } from './core/auth/guards/auth.guard';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    {
        path: 'dashboard',
        canActivate: [authGuard],
        loadComponent: () => import('./core/layout/dashboard-layout.component').then(m => m.DashboardLayoutComponent),
        children: [
            // We will lazy load the main dashboard view here
            { path: '', loadComponent: () => import('./features/dashboard/dashboard-home.component').then(m => m.DashboardHomeComponent) },
            { path: 'ai', loadComponent: () => import('./features/dashboard/pages/ai-page/ai-page.component').then(m => m.AiPageComponent) },

            // New Module Routes
            {
                path: 'claims',
                loadChildren: () => import('./features/claims/claims.routes').then(m => m.CLAIMS_ROUTES)
            },
            {
                path: 'settings',
                loadChildren: () => import('./features/settings/settings.routes').then(m => m.SETTINGS_ROUTES)
            },
            {
                path: 'admin',
                loadChildren: () => import('./features/admin/admin.routes').then(m => m.ADMIN_ROUTES)
            },
            {
                path: 'finance',
                loadChildren: () => import('./features/finance/finance.routes').then(m => m.FINANCE_ROUTES)
            },
            {
                path: 'profile',
                loadChildren: () => import('./features/iam/iam.routes').then(m => m.IAM_ROUTES)
            }
        ]
    },
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
];
