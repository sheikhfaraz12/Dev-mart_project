import { createBrowserRouter } from "react-router-dom";
import HomePage from "../pages/home/home";

 export const PublicRoutes = createBrowserRouter([

    {
        path: '/',
        element: <HomePage></HomePage>


    }



])