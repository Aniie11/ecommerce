import {StyleSheet, Text, View, ScrollView} from 'react-native';
import React, {useState, useEffect} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import SettingsComponent from './SettingsComponent';
import HeaderWithColor from '@components/header/HeaderWithColor';

const MessageSettings = ({navigation}) => {
  const [general, setGeneral] = useState(false);
  return (
    <View style={globalStyle.secondarybg}>
      <HeaderWithColor
        onpressBack={() => navigation.goBack(null)}
        showIcons={false}
        title={'Message Settings'}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(3)}}>
        <View>
          <Text style={styles.styleTxt}>Push Notifications</Text>
          <SettingsComponent
            onSelect={item => {
              setGeneral(item);
            }}
            title="System Notifications"
            txt="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
          />
          <SettingsComponent
            onSelect={item => {}}
            title="Promo Messages"
            txt="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
          />
          <SettingsComponent
            onSelect={item => {}}
            title="Order & Logistics"
            txt="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
          />
          <SettingsComponent
            onSelect={item => {}}
            title="Chats"
            txt="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
          />
          <SettingsComponent
            onSelect={item => {}}
            title="Messages"
            txt="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default MessageSettings;

const styles = StyleSheet.create({
  styleH: {borderBottomWidth: 1},
  styleTxt: {
    ...globalTxt.medium(16),
    marginVertical: hp(2),
    marginLeft: wp(4),
  },
});
