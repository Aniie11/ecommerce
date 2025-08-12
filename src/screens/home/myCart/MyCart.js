import CustomButton from '@components/button/CustomButton';
import MyCartCard from '@components/card/MyCartCard';
import HeaderWithColor from '@components/header/HeaderWithColor';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  Keyboard,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CustomTxtInput from '@components/input/CustomTxtInput';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

const MyCart = ({navigation}) => {
  const [applyCode, setApplyCode] = useState(false);
  const [btnVisible, setBtnVisible] = useState(true);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setBtnVisible(false); // or some other action
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setBtnVisible(true); // or some other action
      },
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  return (
    <View style={globalStyle.globalBg}>
      <HeaderWithColor
        onpressBack={() => navigation.goBack(null)}
        title={'My Cart'}
        showSideImg={false}
        rightImg={allImage.menuDot}
        showBellFlag={false}
      />
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(6)}}>
        <View style={styles.container}>
          <Text style={styles.styleTxt}>Your Order</Text>
          <Text style={styles.styleTxt}>Delete</Text>
        </View>

        <View style={styles.container1}>
          <MyCartCard showQuantity={true} />
          <MyCartCard showQuantity={true} />

          <View>
            <Text style={[globalTxt.medium(), {marginTop: hp(2)}]}>
              Coupon Code
            </Text>
            {applyCode ? (
              <TouchableOpacity
                onPress={() => setApplyCode(false)}
                style={styles.applyView}>
                <Text style={styles.applyTxt}>SAVE10</Text>
                <Image
                  resizeMode="contain"
                  source={allImage.cross}
                  style={styles.crossIcon}
                />
              </TouchableOpacity>
            ) : (
              <View style={globalStyle.spaceMarginT}>
                <CustomTxtInput
                  showTitle={false}
                  styleView={{marginTop: 0}}
                  styleInput={styles.input}
                  placeholder="Enter Coupon Code"
                />

                <CustomButton
                  onPress={() => setApplyCode(true)}
                  styleBtn={styles.applyBtn}
                  text="Apply"
                />
              </View>
            )}
          </View>
        </View>
      </KeyboardAwareScrollView>
      {btnVisible && (
        <View style={styles.bottom}>
          <View style={styles.viewBottom}>
            <View style={styles.priceView}>
              <View style={styles.priceView1}>
                <Text style={globalTxt.normalMediumTxt}>Shipping Fee</Text>
              </View>
              <View>
                <Text style={globalTxt.PriceTxt}>$5.0</Text>
              </View>
            </View>
            {applyCode && (
              <View style={styles.priceView}>
                <View style={styles.priceView1}>
                  <Text style={globalTxt.normalMediumTxt}>Coupon Code</Text>
                </View>
                <View>
                  <Text style={globalTxt.PriceTxt}>-10%</Text>
                </View>
              </View>
            )}
            <View style={styles.priceView}>
              <View style={styles.priceView1}>
                <Text style={globalTxt.normalMediumTxt}>Total</Text>
              </View>
              <View>
                <Text style={globalTxt.PriceTxt}>$577.0</Text>
              </View>
            </View>
            <CustomButton
              onPress={() => navigation.navigate('CheckoutDetails')}
              styleBtn={{marginTop: hp(3)}}
              text="Checkout"
            />
          </View>
        </View>
      )}
    </View>
  );
};

export default MyCart;

const styles = StyleSheet.create({
  container: {
    marginVertical: hp(2),
    ...globalStyle.spaceRowItem,
    paddingHorizontal: wp(4),
  },
  styleTxt: {...globalTxt.medium(14), color: allColor.primaryTxt},
  container1: {
    backgroundColor: 'white',
    paddingHorizontal: wp(4),
    paddingBottom: hp(3),
  },
  applyView: {
    width: wp(30),
    height: hp(6),
    backgroundColor: allColor.theme,
    borderRadius: wp(2),
    ...globalStyle.spaceRowItem,
    paddingHorizontal: wp(4),
    marginTop: hp(2),
  },
  applyTxt: {color: 'white', ...globalTxt.regular(14)},
  crossIcon: {tintColor: 'white', ...globalStyle.imageSize(wp(5))},
  input: {width: wp(65), marginTop: hp(0)},
  applyBtn: {width: wp(25), height: hp(6)},

  bottom: {flex: 1, justifyContent: 'flex-end'},
  viewBottom: {
    backgroundColor: 'white',
    borderTopLeftRadius: wp(5),
    borderTopRightRadius: wp(5),
    paddingHorizontal: wp(4),
    paddingBottom: hp(3),
    paddingTop: hp(1),
  },
  priceView: {...globalStyle.spaceRowItem, marginTop: hp(1.5)},
  priceView1: {flex: 0.7},
});
