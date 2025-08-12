import React, {useRef, useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {Image, StyleSheet, Text, View} from 'react-native';
import AppIntroSlider from 'react-native-app-intro-slider';
import {allImage, allColor, allFont, globalStyle, globalTxt} from '@constants';

const swiperData = [
  {
    image: allImage.img,
    title: 'Ecommerce',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Augue et ut lobortis risus ut. Orci sed leo eu tortor cras id.',
  },
  {
    image: allImage.img,
    title: 'Ecommerce',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Augue et ut lobortis risus ut. Orci sed leo eu tortor cras id.',
  },
  {
    image: allImage.img,
    title: 'Ecommerce',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Augue et ut lobortis risus ut. Orci sed leo eu tortor cras id.',
  },
];

const Onboarding = ({navigation}) => {
  const skipBtn = () => {
    return (
      <View>
        <Text style={styles.BackTxt}>Skip</Text>
      </View>
    );
  };

  const prevBtn = () => {
    return (
      <View style={styles.styleBtn1}>
        <Image source={allImage.back} style={styles.btnIcon} />
      </View>
    );
  };

  const doneBtn = () => {
    return (
      <View style={styles.styleBtn}>
        <Text style={styles.btnTxt}>Get Started</Text>
        <Image source={allImage.next} style={styles.btnIcon} />
      </View>
    );
  };

  const nextBtn = () => {
    return (
      <View style={styles.styleBtn1}>
        <Image source={allImage.right} style={styles.btnIcon} />
      </View>
    );
  };

  return (
    <View style={globalStyle.globalBg}>
      <View style={styles.container}>
        <AppIntroSlider
          showSkipButton
          showPrevButton
          data={swiperData}
          activeDotStyle={styles.styleActiveDot}
          dotStyle={styles.styleDot}
          showNextButton
          onDone={() => navigation.navigate('Login')}
          renderPrevButton={prevBtn}
          renderSkipButton={skipBtn}
          renderDoneButton={doneBtn}
          renderNextButton={nextBtn}
          renderItem={({item, index}) => (
            <View style={{}}>
              <View
                style={{
                  backgroundColor: '#C4C4C4',
                  height: hp(55),
                  width: wp(100),
                  borderBottomLeftRadius: wp(50),
                  borderBottomRightRadius: wp(50),
                  overflow: 'hidden',
                }}>
                {/*              <Image style={styles.swiperImg} source={item.image} /> */}
              </View>
              <View style={styles.styleSwiper}>
                <Text style={styles.styleTxt}>{item.title}</Text>
                <Text style={styles.styleTxt1}>{item.description}</Text>
              </View>
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default Onboarding;

const styles = StyleSheet.create({
  container: {height: hp(90)},
  BackTxt: {...globalTxt.regular(16), marginTop: hp(10)},
  styleBtn: {
    height: hp(6),
    width: wp(37),
    borderRadius: wp(3),
    paddingHorizontal: wp(4),
    marginTop: hp(8),
    backgroundColor: allColor.theme,
    ...globalStyle.spaceRowItem,
  },
  styleBtn1: {
    height: wp(11),
    width: wp(13),
    borderRadius: wp(3),
    marginTop: hp(8),
    backgroundColor: allColor.theme,
    ...globalStyle.itemInCenter,
  },
  btnTxt: {
    ...globalTxt.medium(),
    color: 'white',
    marginRight: wp(2),
  },
  btnIcon: {tintColor: 'white', ...globalStyle.imageSize(wp(6))},
  styleSwiper: {
    ...globalStyle.itemInCenter,
    paddingHorizontal: wp(4),
  },
  swiperImg: {flex: 1, height: null, width: null},
  styleTxt: {
    ...globalTxt.semiBold(32),
    marginTop: hp(4),
    color: allColor.default,
  },
  styleTxt1: {
    ...globalTxt.regular(),
    textAlign: 'center',
    marginTop: hp(2),
    color: allColor.default,
  },
  styleActiveDot: {
    backgroundColor: allColor.theme,
    height: wp(2),
    width: wp(7),
    borderRadius: wp(2.5),
  },
  styleDot: {
    ...globalStyle.circlePanelAtWidth(wp(2.5)),
    backgroundColor: allColor.borderColor,
  },
});
