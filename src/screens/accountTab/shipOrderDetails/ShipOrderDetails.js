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

const ShipOrderDetails = ({navigation}) => {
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
          <View style={styles.borderView}>
            <Text style={styles.styleTxt}>Ship & bill to</Text>
            <Text style={[globalTxt.regular(), {marginTop: hp(2)}]}>
              John Doe
            </Text>
            <Text style={globalTxt.regular()}>9805689789</Text>
            <Text style={styles.styleTxt}>Bagmati, Bhaktapur, Lokhanthali</Text>
          </View>

          <View style={styles.borderView}>
            <View style={globalStyle.spaceRowItem}>
              <Text style={globalTxt.regular(14)}>Package 1</Text>
              <Text
                style={{...globalTxt.regular(14), color: allColor.themeTxt}}>
                Shipping
              </Text>
            </View>
            <Text style={globalTxt.dateTxt}>Sold by abc company</Text>
            <MyCartCard />

            <TouchableOpacity
              onPress={() => navigation.navigate('ChatScreen')}
              style={{
                ...globalStyle.itemInRow,
                marginTop: hp(2),
                alignSelf: 'center',
              }}>
              <Image
                resizeMode="contain"
                source={allImage.chat2}
                style={globalStyle.imageSize()}
              />
              <Text style={{...globalTxt.regular(), marginLeft: wp(3)}}>
                Chat Now
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.borderView}>
            <Text style={styles.orderNumTxt}>Order #2535645365226522</Text>
            <Text style={globalTxt.dateTxt}>
              Placed on 05 Sept 2021 15:40:23
            </Text>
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

export default ShipOrderDetails;

const styles = StyleSheet.create({
  container: {marginHorizontal: wp(4)},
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
