import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import React, {useState, useRef} from 'react';
import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const MyOrderCard = ({
  orderNumber = '2365456892356897',
  placedOn = '09 Sept 2021 15:05:25',
  productImg = allImage.img,
  productDetails = 'HP 14 Intel Core i3 11th Gen 4GB DDR4 256GB Nvme (1920x1080)...',
  price = '635',
  quantity = 1,
  total = '635',
  orderStatus = 'Unpaid',
  spec = 'HP, Color Family: Silver',
  reason = 'Duplicate Order',
  isStatus = true,
  showStatus = true,
  onPress,
}) => {
  return (
    <View style={globalStyle.styleView}>
      <View style={styles.row}>
        <View>
          <Text style={globalTxt.regular(14)}>Order {orderNumber}</Text>
          <Text style={globalTxt.dateTxt}>Placed on {placedOn}</Text>
        </View>
        <TouchableOpacity
          onPress={onPress}
          style={[globalStyle.itemInRow, {marginTop: hp(-2)}]}>
          <Text style={styles.styleTxt}>Order Details</Text>
          <Image
            resizeMode="contain"
            source={allImage.next}
            style={styles.nxtIcon}
          />
        </TouchableOpacity>
      </View>

      <View style={[globalStyle.itemInRow, {marginTop: hp(2)}]}>
        <Image
          resizeMode="contain"
          source={productImg}
          style={styles.styleImg}
        />
        <View style={styles.flex}>
          <Text style={globalTxt.regular(12)}>{productDetails}</Text>
          <Text style={globalTxt.dateTxt}>{spec}</Text>
          <View style={[globalStyle.spaceRowItem, {marginTop: hp(1)}]}>
            <Text style={globalTxt.medium(18)}>$ {price}</Text>
            <Text style={globalTxt.regular(14)}>x{quantity}</Text>
          </View>
        </View>
      </View>

      {showStatus ? (
        <View>
          {isStatus ? (
            <View style={styles.row1}>
              <View style={styles.statusView}>
                <Text style={styles.statusTxt}>{orderStatus}</Text>
              </View>
              <View>
                <Text style={globalTxt.medium(14)}>
                  1 Item, Total:{' '}
                  <Text style={{color: allColor.primaryPriceColor}}>
                    ${total}
                  </Text>
                </Text>
              </View>
            </View>
          ) : (
            <View style={styles.row1}>
              <Text style={styles.reasonTxt}>Reason: {reason}</Text>
              <View
                style={[styles.statusView, {borderColor: allColor.errorData}]}>
                <Text
                  style={{color: allColor.errorData, ...globalTxt.regular(14)}}>
                  {orderStatus}
                </Text>
              </View>
            </View>
          )}
        </View>
      ) : (
        <Text
          style={{
            marginTop: hp(2),
            textAlign: 'right',
            ...globalTxt.regular(14),
            color: allColor.themeTxt,
          }}>
          Shipping
        </Text>
      )}
    </View>
  );
};

export default MyOrderCard;

const styles = StyleSheet.create({
  row: {flexDirection: 'row', justifyContent: 'space-between'},
  styleTxt: {color: allColor.theme, ...globalTxt.regular(12)},
  nxtIcon: {
    tintColor: allColor.theme,
    ...globalStyle.imageSize(wp(4)),
  },
  styleImg: {height: hp(10), width: wp(20), borderRadius: wp(2)},
  flex: {
    marginLeft: wp(4),
    flex: 1,
  },
  row1: {marginTop: hp(2), ...globalStyle.spaceRowItem},
  statusView: {
    ...globalStyle.itemInCenter,
    borderRadius: wp(6),
    height: hp(4),
    borderWidth: 1,
    borderColor: allColor.theme,
    paddingHorizontal: wp(4),
  },
  statusTxt: {color: allColor.theme, ...globalTxt.regular(14)},
  reasonTxt: {...globalTxt.regular(14), color: allColor.primaryTxt},
});
