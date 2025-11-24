import React from 'react'
import { RouterProvider } from 'react-router-dom'
import { PublicRoutes } from './routes/router'

function App() {

  return (
   <>
   <RouterProvider router={PublicRoutes}></RouterProvider>
   <h1 className='actiive_heading'> hello world</h1>
   </>
  )
}

export default App
