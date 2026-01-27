import { createNativeStackNavigator } from '@react-navigation/native-stack';

import React from 'react'
import { NavigationContainer } from '@react-navigation/native'

// import { useDispatch, useSelector } from 'react-redux';

import { StyleSheet, View, Text, ActivityIndicator } from 'react-native';
import { navigationRef } from './navigations';
import HomeRoutes from './HomeRoutes';
import { getHeight, getWidth } from '../theme/responsiveFun';




const MainStack = () => {

  const Stack = createNativeStackNavigator();

  return (
    <>
      <NavigationContainer
        ref={navigationRef}
      >
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name='HomeRoutes' component={HomeRoutes} />
        </Stack.Navigator>
      </NavigationContainer>


    </>)


}

const styles = StyleSheet.create({
  loaderbackground: {
    justifyContent: 'center',
    alignItems: 'center',
    height: getHeight(110),
    width: getWidth(100),
    backgroundColor: 'rgba(52, 52, 52, 0.7)',
    position: 'absolute',
    alignSelf: 'center',
  },
});



export default MainStack

