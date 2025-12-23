import React from 'react'
import { RouterProvider } from 'react-router-dom'
import { PublicRoutes } from './routes/router'

function App() {

  return (
   <>
   <RouterProvider router={PublicRoutes}></RouterProvider>
   
   </>
  )
}

export default App
