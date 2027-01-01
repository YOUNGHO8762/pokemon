import { createBrowserRouter } from 'react-router';
import ErrorPage from '@/pages/Error';
import Detail from '@/pages/Detail';
import Pokemons from '@/pages/Pokemons';

const router = createBrowserRouter([
  {
    path: '/',
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Pokemons />,
      },
      {
        path: ':name',
        element: <Detail />,
      },
    ],
  },
]);

export default router;
