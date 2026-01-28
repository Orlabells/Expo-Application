import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import 'react-native-gesture-handler';
import SplashScreen from './Screens/SplashScreen';
import Home from './Screens/Home';
import Login from './Screens/Login';
import Trivia from './Screens/Trivia';
import FourPics from './Screens/FourPicsOneWord';
import Answers from './Screens/AnswerScreen';
import FinScreen from './Screens/FinScreen'; 

const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="SplashScreen" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="SplashScreen" component={SplashScreen} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Trivia" component={Trivia} />
        <Stack.Screen name="FourPics" component={FourPics} /> 
        <Stack.Screen name="AnswerScreen" component={Answers} />
        <Stack.Screen name="FinScreen" component={FinScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;