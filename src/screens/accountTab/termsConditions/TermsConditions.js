import HeaderTop from '@components/header/HeaderTop';
import HeaderWithColor from '@components/header/HeaderWithColor';
import {allColor, allFont, globalStyle, allImage, globalTxt} from '@constants';
import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const TermsConditions = ({navigation}) => {
  return (
    <View style={globalStyle.globalBg}>
      <HeaderWithColor
        onpressBack={() => navigation.goBack(null)}
        showIcons={false}
        title={'Terms & Conditions'}
      />
      <View style={styles.container}>
        <Text style={styles.styleTxt}>
          Terms{'\n'}&{'\n'}Conditions
        </Text>
        <Text style={styles.styleTxt1}>
          This is the browser preview of terms &{'\n'}conditions
        </Text>
      </View>
    </View>
  );
};

export default TermsConditions;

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
