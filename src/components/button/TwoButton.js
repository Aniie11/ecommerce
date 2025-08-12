import {allImage, globalStyle, allColor, allFont, globalTxt} from '@constants';
import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CustomButton from './CustomButton';

const TwoButton = ({
  txt1 = 'Discard',
  txt2 = 'Continue',
  BtnStyle1,
  BtnStyle2,
  txtStyle1,
  txtStyle2,
  onPress1,
  onPress2,
  styleMain,
}) => {
  return (
    <View
      style={{
        ...globalStyle.spaceRowItem,
        paddingHorizontal: wp(4),
        ...styleMain,
      }}>
      <TouchableOpacity
        onPress={onPress1}
        style={[
          styles.styleBtn,
          {
            backgroundColor: allColor.SecondaryBg,
            borderWidth: 1,
            borderColor: allColor.btnColor,
          },
          BtnStyle1,
        ]}>
        <Text style={[styles.btnTxt, txtStyle1]}>{txt1}</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={onPress2}
        style={[
          styles.styleBtn,
          {backgroundColor: allColor.btnColor},
          BtnStyle2,
        ]}>
        <Text style={[styles.btnTxt, {color: 'white'}, txtStyle2]}>{txt2}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default TwoButton;

const styles = StyleSheet.create({
  styleBtn: {
    width: wp(44),
    height: hp(7),
    ...globalStyle.itemInCenter,
    borderRadius: wp(2),
  },
  btnTxt: {...globalTxt.medium(14), color: allColor.themeTxt},
});
