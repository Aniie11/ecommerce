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
import CustomButton from '@components/button/CustomButton';
import MyCartCard from '@components/card/MyCartCard';

const CancellationDetails = ({navigation}) => {
  const trackingProcess = [
    {
      status: 'Cancelled',
      time: '09-05 15:40',
      details: 'An item(s) from your order has been cancelled',
    },
    {
      status: 'Cancellation in process',
      time: '09-05 15:40',
      details: 'An item(s) from your order has been cancelled',
    },
  ];
  return (
    <View style={globalStyle.globalBg}>
      <HeaderWithColor
        onpressBack={() => navigation.goBack(null)}
        showIcons={false}
        title={'Cancellation Details'}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(10)}}>
        <View style={styles.container}>
          <View style={styles.box}>
            <Text style={styles.boxTxt}>Thank You!</Text>
            <Text style={styles.boxTxt1}>For shopping with us!</Text>
          </View>

          <View style={styles.borderView}>
            <Text style={styles.styleTxt}>Cancellation Reason</Text>
            <Text style={styles.styleTxt1}>Duplicate Order</Text>
          </View>
          <View style={styles.borderView}>
            <Text style={styles.styleTxt}>Tracking Process</Text>

            <View>
              <View style={styles.flex}>
                {trackingProcess.map((item, index) => (
                  <View key={index} style={{marginTop: hp(2)}}>
                    <Text style={{...globalTxt.medium()}}>{item.status}</Text>
                    <Text style={globalTxt.dateTxt}>{item.time}</Text>
                    <Text style={globalTxt.regular(13)}>{item.details}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
          <View style={styles.borderView}>
            <Text style={styles.styleTxt}>Cancelled Item</Text>
            <MyCartCard styleMain={{borderBottomWidth: 0}} />
          </View>
          <View style={styles.borderView}>
            <Text style={styles.styleTxt}>Cancellation Information</Text>
            <View style={{marginTop: hp(2)}}>
              <Text style={globalTxt.dateTxt}>Order Number: 252552255</Text>
              <Text style={globalTxt.dateTxt}>
                Requested on: 05 Sept 2021 15:25
              </Text>
              <Text style={globalTxt.dateTxt}>Sold by:abc</Text>
            </View>
          </View>
        </View>
      </ScrollView>
      <View style={globalStyle.itemInBottom}>
        <CustomButton
          onPress={() => navigation.navigate('TabRoutes')}
          text="Continue Shopping"
        />
      </View>
    </View>
  );
};

export default CancellationDetails;

const styles = StyleSheet.create({
  container: {marginTop: hp(2), marginHorizontal: wp(4)},
  box: {
    width: wp(92),
    paddingVertical: hp(3),
    backgroundColor: allColor.theme,
    borderRadius: wp(2),
    paddingHorizontal: wp(5),
  },
  boxTxt: {color: 'white', ...globalTxt.semiBold(18)},
  boxTxt1: {
    color: 'white',
    ...globalTxt.regular(14),
    marginTop: hp(1),
  },
  borderView: {
    paddingBottom: hp(1.5),
    ...globalStyle.bottomBorder,
    marginTop: hp(1),
  },
  styleTxt: {...globalTxt.medium(16), marginTop: hp(2)},
  styleTxt1: {
    color: allColor.themeTxt,
    ...globalTxt.medium(16),
    marginTop: hp(1),
  },
  flex: {flex: 1, marginLeft: wp(4)},
});
