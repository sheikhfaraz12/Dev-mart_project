import { createBrowserRouter } from "react-router-dom";
import HomePage from "../pages/home/home";
import SignUpPage from "../pages/auth/sign-up";
import LoginPage from "../pages/auth/login";

export const PublicRoutes = createBrowserRouter([
    {
        path: '/',
        element: <HomePage />
    },

    {
        path: '/auth/sign-up',
        element: <SignUpPage />
    },

    {
        path: '/auth/login',
        element: <LoginPage />
    },
]);
