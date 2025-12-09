import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './styles/global.css';

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import RegisterPage from './pages/register.jsx';
import UserPage from './pages/user.jsx';
import HomePage from './pages/home.jsx';
import LoginPage from './pages/login.jsx';
import ProductsPage from './pages/products.jsx';
import ProductFormPage from './pages/productForm.jsx';
import CategoryFormPage from './pages/categoryForm.jsx';
import ProfilePage from './pages/profile.jsx';
import CheckoutPage from './pages/checkout.jsx';
import SearchPage from './pages/search.jsx';
import { AuthWrapper } from './components/context/AuthContext';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />
      },
      {
        path: "user",
        element: <UserPage />
      },
      {
        path: "register",
        element: <RegisterPage />
      },
      {
        path: "login",
        element: <LoginPage />
      },
      {
        path: "products",
        element: <ProductsPage />
      },
      {
        path: "products/create",
        element: <ProductFormPage />
      },
      {
        path: "products/:id/edit",
        element: <ProductFormPage />
      },
      {
        path: "categories/create",
        element: <CategoryFormPage />
      },
      {
        path: "categories/:id/edit",
        element: <CategoryFormPage />
      },
      {
        path: "profile",
        element: <ProfilePage />
      },
      {
        path: "checkout",
        element: <CheckoutPage />
      },
      {
        path: "search",
        element: <SearchPage />
      }
    ],
  },
]);

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Failed to find the root element');

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <AuthWrapper>
      <RouterProvider router={router} />
    </AuthWrapper>
  </React.StrictMode>,
)