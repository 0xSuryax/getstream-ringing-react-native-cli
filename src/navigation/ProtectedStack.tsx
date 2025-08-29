import React from 'react';

import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {ScreenNames} from '../constants/ScreenNames';
import Main from '../screens/Main';
import Ringing from '../screens/Ringing';

const Stack = createNativeStackNavigator();

const ProtectedStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name={ScreenNames.MAIN} component={Main} />
      <Stack.Screen name={ScreenNames.RINGING} component={Ringing} />
    </Stack.Navigator>
  );
};

export default ProtectedStack;
