import React from 'react'; //import lines
import ReactDOM from 'react-dom/client'; 
import './index.css';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';//import these functions. will be used later

import Root from './pages/Root.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import LogIn from './pages/LogIn.jsx';
import SignUp from './pages/SignUp.jsx';
import Shop from './pages/Shop.jsx';

import Dashboard from './admin/Dashboard.jsx';
import ProtectAdmin from './components/ProtectAdmin.jsx';
import MonitorCustomers from './admin/MonitorCustomers.jsx';
import ProductListings from './admin/ProductListings.jsx';

const router = createBrowserRouter([//from what i can understand, here are the links for frontend
  { path: '/', 
    element: (
      <ProtectedRoute>
        <Root />
      </ProtectedRoute>
    ), 
    children: [//insert here the components within the path
      { index: true, element: <Navigate to="shop" replace /> }, //everytime the customer user tries to go '/', theyll be redirected to '/shop' instead
      { path: 'shop', element: <Shop />},
    ]
  },
  { path: '/dashboard', 
    element: (
      <ProtectAdmin>
        <Dashboard />
      </ProtectAdmin>
    ), 
    children: [//insert here the components within the path
      { path: 'monitor-customers', element: <MonitorCustomers />},
      { path: 'product-list', element: <ProductListings />},
    ]
  },
  { path: 'log-in', element: <LogIn />},
  { path: 'sign-up', element: <SignUp />}
]);

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)