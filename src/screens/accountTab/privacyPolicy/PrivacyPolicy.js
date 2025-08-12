import HeaderTop from '@components/header/HeaderTop';
import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, globalStyle, allImage, globalTxt} from '@constants';
import HeaderWithColor from '@components/header/HeaderWithColor';

const PrivacyPolicy = ({navigation}) => {
  return (
    <View style={globalStyle.globalBg}>
      <HeaderWithColor
        onpressBack={() => navigation.goBack(null)}
        showIcons={false}
        title={'Privacy Policies'}
      />

      <View style={styles.container}>
        <Text style={styles.styleTxt}>Privacy{'\n'}Policy</Text>
        <Text style={styles.styleTxt1}>
          This is the browser preview of privacy{'\n'}policy
        </Text>
      </View>
    </View>
  );
};

export default PrivacyPolicy;

const styles = StyleSheet.create({
  container: {flex: 1, marginHorizontal: wp(4), ...globalStyle.itemInCenter},
  styleTxt: {
    textAlign: 'center',
    ...globalTxt.medium(36),
    color: allColor.theme,
  },
  styleTxt1: {
    marginTop: hp(2),
    ...globalTxt.regular(),
    textAlign: 'center',
  },
});
