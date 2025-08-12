import HeaderWithColor from '@components/header/HeaderWithColor';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Keyboard,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {Rating} from 'react-native-ratings';
import AddCard from '@components/card/AddCard';
import CustomTxtInput from '@components/input/CustomTxtInput';
import CustomButton from '@components/button/CustomButton';

const WriteReview = ({navigation}) => {
  const [btnVisible, setBtnVisible] = useState(true);
  const [agreeTerms, setAgreeTerms] = useState(false);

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
        showIcons={false}
        title={'Write Review'}
      />

      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(6)}}>
        <Text style={styles.styleTxt}>Product Quality</Text>
        <View style={styles.container}>
          <View style={styles.row1}>
            <Image source={allImage.img} style={styles.styleImg} />
            <View style={styles.flex}>
              <Text style={globalTxt.regular(14)}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Parturient{' '}
              </Text>
              <Text style={globalTxt.dateTxt}>
                Color Family: Blue, Size: EU-36
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.container}>
          <Rating
            style={{marginVertical: hp(2)}}
            type="star"
            ratingCount={5}
            imageSize={wp(8)}
          />
          <AddCard
            txt="Upload Photo"
            icon={allImage.camAdd}
            styleIcon={globalStyle.imageSize(wp(6))}
          />
          <CustomTxtInput
            styleView={{marginTop: 0}}
            placeholder="Share us your view on the product!"
            title={'Comments'}
            styleInput={globalStyle.inputStyleH}
          />
        </View>
        <Text style={styles.styleTxt}>Rate your service</Text>
        <View style={styles.container}>
          <Rating
            style={{marginVertical: hp(2)}}
            type="star"
            ratingCount={5}
            imageSize={wp(8)}
          />
          <CustomTxtInput
            styleView={{marginTop: 0}}
            placeholder="How was your overall experience with our service?"
            title={'Comments'}
            styleInput={globalStyle.inputStyleH}
          />
        </View>
        {/*    <Text style={styles.styleTxt}>Overall service</Text>
  <View style={styles.container}></View> */}
      </KeyboardAwareScrollView>
      {btnVisible && (
        <View style={styles.bottom}>
          <View style={styles.bottomView}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setAgreeTerms(!agreeTerms)}
              style={globalStyle.itemInRow}>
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
              <Text style={globalTxt.regular(12)}>
                I agree to
                <Text style={{color: allColor.themeTxt}}>
                  {' '}
                  all the Terms & Conditions
                </Text>
              </Text>
            </TouchableOpacity>
            <CustomButton
              onPress={() => navigation.goBack(null)}
              text="Share Review"
              styleBtn={styles.bottomBtn}
            />
          </View>
        </View>
      )}
    </View>
  );
};

export default WriteReview;

const styles = StyleSheet.create({
  styleTxt: {marginLeft: wp(4), marginTop: hp(1), ...globalTxt.regular()},
  container: {
    paddingHorizontal: wp(4),
    ...globalStyle.bottomBorder,
    paddingBottom: hp(2),
    marginBottom: hp(1),
  },
  row1: {marginTop: hp(2), flexDirection: 'row'},
  styleImg: {...globalStyle.imageSize(wp(20)), borderRadius: wp(2)},
  flex: {
    marginLeft: wp(4),
    flex: 1,
  },
  termsView1: {
    ...globalStyle.circlePanelAtWidth(wp(5)),
    borderColor: allColor.borderColor,
    marginRight: wp(3),
    ...globalStyle.itemInCenter,
  },
  tickIcon: {tintColor: 'white', ...globalStyle.imageSize(wp(3))},
  bottom: {justifyContent: 'flex-end'},
  bottomView: {
    backgroundColor: 'white',
    paddingBottom: hp(3),
    paddingTop: hp(2.5),
    paddingHorizontal: wp(4),
  },
  bottomBtn: {marginTop: hp(2)},
});
