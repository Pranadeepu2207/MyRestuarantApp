import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from '../screens/HomeScreen'
import MenuItemsScreen from '../screens/MenuItemsScreen'
import Order from '../screens/OrderScreen'

const AppNavigations = () => {
    const stack = createNativeStackNavigator()

    return (
        <NavigationContainer>
            <stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#fa7807ff' }, headerTitleAlign: 'center', headerTitleStyle: { fontSize: 25, color: '#fff', fontWeight: 'condensed' } }}>
                <stack.Screen name="HomeScreen" component={HomeScreen} options={{ title: 'Home' }} />
                <stack.Screen name="MenuItemsScreen" component={MenuItemsScreen} options={{ title: 'Menu Items' }} />
                <stack.Screen name="OrderScreen" component={Order} options={{ title: 'Order Details' }} />
            </stack.Navigator>
        </NavigationContainer>
    )
}

export default AppNavigations