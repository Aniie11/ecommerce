import HeaderWithColor from '@components/header/HeaderWithColor';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import React, {useState, useRef} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CustomButton from '@components/button/CustomButton';
import MyCartCard from '@components/card/MyCartCard';

const OrderDetails = ({navigation}) => {
  return (
    <View style={globalStyle.globalBg}>
      <HeaderWithColor
        onpressBack={() => navigation.goBack(null)}
        showIcons={false}
        title={'Order Details'}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(10)}}>
        <View style={styles.container}>
          <View style={styles.box}>
            <Text style={styles.boxTxt}>Payment Pending</Text>
            <Text style={styles.dueTxt}>Due by 4:40 PM 09 Sept 2021</Text>
          </View>
          <View style={styles.borderView}>
            <Text style={styles.styleTxt}>Ship & bill to</Text>
            <Text style={styles.styleTxt1}>John Doe</Text>
            <Text style={styles.styleTxt1}>9805689789</Text>
            <Text style={styles.styleTxt}>Bagmati, Bhaktapur, Lokhanthali</Text>
          </View>

          <View style={styles.borderView}>
            <Text style={styles.styleTxt1}>Package 1</Text>
            <Text style={styles.dateTxt}>
              Get by Sun 09 Sept - Wed 12 Sept, Standard Delivery
            </Text>
            <MyCartCard />
          </View>
          <View style={styles.borderView}>
            <Text style={styles.orderNumTxt}>Order #2535645365226522</Text>
            <Text style={globalTxt.dateTxt}>
              Placed on 05 Sept 2021 15:40:23
            </Text>
          </View>

          <View style={styles.priceContainer}>
            <View style={styles.priceView}>
              <Text style={globalTxt.regular(14)}>Subtotal</Text>
              <Text style={globalTxt.regular(14)}>$670</Text>
            </View>
            <View style={styles.priceView}>
              <Text style={globalTxt.regular(14)}>Shipping Fee</Text>
              <Text style={globalTxt.regular(14)}>$670</Text>
            </View>
            <View style={styles.priceView}>
              <Text style={globalTxt.regular(14)}>Coupon code</Text>
              <Text style={globalTxt.regular(14)}>$670</Text>
            </View>
            <View style={globalStyle.makeLine} />
            <View style={globalStyle.spaceRowItem}>
              <Text style={globalTxt.medium(16)}>Total</Text>
              <Text style={globalTxt.medium(16)}>$670</Text>
            </View>
          </View>
        </View>
      </ScrollView>
      <View style={globalStyle.itemInBottom}>
        <CustomButton
          onPress={() => navigation.navigate('CancellationReq')}
          text="Cancel"
        />
      </View>
    </View>
  );
};

export default OrderDetails;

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
  dueTxt: {
    color: 'white',
    ...globalTxt.regular(14),
    marginTop: hp(1),
  },
  borderView: {
    paddingBottom: hp(1.5),
    ...globalStyle.bottomBorder,
    marginTop: hp(1),
  },
  styleTxt: {
    color: allColor.dateColor,
    ...globalTxt.regular(14),
    marginTop: hp(1),
  },
  styleTxt1: {
    ...globalTxt.regular(14),
    marginTop: hp(1),
  },
  dateTxt: {
    ...globalTxt.dateTxt,
    marginTop: hp(1),
  },
  orderNumTxt: {
    color: allColor.themeTxt,
    ...globalTxt.medium(),
    marginTop: hp(1),
  },
  priceContainer: {
    marginTop: hp(2),
    ...globalStyle.styleBorder,
    paddingHorizontal: wp(4),
    paddingBottom: hp(2),
    borderRadius: wp(2),
    paddingTop: hp(1),
  },
  priceView: {marginTop: hp(1), ...globalStyle.spaceRowItem},
});
