import React, {useState, useRef} from 'react';
import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';

const InboxCard = ({
  profileImg = allImage.personImg,
  name = 'abc company',
  date = '08/25/2021',
  unreadTxt = 2,

  onPress,
}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View style={styles.container1}>
        <View>
          <Image source={profileImg} style={styles.styleImg} />
          <View
            style={{
              ...globalStyle.circlePanelAtWidth(wp(3.5)),
              backgroundColor: 'white',
              marginTop: hp(-2),
              ...globalStyle.itemInCenter,
              marginLeft: wp(10),
            }}>
            <View
              style={{
                ...globalStyle.circlePanelAtWidth(wp(3)),
                backgroundColor: '#419E6A',
              }}
            />
          </View>
        </View>
        <View style={styles.container3}>
          <Text style={styles.styleTxt}>{name}</Text>
          <Text style={styles.styleTxt1}>{date}</Text>
        </View>
      </View>

      <View style={globalStyle.itemInRow}>
        <View
          style={{
            height: hp(3),
            width: wp(10),
            backgroundColor: allColor.theme,
            borderRadius: wp(6),
            ...globalStyle.itemInCenter,
          }}>
          <Text style={{color: 'white', ...globalTxt.regular(14)}}>
            {unreadTxt}
          </Text>
        </View>
        <Image
          resizeMode="contain"
          source={allImage.next}
          style={[globalStyle.imageSize(), {marginLeft: wp(3)}]}
        />
      </View>
    </TouchableOpacity>
  );
};

export default InboxCard;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
    flexDirection: 'row',
    justifyContent: 'space-between',
    ...globalStyle.bottomBorder,
  },
  container1: {...globalStyle.itemInRow, flex: 0.9},
  styleImg: {
    ...globalStyle.circlePanelAtWidth(wp(13)),
    marginRight: wp(5),
  },
  styleImg1: {
    ...globalStyle.imageSize(wp(4.5)),
    position: 'absolute',
    top: hp(5),
    left: wp(9),
  },
  styleTxt: {
    color: allColor.primaryTxt,
    fontFamily: allFont.medium,
    fontSize: 18,
  },
  styleTxt1: {
    ...globalTxt.regular(14),
    marginTop: hp(0.3),
    color: allColor.neutralTxt,
  },
  container2: {
    height: wp(5.4),
    width: wp(10),
    borderRadius: wp(6),
    backgroundColor: allColor.red,
    ...globalStyle.itemInCenter,
  },
  styleTxt2: {
    color: 'white',
    fontSize: wp(3),
    fontFamily: allFont.medium,
  },
  styleTxt3: {
    ...globalTxt.regular(12),
    color: allColor.neutralTxt,
    marginTop: hp(1),
  },
  container3: {width: wp(60)},
});
