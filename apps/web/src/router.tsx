import { createRouter } from '@tanstack/react-router';
import { LoadingSpinner } from './components/loading';
import { routeTree } from './routeTree.gen';

export const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
  defaultPendingComponent: LoadingSpinner,
  defaultPendingMs: 300,
  defaultPendingMinMs: 600,
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
