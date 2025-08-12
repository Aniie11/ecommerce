import NotificationCard from '@components/card/NotificationCard';
import HeaderWithColor from '@components/header/HeaderWithColor';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import React, {useState, useRef} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const Notification = ({navigation}) => {
  return (
    <View style={globalStyle.secondarybg}>
      <HeaderWithColor
        onpressBack={() => navigation.goBack(null)}
        showIcons={false}
        title={'Notifications'}
      />

      <View style={globalStyle.flex1}>
        <FlatList
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: hp(2)}}
          data={[1, 2, 3]}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item, index}) => (
            <View>
              <NotificationCard />
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default Notification;

const styles = StyleSheet.create({});
