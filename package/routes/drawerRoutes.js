import { StackNavigator } from "../navigators/AppNavigator";

export const drawerRoutes = [
    {
        name: "HomeStack",
        component: StackNavigator,
        options: {
            title: "Home",
        },
    }
];