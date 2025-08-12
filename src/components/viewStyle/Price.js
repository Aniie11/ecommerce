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

const Price = ({price = 750, stylePrice}) => {
  return (
    <View style={globalStyle.itemInRow}>
      <Image
        resizeMode="contain"
        source={allImage.dollar}
        style={{
          tintColor: allColor.dollar,
          ...globalStyle.imageSize(wp(3.8)),
          marginTop: hp(0.5),
        }}
      />
      <Text style={[globalTxt.heavyFont(wp(4.8)), {...stylePrice}]}>
        {price}
      </Text>
    </View>
  );
};

export default Price;

const styles = StyleSheet.create({});
