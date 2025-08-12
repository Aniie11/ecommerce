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

const CircleWithIcon = ({icon, styleView, styleIcon, onPress}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={{
        ...globalStyle.circlePanelAtWidth(wp(11)),
        backgroundColor: 'white',
        ...globalStyle.itemInCenter,
        borderColor: allColor.borderColor,
        borderWidth: 0.5,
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

export default CircleWithIcon;

const styles = StyleSheet.create({});
