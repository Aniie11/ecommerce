import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle, globalTxt} from '@constants';

const TabHeader = ({
  leftImg = allImage.back,
  onpressBack,
  title,
  rightImg = allImage.bell1,
  onpressRightImg,
  showRightImg = true,
  sideImg = allImage.cart,
  onpressSideImg,
  isFlag = true,
  style,
}) => {
  return (
    <View
      style={{
        ...styles.container,
        ...style,
      }}>
      <Text style={styles.styleTxt}>{title}</Text>

      <View style={globalStyle.itemInRow}>
        <TouchableOpacity onPress={onpressSideImg}>
          <Image
            style={[globalStyle.imageSize(wp(6)), {tintColor: 'white'}]}
            source={sideImg}
          />

          <View style={styles.styleBell1}>
            <Text style={styles.bellTxt}>2</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={onpressRightImg}>
          <View style={[styles.styleBell1, {left: wp(8)}]}>
            <Text style={styles.bellTxt}>2</Text>
          </View>
          <Image
            style={[
              globalStyle.imageSize(wp(6)),
              {tintColor: 'white', marginLeft: wp(5)},
            ]}
            source={rightImg}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default TabHeader;

const styles = StyleSheet.create({
  container: {
    height: hp(9),
    width: wp(100),
    paddingHorizontal: wp(4),
    ...globalStyle.spaceRowItem,
    backgroundColor: allColor.theme,
  },
  styleTxt: {
    fontFamily: allFont.medium,
    fontSize: 18,
    color: 'white',
  },
  rightTxtStyle: {
    color: allColor.touchableTxt,
    fontFamily: allFont.regular,
    fontSize: wp(3.4),
  },
  styleInput: {
    height: hp(5.5),
    width: wp(70),
    borderWidth: 1,
    borderColor: allColor.theme,
    borderRadius: wp(6),
    paddingHorizontal: wp(4),
  },
  styleBell1: {
    position: 'absolute',
    backgroundColor: 'white',
    ...globalStyle.itemInCenter,
    ...globalStyle.circlePanelAtWidth(wp(4)),
    left: wp(3),
    top: hp(-0.8),
  },
  bellTxt: {
    ...globalTxt.semiBold(10),
    color: allColor.themeTxt,
  },
});
