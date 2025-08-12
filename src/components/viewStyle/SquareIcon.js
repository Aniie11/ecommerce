import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, globalStyle, allImage} from '@constants';
const SquareIcon = ({icon, styleView, styleIcon, onPress}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={{
        ...globalStyle.squareView(wp(11), wp(2)),
        backgroundColor: allColor.inputBg,
        ...globalStyle.itemInCenter,
        ...styleView,
      }}>
      <Image
        resizeMode="contain"
        source={icon}
        style={{...globalStyle.imageSize(wp(5.5)), ...styleIcon}}
      />
    </TouchableOpacity>
  );
};

export default SquareIcon;

const styles = StyleSheet.create({});
