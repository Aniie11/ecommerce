placeholder = '11 / 08 / 1993';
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

const ProfileViewWithIcon = ({
  title,
  showTitle = true,
  isRequired = false,
  txt,
  titleTxt,
  styleView,
  styleTxt,
  icon1 = allImage.calendar,
  icon2 = allImage.down,
  onPress,
  styleIcon1,
  styleIcon2,
}) => {
  return (
    <View>
      {showTitle && (
        <Text
          style={{
            fontFamily: allFont.regular,
            fontSize: 14,
            marginTop: hp(2),
            color: allColor.primaryTxt,
            ...titleTxt,
          }}>
          {title}
          {isRequired && <Text style={{color: 'red'}}>*</Text>}
        </Text>
      )}

      <TouchableOpacity
        onPress={onPress}
        style={[styles.inputView, {...styleView}]}>
        <Image
          resizeMode="contain"
          source={icon1}
          style={[styles.styleImg1, {...styleIcon1}]}
        />
        <View style={{flex: 0.9}}>
          <Text
            style={{
              ...globalTxt.regular(),
              color: allColor.primaryTxt,
              ...styleTxt,
            }}>
            {txt}
          </Text>
        </View>

        <Image
          resizeMode="contain"
          source={icon2}
          style={[styles.styleImg1, {marginLeft: wp(4), ...styleIcon2}]}
        />
      </TouchableOpacity>
    </View>
  );
};

export default ProfileViewWithIcon;

const styles = StyleSheet.create({
  inputView: {
    height: hp(7),
    width: wp(92),
    borderBottomWidth: 1,
    borderRadius: wp(2),
    borderColor: allColor.borderColor,
    ...globalStyle.spaceRowItem,
  },

  styleImg1: {...globalStyle.imageSize()},
});
