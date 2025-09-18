import { createBrowserRouter, Navigate } from "react-router-dom"
import Main from "../components/Main"

export const Router = createBrowserRouter([
    {
        path: '/', element: <Navigate to="/list-post" replace />
    },
    {
        path: '/list-post', element: <Main />
    },
    {
        path: 'posts/new', element: <Main />
    },
    { path: '/posts/:id/edit', element: <Main /> }


])