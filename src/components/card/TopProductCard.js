import {StyleSheet, Text, View, Image} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';

const TopProductCard = ({
  image = allImage.img,
  offerPrice = '199',
  totalPrice = '288',
  productTitle = 'Watch',
}) => {
  return (
    <View
      style={{
        marginLeft: wp(4),
        marginTop: hp(2),
        overflow: 'hidden',
        width: wp(28),
      }}>
      <Image
        resizeMode="contain"
        source={image}
        style={globalStyle.square(wp(28), wp(3))}
      />
      <View style={{marginTop: hp(1), ...globalStyle.itemInRow}}>
        <Text style={globalTxt.PriceTxt}>${offerPrice}</Text>
        <Text
          style={{
            marginLeft: wp(2),
            ...globalTxt.medium(14),
            color: allColor.primaryTxt,
            textDecorationLine: 'line-through',
          }}>
          ${totalPrice}
        </Text>
      </View>
      <Text style={globalTxt.productTxt}>{productTitle}</Text>
    </View>
  );
};

export default TopProductCard;

const styles = StyleSheet.create({});
