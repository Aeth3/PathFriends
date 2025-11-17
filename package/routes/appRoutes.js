import Home from "../auth-components/Home/Home";
import HomeScreen from "../features/Home/HomeScreen";


export const appRoutes = [
    {
        name: "Home",
        component: Home,
        options: {
            title: "Home",
            headerShown: false,
        },
    },
   
]