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
import {allColor, allFont, globalStyle, allImage, globalTxt} from '@constants';

const ProfileInput = ({
  title,
  showTitle = true,
  isRequired = false,
  txtStyle,
  styleView,
  styleInput,
  icon,
  styleIcon,
  isEditable = true,
  ...props
}) => {
  return (
    <View>
      {showTitle && (
        <Text
          style={{
            fontFamily: allFont.regular,
            fontSize: 14,
            marginTop: hp(2),
            ...txtStyle,
          }}>
          {title}
          {isRequired && <Text style={{color: 'red'}}>*</Text>}
        </Text>
      )}

      <View style={[styles.inputView, styleView]}>
        <Image
          resizeMode="contain"
          source={icon}
          style={[styles.styleImg1, styleIcon]}
        />
        <TextInput
          placeholderTextColor={allColor.neutralTxt}
          editable={isEditable}
          style={[styles.inputView1, styleInput]}
          {...props}
        />
      </View>
    </View>
  );
};

export default ProfileInput;

const styles = StyleSheet.create({
  inputView: {
    height: hp(7),
    width: wp(92),
    borderRadius: wp(2),
    ...globalStyle.itemInRow,
    ...globalStyle.bottomBorder,
  },
  inputView1: {
    width: wp(75),
    marginLeft: wp(4),
    ...globalTxt.regular(),
    color: allColor.neutralTxt,
  },
  styleImg1: {...globalStyle.imageSize(), tintColor: allColor.secondaryIcon},
});
