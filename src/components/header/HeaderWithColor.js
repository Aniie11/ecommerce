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

const HeaderWithColor = ({
  leftImg = allImage.back,
  onpressBack,
  title,
  rightImg = allImage.bell1,
  onclickRightImg,
  showRightImg = true,
  sideImg = allImage.cart,
  onpressSideImg,
  showSideImg = true,
  style,
  showRightTxt = false,
  rightTxt = 'Cancel',
  onpressRightTxt,
  showInput = false,
  showIcons = true,
  showBellFlag = true,
  showCartFlag = true,
  showLeftImg = true,
  onclickSearch,
  ...props
}) => {
  return (
    <View
      style={{
        ...styles.container,
        ...style,
      }}>
      <View>
        {showLeftImg ? (
          <TouchableOpacity onPress={onpressBack}>
            <Image
              style={[globalStyle.imageSize(wp(6)), {tintColor: 'white'}]}
              source={leftImg}
            />
          </TouchableOpacity>
        ) : (
          <View />
        )}
      </View>

      <View>
        {showInput ? (
          <TouchableOpacity
            onPress={onclickSearch}
            style={{
              backgroundColor: 'white',
              ...globalStyle.itemInRow,
              paddingHorizontal: wp(3),
              height: hp(5),
              width: wp(60),
              borderRadius: wp(2),
            }}>
            <Image
              resizeMode="contain"
              source={allImage.search}
              style={globalStyle.imageSize(wp(5))}
            />
            <TextInput
              editable={false}
              placeholder="Search"
              style={styles.styleInput}
              {...props}
            />
          </TouchableOpacity>
        ) : (
          <View style={{marginRight: showIcons ? wp(0) : wp(7)}}>
            <Text style={styles.styleTxt}>{title}</Text>
          </View>
        )}
      </View>
      <View>
        {showIcons ? (
          <View style={globalStyle.itemInRow}>
            {showSideImg && (
              <TouchableOpacity onPress={onpressSideImg}>
                <Image
                  style={[globalStyle.imageSize(wp(6)), {tintColor: 'white'}]}
                  source={sideImg}
                />
                {showCartFlag && (
                  <View style={styles.styleBell1}>
                    <Text style={styles.bellTxt}>2</Text>
                  </View>
                )}
              </TouchableOpacity>
            )}
            <View>
              {showRightTxt ? (
                <TouchableOpacity onPress={onpressRightTxt}>
                  <Text style={styles.rightTxtStyle}>{rightTxt}</Text>
                </TouchableOpacity>
              ) : (
                <View>
                  {showRightImg && (
                    <TouchableOpacity onPress={onclickRightImg}>
                      <Image
                        style={[
                          globalStyle.imageSize(wp(6)),
                          {tintColor: 'white', marginLeft: wp(4)},
                        ]}
                        source={rightImg}
                      />
                      {showBellFlag && (
                        <View style={[styles.styleBell1, {left: wp(8)}]}>
                          <Text style={styles.bellTxt}>2</Text>
                        </View>
                      )}
                    </TouchableOpacity>
                  )}
                </View>
              )}
            </View>
          </View>
        ) : (
          <View />
        )}
      </View>
    </View>
  );
};

export default HeaderWithColor;

const styles = StyleSheet.create({
  container: {
    height: hp(9),
    width: wp(100),
    borderBottomWidth: 1,
    paddingHorizontal: wp(4),
    borderColor: allColor.borderColor,
    ...globalStyle.spaceRowItem,
    backgroundColor: allColor.theme,
  },
  styleTxt: {
    fontFamily: allFont.medium,
    fontSize: 18,
    color: 'white',
    textAlign: 'center',
  },
  rightTxtStyle: {
    color: 'white',
    fontFamily: allFont.regular,
    fontSize: wp(3.4),
  },
  styleInput: {
    height: hp(5),
    width: wp(45),
    marginLeft: wp(3),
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
