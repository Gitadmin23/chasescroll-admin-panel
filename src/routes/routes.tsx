import Login from "@/pages/auth/Login";
import ErrorPage from "@/pages/ErrorPage";
import { RouteObject } from "react-router-dom";

const ROUTES: RouteObject[] = [
    {
        path: '/',
        Component: Login,
        errorElement: <ErrorPage />
    }
];

export default ROUTES;