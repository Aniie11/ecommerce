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

const ViewWithIcon = ({
  title,
  showTitle = true,
  isRequired = false,
  txt,
  titleTxt,
  styleView,
  styleTxt,
  icon,
  onPress,
  styleIcon,
  isLeft = false,
}) => {
  return (
    <View>
      {showTitle && (
        <Text
          style={{
            fontFamily: allFont.regular,
            fontSize: 16,
            marginTop: hp(2),
            color: allColor.primaryTxt,
            ...titleTxt,
          }}>
          {title}
          {isRequired && <Text style={{color: 'red'}}>*</Text>}
        </Text>
      )}

      {isLeft ? (
        <TouchableOpacity
          onPress={onPress}
          style={[styles.inputView, {...styleView}]}>
          <Image
            resizeMode="contain"
            source={icon}
            style={[styles.styleImg1, {...styleIcon}]}
          />
          <Text
            style={{
              ...globalTxt.regular(),
              color: allColor.neutral,
              ...styleTxt,
            }}>
            {txt}
          </Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          onPress={onPress}
          style={[styles.inputView, {...styleView}]}>
          <Text
            style={{
              ...globalTxt.regular(),
              color: allColor.neutral,
              ...styleTxt,
            }}>
            {txt}
          </Text>
          <Image
            resizeMode="contain"
            source={icon}
            style={[styles.styleImg1, {...styleIcon}]}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default ViewWithIcon;

const styles = StyleSheet.create({
  inputView: {
    ...globalStyle.txtInputStyle,
    marginTop: hp(1),
    ...globalStyle.spaceRowItem,
  },

  styleImg1: {...globalStyle.imageSize()},
});
