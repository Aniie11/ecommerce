import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Platform,
  TouchableOpacity,
  Linking,
  Dimensions,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {allColor, allImage, allFont, globalStyle} from '@constants';
import Dashboard from '@screens/home/dashboard/Dashboard';
import Inbox from '@screens/messageTab/inbox/Inbox';
import Favourite from '@screens/favouriteTab/favScreen/Favourite';
import MyAccount from '@screens/accountTab/myAccount/MyAccount';

const Tab = createBottomTabNavigator();

const TabRoutes = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarVisible: true,
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: allColor.theme,
        tabBarInactiveTintColor: allColor.primaryTxt,
        tabBarLabelStyle: {fontSize: 12, fontFamily: allFont.medium},
        tabBarStyle: {
          height: Platform.OS === 'android' ? hp(9) : hp(10.5),
          paddingBottom: hp(0.8),
        },
      }}>
      <Tab.Screen
        name="Home"
        component={Dashboard}
        options={{
          tabBarIcon: ({color, focused, size}) => (
            <Image
              resizeMode="contain"
              style={styles.styleImg}
              source={focused ? allImage.home1 : allImage.home}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Message"
        component={Inbox}
        options={{
          tabBarIcon: ({color, focused, size}) => (
            <Image
              resizeMode="contain"
              style={styles.styleImg}
              source={focused ? allImage.chat1 : allImage.chat}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Favourite"
        component={Favourite}
        options={{
          tabBarIcon: ({color, focused, size}) => (
            <Image
              resizeMode="contain"
              style={[
                focused
                  ? globalStyle.imageSize(wp(7))
                  : globalStyle.imageSize(wp(9)),
                {marginTop: hp(1)},
              ]}
              source={focused ? allImage.heart1 : allImage.heart}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Account"
        component={MyAccount}
        options={{
          tabBarIcon: ({color, focused, size}) => (
            <Image
              resizeMode="contain"
              style={styles.styleImg}
              source={focused ? allImage.person1 : allImage.person}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default TabRoutes;

const styles = StyleSheet.create({
  styleImg: {
    ...globalStyle.imageSize(wp(7)),
    marginTop: hp(1),
  },
});
