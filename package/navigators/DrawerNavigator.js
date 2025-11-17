import { createDrawerNavigator } from "@react-navigation/drawer";
import { drawerRoutes } from "../routes/drawerRoutes";

const Drawer = createDrawerNavigator();

export default function DrawerNavigator({ StackNavigator, paddingTop }) {
    return (
        <Drawer.Navigator
            screenOptions={{
                headerShown: true,
                drawerType: "slide",
                overlayColor: "transparent",
                drawerStyle: {
                    backgroundColor: "#fff",
                    width: 250,
                },
            }}
        >
            {drawerRoutes.map((route) => <Drawer.Screen
                name={route.name}
                component={StackNavigator}
                options={{ title: route.options.title }}
                initialParams={{ paddingTop }}
            />)}
            {/* You can add more Drawer screens here later */}
            {/* <Drawer.Screen name="Settings" component={SettingsScreen} /> */}
        </Drawer.Navigator>
    );
}
