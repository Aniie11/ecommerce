import HeaderWithColor from '@components/header/HeaderWithColor';
import React, {useState} from 'react';
import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import HeaderTop from '../../../components/header/HeaderTop';
import {
  allImage,
  globalStyle,
  allColor,
  allFont,
  globalTxt,
} from '../../../constants';

const Policies = ({navigation}) => {
  return (
    <View style={globalStyle.secondarybg}>
      <HeaderWithColor
        onpressBack={() => navigation.goBack(null)}
        showIcons={false}
        title={'Policies'}
      />
      <TouchableOpacity
        onPress={() => navigation.navigate('TermsConditions')}
        style={styles.container}>
        <Text style={globalTxt.regular()}>Terms & Conditions</Text>
        <Image
          resizeMode="contain"
          style={styles.styleImg}
          source={allImage.next}
        />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => navigation.navigate('PrivacyPolicy')}
        style={styles.container}>
        <Text style={globalTxt.regular()}>Privacy Policy</Text>
        <Image
          resizeMode="contain"
          style={styles.styleImg}
          source={allImage.next}
        />
      </TouchableOpacity>
    </View>
  );
};

export default Policies;

const styles = StyleSheet.create({
  container: {
    height: hp(7),
    ...globalStyle.spaceRowItem,
    borderBottomWidth: 1,
    ...globalStyle.spaceRowItem,
    borderColor: allColor.borderColor,
    paddingHorizontal: wp(4),
    backgroundColor: 'white',
  },

  styleImg: {...globalStyle.imageSize(), tintColor: allColor.neutral},
});
