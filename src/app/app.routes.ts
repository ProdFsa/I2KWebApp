import { Routes } from '@angular/router';
import { Shipment } from './components/shipment/shipment';

export const routes: Routes = [

    {
        path: 'shipment',
        loadComponent: () =>
            import('./components/shipment/shipment')
                .then(c => c.Shipment),
        data: { title: 'Shipment Management' }
    },

    {
        path: 'report',
        loadComponent: () =>
            import('./components/report/report')
                .then(c => c.Report),
        data: { title: 'Report' }
    },

    {
        path: 'user',
        loadComponent: () =>
            import('./components/user/user')
                .then(c => c.UserComponent),
        data: { title: 'User Management' }
    }

];