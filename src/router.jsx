import { createBrowserRouter } from "react-router-dom";
import NotFound from "./views/NotFound";
import DefaultLayout from "./layouts/DefaultLayout";
import Homepage from "./views/Homepage";
import Login from "./views/Login";

const router = createBrowserRouter([
    {
        path: '/',
        element: <DefaultLayout />,
        children: [
            { index: true, element: <Homepage /> },
            {path:'/login', element: <Login />}
        ]
    },
    {
        path: '*',
        element: <NotFound />
    }
])

export default router