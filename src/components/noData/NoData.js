import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle, globalTxt} from '@constants';
import CustomButton from '@components/button/CustomButton';

const NoData = ({
  icon = allImage.noData,
  txt1 = 'No Data Found',
  txt2 = 'Click on ‘+’ Button to add an enquiry',
  showBtn = false,
  btnTxt,
  onpressBtn,
  styleView,
  styleTxt1,
  styleTxt2,
  styleIcon,
}) => {
  return (
    <View style={[styles.container, {...styleView}]}>
      <Image
        resizeMode="contain"
        source={icon}
        style={[globalStyle.imageSize(wp(43)), {...styleIcon}]}
      />
      <Text style={[styles.txt1Style, {...styleTxt1}]}>{txt1}</Text>
      <Text style={[styles.txt2Style, {...styleTxt2}]}>{txt2}</Text>
      {showBtn && (
        <CustomButton
          onPress={onpressBtn}
          isRectangle
          text={btnTxt}
          styleBtn={styles.styleBtn}
          btnTxt={styles.btnTxt}
        />
      )}
    </View>
  );
};

export default NoData;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: wp(4),
  },
  txt1Style: {
    marginTop: hp(2),
    ...globalTxt.medium(25),
    textAlign: 'center',
    color: allColor.theme,
  },
  txt2Style: {
    marginTop: hp(1),
    ...globalTxt.regular(),
    color: allColor.neutral,
    textAlign: 'center',
  },
  styleBtn: {marginTop: hp(3), height: hp(5), width: wp(35)},
  btnTxt: {fontSize: wp(3)},
});
