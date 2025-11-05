import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Favorite from './pages/Favorite';
import Login from '../src/Components/Login/Login'
import Register from './Components/Register/Register';
// import Wishlist from './pages/Wishlist'

const myRouter = createBrowserRouter([
    {
        path: "/",
        element: <Layout/>,
        children: [
            {
                path:"",
                element: <Home/>
            },
            {
                path: "contact",
                element: <Contact/>
            },
            {
                path: "favorite",
                element: <Favorite/>
            },  
            {
                path: "login",
                element: <Login/>
            },        
            {
                path: "register",
                element: <Register/>
            },
            // {
            //     path: "wishlist",
            //     element: <Wishlist/>
            // }   
        ]               
    }                   
])                      
                        
                        
export default myRouter 