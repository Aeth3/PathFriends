// navigation/RootNavigator.js
import 'react-native-gesture-handler';
import { NavigationContainer } from "@react-navigation/native";


import LoadingOverlay from '../components/layout/LoadingOverlay';

import { useGlobal } from '../context/context';
import { useEffect } from 'react';
import AppNavigator from './AppNavigator';
import AuthNavigator from './AuthNavigator';

export default function RootNavigator() {
    const { auth, loading } = useGlobal();
    useEffect(() => {
        console.log("auth", auth);

    }, [auth])
    return (
        <NavigationContainer>
            {loading ? null : auth ? <AppNavigator /> : <AuthNavigator />}
            <LoadingOverlay visible={loading} />
        </NavigationContainer>
    );
}
