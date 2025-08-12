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

const InputWithIcon = ({
  title,
  showTitle = true,
  isRequired = false,
  txtStyle,
  styleView,
  styleInput,
  icon,
  verifyIcon = allImage.checkCircle,
  styleIcon,
  showVerify = false,
  ...props
}) => {
  return (
    <View>
      {showTitle && (
        <Text
          style={{
            fontFamily: allFont.medium,
            fontSize: 16,
            marginTop: hp(2),
            color: allColor.primaryTxt,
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

        <View style={styles.styleLine} />
        <TextInput
          style={[
            {width: showVerify ? wp(64) : wp(70)},
            styles.inputView1,
            styleInput,
          ]}
          {...props}
        />

        {showVerify && (
          <Image
            resizeMode="contain"
            source={verifyIcon}
            style={[globalStyle.imageSize(wp(4)), {marginLeft: wp(4)}]}
          />
        )}
      </View>
    </View>
  );
};

export default InputWithIcon;

const styles = StyleSheet.create({
  inputView: {
    ...globalStyle.txtInputStyle,
    marginTop: hp(1),
    ...globalStyle.itemInRow,
  },
  inputView1: {...globalTxt.regular(15)},
  styleImg1: {...globalStyle.imageSize(wp(6)), tintColor: allColor.primaryIcon},
  styleLine: {
    height: hp(4),
    borderColor: allColor.borderDarkColor,
    width: wp(0.5),
    backgroundColor: allColor.borderDarkColor,
    marginLeft: wp(3),
    marginRight: wp(2),
  },
});
