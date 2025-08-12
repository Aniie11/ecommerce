import React from 'react';
import {View, Text, TouchableOpacity, ActivityIndicator} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, globalStyle, globalTxt} from '../../constants';

const CustomButton = ({
  text,
  styleBtn,
  btnTxt,
  children,
  isLoading,
  onPress,
  disabled,
  opacity = 0.7,
  isRectangle = true,
  isSecondary = false,
}) => {
  const rectangleStyle = isRectangle
    ? {
        height: hp(7),
        borderRadius: wp(3),
        backgroundColor: isSecondary
          ? allColor.secondaryBtnColor
          : allColor.btnColor,
        ...globalStyle.itemInCenter,
        width: wp(92),
        alignSelf: 'center',
      }
    : {};

  return (
    <TouchableOpacity
      //hitSlop={{top: 15, left: 15, right: 15}}
      disabled={disabled}
      activeOpacity={opacity}
      onPress={onPress}
      style={{
        ...rectangleStyle,
        ...styleBtn,
      }}>
      {text ? (
        <View>
          {isLoading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text
              style={{
                fontFamily: allFont.medium,
                fontSize: 16,
                color: 'white',
                ...btnTxt,
              }}>
              {text}
            </Text>
          )}
        </View>
      ) : (
        children
      )}
    </TouchableOpacity>
  );
};

export default CustomButton;
