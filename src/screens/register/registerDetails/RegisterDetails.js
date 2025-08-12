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
import ViewWithIcon from '@components/viewStyle/ViewWithIcon';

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
const RegisterDetails = ({navigation}) => {
  const [selectGender, setSelectGender] = useState(0);
  const [selectTab, setSelectTab] = useState(true);
  const [agreeTerms, setAgreeTerms] = useState(false);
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

  return (
    <View style={globalStyle.globalBg}>
      <View style={styles.headerView}>
        <Text style={styles.headerTxt}>Register Account</Text>
        <Text style={styles.headerTxt1}>Create a new account</Text>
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
          <InputWithIcon
            title={'Full Name'}
            placeholder="Full Name"
            icon={allImage.person}
          />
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
          <InputPassword title={'Password'} placeholder="Enter Password" />
          <InputPassword
            title={'Confirm Password'}
            placeholder="Enter Password"
          />
          <View>
            <Text style={styles.txtG}>Date of Birth</Text>
            <View style={globalStyle.spaceRowItem}>
              <ViewWithIcon
                showTitle={false}
                icon={allImage.dropDown}
                styleView={styles.dateView}
                txt="DD"
              />
              <ViewWithIcon
                showTitle={false}
                icon={allImage.dropDown}
                styleView={styles.dateView}
                txt="MM"
              />
              <ViewWithIcon
                showTitle={false}
                icon={allImage.dropDown}
                styleView={styles.dateView}
                txt="YY"
              />
            </View>
          </View>

          <Text style={styles.txtG}>Gender</Text>
          <View style={globalStyle.itemInRow}>
            {['Male', 'Female', 'Undisclosed'].map((item, index) => (
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setSelectGender(index)}
                key={index}
                style={styles.styleG}>
                <View
                  style={{
                    borderColor:
                      selectGender === index
                        ? allColor.theme
                        : allColor.borderDarkColor,

                    ...styles.styleG1,
                  }}>
                  {selectGender === index && <View style={styles.styleG2} />}
                </View>
                <Text style={styles.txtG1}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setAgreeTerms(!agreeTerms)}
            style={styles.termsView}>
            <View
              style={[
                styles.termsView1,
                {
                  borderWidth: agreeTerms ? 0 : 1,
                  backgroundColor: agreeTerms ? allColor.theme : 'white',
                },
              ]}>
              <Image
                resizeMode="contain"
                source={allImage.tick}
                style={styles.tickIcon}
              />
            </View>
            <Text style={globalTxt.regular()}>
              I agree to Terms & Conditions
            </Text>
          </TouchableOpacity>

          <CustomButton
            onPress={() => navigation.navigate('Verification')}
            styleBtn={{marginTop: hp(3)}}
            text="Register"
          />

          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.txtB}>
              Already have an account?
              <Text style={styles.txtB1}>
                {''} {''} Sign in here
              </Text>
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAwareScrollView>
    </View>
  );
};

export default RegisterDetails;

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
  txtB: {
    textAlign: 'center',
    ...globalTxt.regular(),
    color: allColor.default,
    marginTop: hp(3),
  },
  txtB1: {
    ...globalTxt.regular(),
    textDecorationLine: 'underline',
    color: allColor.btnColor,
  },
  txtG: {
    ...globalTxt.medium(16),
    marginTop: hp(2),
    color: allColor.primaryTxt,
  },
  styleG: {
    marginRight: wp(4),
    ...globalStyle.itemInRow,
    marginTop: hp(0.5),
  },
  styleG1: {
    ...globalStyle.itemInCenter,
    ...globalStyle.circlePanelAtWidth(wp(5.5)),
    marginTop: hp(1),
    marginRight: wp(2),
    backgroundColor: 'white',
    borderWidth: 1.5,
  },
  styleG2: {
    backgroundColor: allColor.theme,
    ...globalStyle.circlePanelAtWidth(wp(3.2)),
  },
  txtG1: {
    ...globalTxt.medium(15),
    marginTop: hp(0.5),
  },
  dateView: {width: wp(27)},
  termsView: {marginTop: hp(3), ...globalStyle.itemInRow},
  termsView1: {
    height: wp(6),
    width: wp(6),
    borderRadius: wp(1),
    borderColor: allColor.borderColor,
    marginRight: wp(3),
    ...globalStyle.itemInCenter,
  },
  tickIcon: {tintColor: 'white', ...globalStyle.imageSize(wp(3.5))},
});
