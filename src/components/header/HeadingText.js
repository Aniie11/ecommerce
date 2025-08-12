import {StyleSheet, Text, View, TouchableOpacity, Image} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, globalTxt, allImage, globalStyle} from '@constants';

const HeadingText = ({
  txt1,
  txt2,
  txt3,
  styleTxt1,
  styleTxt2,
  styleTxt3,
  showTxt3 = true,
  isMark = true,
  onpressBack,
  showImg = true,
  leftImg = allImage.back,
}) => {
  return (
    <View>
      {showImg && (
        <TouchableOpacity style={{width: wp(7)}} onPress={onpressBack}>
          <Image source={leftImg} style={globalStyle.imageSize(wp(6))} />
        </TouchableOpacity>
      )}
      <Text
        style={{
          ...globalTxt.bold(32),
          marginTop: hp(1),
          color: allColor.theme,
          ...styleTxt1,
        }}>
        {txt1}
        <Text style={{color: allColor.secondary, ...styleTxt2}}>
          {' '}
          {''}
          {txt2}
          {isMark && <Text>!</Text>}
        </Text>
      </Text>
      {showTxt3 && (
        <Text
          style={{
            ...globalTxt.regular(),
            marginTop: hp(0.5),
            ...styleTxt3,
          }}>
          {txt3}
        </Text>
      )}
    </View>
  );
};

export default HeadingText;

const styles = StyleSheet.create({});
