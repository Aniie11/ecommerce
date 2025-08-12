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

const Help = ({navigation}) => {
  return (
    <View style={globalStyle.secondarybg}>
      <HeaderWithColor
        onpressBack={() => navigation.goBack(null)}
        showIcons={false}
        title={'Help'}
      />
      <TouchableOpacity
        onPress={() => navigation.navigate('')}
        style={styles.container}>
        <Text style={globalTxt.regular()}>FAQ</Text>
        <Image
          resizeMode="contain"
          style={styles.styleImg}
          source={allImage.next}
        />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => navigation.navigate('')}
        style={styles.container}>
        <Text style={globalTxt.regular()}>Support</Text>
        <Image
          resizeMode="contain"
          style={styles.styleImg}
          source={allImage.next}
        />
      </TouchableOpacity>
    </View>
  );
};

export default Help;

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
