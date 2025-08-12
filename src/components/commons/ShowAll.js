import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle, globalTxt} from '@constants';

const ShowAll = ({title, onPress}) => {
  return (
    <View style={styles.styleT}>
      <Text style={globalTxt.titleTxt}>{title}</Text>
      <TouchableOpacity onPress={onPress}>
        <Text style={globalTxt.touchableTxt}>View all</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ShowAll;

const styles = StyleSheet.create({
  styleT: {
    ...globalStyle.spaceRowItem,
    paddingHorizontal: wp(4),
    marginTop: hp(2.5),
  },
});
