import React from 'react';
import {View, Text, Image, TouchableOpacity, StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  allColor,
  allFont,
  allImage,
  globalStyle,
  globalTxt,
} from '../../constants';

const NotificationCard = ({
  notificationTitle = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  description = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed in nibh mi scelerisque platea fusce mattis cras.',
  time = '03:05 PM',
  onPress,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.5}
      onPress={onPress}
      style={styles.container}>
      <View
        style={{
          flexDirection: 'row',
          ...globalStyle.bottomBorder,
          paddingBottom: hp(1.5),
        }}>
        <View>
          <View style={styles.container1} />
          <View style={styles.container2}>
            <Image
              resizeMode="contain"
              source={allImage.bell1}
              style={styles.styleImg}
            />
          </View>
        </View>
        <View style={{marginLeft: wp(4), flex: 1}}>
          <Text style={styles.msgTxt}>{notificationTitle}</Text>
          <Text style={styles.timeTxt}>{time}</Text>
        </View>
      </View>

      <View style={{flexDirection: 'row', marginTop: hp(1.5)}}>
        <Image
          resizeMode="contain"
          source={allImage.img}
          style={globalStyle.square(wp(20), wp(2))}
        />
        <View style={{marginLeft: wp(4), flex: 1}}>
          <Text style={globalTxt.regular(13)}>{description}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default NotificationCard;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: wp(4),
    paddingVertical: hp(2),
    backgroundColor: 'white',
    paddingHorizontal: wp(4),
    marginTop: hp(2),
    borderRadius: wp(3),
  },
  container1: {
    backgroundColor: allColor.redishColor,
    ...globalStyle.circlePanelAtWidth(wp(2.8)),
    position: 'absolute',
    alignSelf: 'flex-end',
    right: wp(0),
    zIndex: 1,
  },
  container2: {
    ...globalStyle.circlePanelAtWidth(wp(10)),
    backgroundColor: allColor.btnColor,
    ...globalStyle.itemInCenter,
  },
  msgTxt: {
    fontFamily: allFont.regular,
    fontSize: 14,
    color: allColor.primaryTxt,
  },
  styleImg: {...globalStyle.imageSize(wp(6)), tintColor: 'white'},
  timeTxt: {
    fontFamily: allFont.regular,
    fontSize: 12,
    color: allColor.dateColor,
  },
});
