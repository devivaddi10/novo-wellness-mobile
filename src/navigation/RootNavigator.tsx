import React from "react"
import { NavigationContainer, DefaultTheme, type Theme } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import SplashScreen  from "../screens/SplashScreen"
import  LoginScreen  from "../screens/auth/LoginScreen"
//import MainScreen from "../screens/MainScreen"
import MainDrawer from "./MainDrawer"
import PastReflectionsScreen from "../screens/wellness/PastReflectionsScreen"
import CreateGoalScreen from "../screens/wellness/CreateGoalScreen"
import { palette } from "../theme/colors"

const Stack = createNativeStackNavigator()

const navTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: palette.bg,
    text: palette.text,
    card: palette.bg,
    border: "rgba(255, 255, 255, 0.08)",
    primary: palette.primaryStart,
  },
}
const RootNavigator = () => {
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          gestureEnabled: true,
        }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Main" component={MainDrawer} />
        <Stack.Screen name="PastReflections" component={PastReflectionsScreen} />
        <Stack.Screen name="CreateGoal" component={CreateGoalScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}
export default RootNavigator;
