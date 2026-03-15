import { createBrowserRouter } from 'react-router';
import RootLayout from '../layouts/RootLayout';
import Home from '../pages/Home';
import axios from 'axios';
import SingleBookDetail from '../components/SingleBookDetail';
import ListedBooks from '../pages/ListedBooks';

let myrouter = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
        loader: async () => {
          const response = await axios.get('/booksData.json');
          return response;
        },
      },
      {
        path: '/bookDetail/:id',
        Component: SingleBookDetail,
        loader: async () => {
          const response = await axios.get('/booksData.json');
          return response;
        },
      },
      {
        path: '/listedBooks',
        Component: ListedBooks,
        loader: async () => {
          const response = await axios.get('/booksData.json');
          return response;
        },
      },
    ],
  },
]);

export default myrouter;
