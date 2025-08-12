import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import React, {useState, useRef} from 'react';
import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const PayMethodCard = ({
  title = 'eSewa Mobile Wallet',
  subTxt = 'eSewa Mobile Wallet',
  stylePayIcon,
  icon = allImage.esewa,
  onPress,
  showSubTxt = false,
}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.payView}>
      <View style={[globalStyle.itemInRow, {flex: 1}]}>
        <Image
          resizeMode="contain"
          style={[globalStyle.imageSize(wp(6)), {...stylePayIcon}]}
          source={icon}
        />
        <View>
          <Text style={styles.payTxt}>{title}</Text>
          {showSubTxt && <Text style={styles.payTxt1}>{subTxt}</Text>}
        </View>
      </View>
      <Image
        resizeMode="contain"
        style={styles.payImg}
        source={allImage.next}
      />
    </TouchableOpacity>
  );
};

export default PayMethodCard;

const styles = StyleSheet.create({
  payView: {
    ...globalStyle.spaceRowItem,
    borderBottomWidth: 1,
    ...globalStyle.spaceRowItem,
    borderColor: allColor.borderColor,
    paddingHorizontal: wp(4),
    backgroundColor: 'white',
    paddingVertical: hp(2),
  },
  payTxt: {...globalTxt.medium(16), marginLeft: wp(3)},
  payImg: {...globalStyle.imageSize(), tintColor: allColor.primaryIcon},
  payTxt1: {
    color: allColor.dateColor,
    ...globalTxt.regular(12),
    marginLeft: wp(3),
  },
});
