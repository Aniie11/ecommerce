
import {allImage, globalStyle, allColor, allFont, globalTxt} from '@constants';
import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const AddNewBtn = ({onPress, icon = allImage.add, styleView}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.btnView, {...styleView}]}>
      <Image resizeMode="contain" source={icon} style={styles.btnIcon} />

    </TouchableOpacity>
  );
};

export default AddNewBtn;

const styles = StyleSheet.create({
  btnView: {
    ...globalStyle.circlePanelAtWidth(wp(12)),
    backgroundColor: allColor.secondaryBtnColor,
    ...globalStyle.itemInCenter,
    position: 'absolute',
    bottom: hp(3),
    right: wp(5),
  
  },
  btnIcon: {tintColor: 'white', ...globalStyle.imageSize(wp(5.5))},
});
