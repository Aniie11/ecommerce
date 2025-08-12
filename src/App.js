import React, {useEffect} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import FlashMessage from 'react-native-flash-message';
import {NavigationContainer} from '@react-navigation/native';
import Routes from './routes/index';
import {MenuProvider} from 'react-native-popup-menu';
import {enableScreens} from 'react-native-screens';
//import RNBootSplash from 'react-native-bootsplash';

enableScreens();

const App = () => {
  {
    /*let init = async () => {
    // …do multiple async tasks
  };

  useEffect(() => {
    init().finally(() => {
      // without fadeout: RNBootSplash.hide()
      RNBootSplash.hide({duration: 250});
    });
  }, []);
  */
  }

  return (
    <MenuProvider>
      <View style={{flex: 1}}>
        <NavigationContainer>
          <Routes />
          <FlashMessage position="top" />
        </NavigationContainer>
      </View>
    </MenuProvider>
  );
};

export default App;

const styles = StyleSheet.create({});
