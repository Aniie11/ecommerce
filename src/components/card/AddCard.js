import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import React, {useState, useRef} from 'react';
import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const AddCard = ({
  icon = allImage.add,
  txt = 'Add New Card',
  onPress,
  styleMain,
  styleIcon,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.container, {...styleMain}]}>
      <View style={globalStyle.itemInRow}>
        <Image
          resizeMode="contain"
          source={icon}
          style={[styles.addIcon, {...styleIcon}]}
        />
        <Text style={styles.addTxt}>{txt}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default AddCard;

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderWidth: 1,
    paddingVertical: hp(3),
    borderColor: allColor.theme,
    marginVertical: hp(2),
    borderStyle: 'dashed',
    ...globalStyle.itemInCenter,
  },
  addIcon: {tintColor: allColor.theme, ...globalStyle.imageSize(wp(5))},
  addTxt: {
    color: allColor.theme,
    ...globalTxt.medium(16),
    marginLeft: wp(4),
  },
});
