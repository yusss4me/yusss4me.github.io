import React from 'react'
import "./styles/style.css"
import Home from './pages/Home.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import ComingSoon from './pages/ComingSoon.jsx';
import MainLayouts from './layouts/MainLayouts.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayouts />,
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
        path: "/coming-soon",
        element: <ComingSoon />
      }
    ]
  }
    
])
function App() {
  return <RouterProvider router={router} />;
}

export default App