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
import {allColor, allFont, allImage, globalStyle} from '@constants';

const HeaderTop = ({
  leftImg = allImage.back,
  onpressBack,
  title,
  rightImg = allImage.search,
  onpressRight,
  showRightImg = false,
  style,
  showRightTxt = false,
  rightTxt = 'Cancel',
  onpressRightTxt,
  showInput = false,
  isBgColor = false,
  ...props
}) => {
  return (
    <View
      style={{
        ...styles.container,
        ...style,
      }}>
      <View style={globalStyle.itemInRow}>
        <TouchableOpacity onPress={onpressBack}>
          <Image style={globalStyle.imageSize(wp(6))} source={leftImg} />
        </TouchableOpacity>
      </View>

      {showInput ? (
        <View>
          <TextInput
            placeholder="Plumber"
            style={styles.styleInput}
            {...props}
          />
        </View>
      ) : (
        <Text style={styles.styleTxt}>{title}</Text>
      )}
      <View>
        {showRightTxt ? (
          <TouchableOpacity onPress={onpressRightTxt}>
            <Text style={styles.rightTxtStyle}>{rightTxt}</Text>
          </TouchableOpacity>
        ) : (
          <View>
            {showRightImg && (
              <TouchableOpacity onPress={onpressRight}>
                <Image
                  style={[globalStyle.imageSize(), {tintColor: 'black'}]}
                  source={rightImg}
                />
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    </View>
  );
};

export default HeaderTop;

const styles = StyleSheet.create({
  container: {
    height: hp(9),
    width: wp(100),
    // borderBottomWidth: 1,
    paddingHorizontal: wp(4),
    borderColor: allColor.borderColor,
    ...globalStyle.spaceRowItem,
    backgroundColor: 'white',
  },
  styleTxt: {
    fontFamily: allFont.medium,
    fontSize: 22,
    color: allColor.neutralDarkTxt,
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
});
