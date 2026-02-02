import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home/Home.jsx"
import Login from "./pages/Login/Login.jsx"
import CategoryProduct from "./pages/CategoryProducts/CategoryProducts.jsx"
import ProductDetails from "./pages/ProductDetails/ProductDetails.jsx"
import Cart from "./pages/Cart/Cart.jsx";
import NotFound from "./pages/NotFound/NotFound.jsx";
import RequireAuth from "./componets/RequireAuth.jsx";
export const router = createBrowserRouter([
    {
        path : "/",
        element : <Home/>
    },
    {
        path : "/login",
        element : <Login/>
    },
    {
        path : "/category/:name",
        element : <CategoryProduct/>
    },
    {
        path : "/cart",
        element :<Cart/> 
    },
    {
        path : "/product/:id",
        element : <RequireAuth><ProductDetails/></RequireAuth>
    },
    {
        path : "*",
        element : <NotFound/>
    },
])