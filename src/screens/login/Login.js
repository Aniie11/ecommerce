import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Keyboard,
  Animated,
  Image,
} from 'react-native';
import React, {useState, useEffect, useRef} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allImage, globalStyle, globalTxt} from '@constants';
import InputWithIcon from '@components/input/InputWithIcon';
import CustomButton from '@components/button/CustomButton';
import InputPassword from '@components/input/InputPassword';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import MobileNumComponent from '@components/menuPopup/MobileNumComponent';

const countryCodes = [
  {
    flagIcon: allImage.flag,
    code: '143',
  },
  {
    flagIcon: allImage.flag,
    code: '008',
  },
];
const Login = ({navigation}) => {
  const [selectTab, setSelectTab] = useState(true);
  const [btnVisible, setBtnVisible] = useState(true);
  const [numCode, setNumCode] = useState({
    flagIcon: allImage.flag,
    code: '143',
  });

  const fadeAnim = useRef(new Animated.Value(0)).current;

  const startAnimation = () => {
    Animated.timing(fadeAnim, {
      toValue: wp(44),
      duration: 400,
      useNativeDriver: true,
    }).start();
  };

  const EndAnimation = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 400,
      useNativeDriver: true,
    }).start();
  };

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
      <View style={styles.headerView}>
        <Text style={styles.headerTxt}>Login Account</Text>
        <Text style={styles.headerTxt1}>Hello, Welcome back!</Text>
      </View>

      <View>
        <View style={styles.tabView}>
          <Animated.View
            style={{
              transform: [{translateX: fadeAnim}],
              backgroundColor: 'white',
              height: hp(5.5),
              width: wp(43),
              borderRadius: wp(6),
              position: 'absolute',
              zIndex: 0,
              marginLeft: wp(2),
            }}
          />
          <TouchableOpacity
            onPress={() => {
              EndAnimation();
              setSelectTab(true);
            }}
            style={styles.styleTab}>
            <Text
              style={{
                color: selectTab ? allColor.themeTxt : allColor.neutralLightTxt,
                ...globalTxt.regular(16),
              }}>
              Email
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              startAnimation();
              setSelectTab(false);
            }}
            style={styles.styleTab}>
            <Text
              style={{
                color: selectTab ? allColor.neutralLightTxt : allColor.themeTxt,
                ...globalTxt.regular(16),
              }}>
              Phone number
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(6)}}>
        <View style={styles.container}>
          {selectTab ? (
            <InputWithIcon
              title={'Email Address'}
              placeholder="Enter your email address"
              icon={allImage.email}
            />
          ) : (
            <MobileNumComponent
              title="Phone Number"
              data={countryCodes}
              selectedValue={numCode}
              onSelect={item => {
                setNumCode({
                  flagIcon: item.flagIcon,
                  code: item.code,
                });
              }}
            />
          )}

          <InputPassword title={'Password'} placeholder="Enter your Password" />

          <Text
            onPress={() => navigation.navigate('ForgotPw')}
            style={styles.forgotTxt}>
            Forgot Password?
          </Text>

          <CustomButton
            onPress={() => navigation.navigate('TabRoutes')}
            styleBtn={styles.styleBtn}
            text="Sign in"
          />

          <View style={styles.styleO}>
            <View style={styles.styleO1} />
            <Text style={styles.txtO}>or Sign in with</Text>
            <View style={styles.styleO1} />
          </View>

          <View style={styles.styleSocial}>
            <TouchableOpacity style={styles.fbView}>
              <Image
                resizeMode="contain"
                style={globalStyle.imageSize(wp(6))}
                source={allImage.fb}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.googleView}>
              <Image
                resizeMode="contain"
                style={globalStyle.imageSize(wp(6))}
                source={allImage.google}
              />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAwareScrollView>
      {btnVisible && (
        <View style={globalStyle.bottomView}>
          <TouchableOpacity
            onPress={() => navigation.navigate('RegisterDetails')}>
            <Text style={styles.txtB}>
              Don’t have an account?
              <Text style={styles.txtB1}>
                {''} {''} Register here
              </Text>
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  headerView: {paddingHorizontal: wp(4), marginTop: hp(3)},
  headerTxt: {...globalTxt.medium(24), color: allColor.neutralDarkTxt},
  headerTxt1: {
    color: allColor.primaryTxt,
    marginTop: hp(1),
    ...globalTxt.regular(18),
  },
  tabView: {
    marginHorizontal: wp(4),
    marginTop: hp(3),
    backgroundColor: allColor.inputBg,
    height: hp(7),
    width: wp(92),
    borderRadius: wp(6),
    ...globalStyle.itemInRow,
    paddingHorizontal: wp(3),
  },
  styleTab: {
    width: wp(42),
    ...globalStyle.itemInCenter,
  },
  container: {marginHorizontal: wp(4), marginTop: hp(1)},
  forgotTxt: {
    ...globalTxt.medium(14),
    color: allColor.primaryTxt,
    textAlign: 'center',
    marginTop: hp(2),
  },
  styleBtn: {marginTop: hp(3)},
  styleO: {
    ...globalStyle.spaceRowItem,
    marginVertical: hp(3),
    width: wp(92),
  },
  styleO1: {
    width: wp(32),
    borderWidth: 0.5,
    borderColor: allColor.borderColor,
    height: wp(0.1),
    backgroundColor: allColor.borderColor,
  },
  txtO: {...globalTxt.regular(14), color: allColor.primaryTxt},
  txtB: {
    textAlign: 'center',
    ...globalTxt.regular(),
    color: allColor.default,
  },
  txtB1: {
    ...globalTxt.regular(),
    textDecorationLine: 'underline',
    color: allColor.btnColor,
  },
  styleSocial: {
    //marginTop: hp(3),
    alignSelf: 'center',
    ...globalStyle.itemInRow,
  },
  fbView: {
    ...globalStyle.itemInCenter,
    ...globalStyle.square(wp(13), wp(1)),
    borderWidth: 1.4,
    borderColor: allColor.darkbluish,
  },
  googleView: {
    ...globalStyle.itemInCenter,
    ...globalStyle.square(wp(13), wp(1)),
    borderWidth: 1.4,
    borderColor: allColor.lightRedish,
    marginLeft: wp(8),
  },
});
