// App.tsx
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";

import SignUpScreen from "./screens/SignUpScreen";
import { COLORS } from "./theme/theme";

export type RootStackParamList = {
  SignUp: undefined;
  Profile: undefined; // додаєш інші екрани сюди
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      {/* Expo StatusBar */}
      <StatusBar style="light" />

      <Stack.Navigator
        initialRouteName="SignUp"
        screenOptions={{
          headerStyle: { backgroundColor: COLORS.background },
          headerTintColor: COLORS.textPrimary,
        }}
      >
        <Stack.Screen
          name="SignUp"
          component={SignUpScreen}
          options={{ title: "Реєстрація дитини" }}
        />
        {/* Тут можна додати Profile та інші екрани */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

