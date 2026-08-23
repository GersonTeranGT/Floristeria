import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		loadComponent: () => import('./components/home/home').then(({ Home }) => Home)
	},
	{
		path: 'chat',
		loadComponent: () => import('./components/chat/chat').then(({ Chat }) => Chat)
	},
	{ path: '**', redirectTo: '' }
];
