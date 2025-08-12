import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import {Rating} from 'react-native-ratings';

const PopularProductCard = ({
  image = allImage.img,
  offerPrice = '199',
  totalPrice = '288',
  discountPercent = '50%',
  totalReviews = 2,
  productInfo = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ornare sed nulla nisl lacus',
  onPress,
  styleView,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.container, {...styleView}]}>
      <View style={globalStyle.itemInRow}>
        <View>
          <Image
            resizeMode="contain"
            source={image}
            style={globalStyle.square(wp(28), wp(3))}
          />
          <View style={styles.disView}>
            <Text style={styles.disTxt}>-{discountPercent}</Text>
          </View>
        </View>

        <View style={styles.flex}>
          <Text style={globalTxt.descriptionTxt}>{productInfo}</Text>
          <View style={styles.row}>
            <Text style={globalTxt.PriceTxt}>${offerPrice}</Text>
            <Text style={styles.priceTxt}>${totalPrice}</Text>
          </View>

          <View style={styles.row}>
            <Rating type="star" ratingCount={5} imageSize={wp(4)} />

            <Text style={styles.reviewTxt}>({totalReviews})</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default PopularProductCard;

const styles = StyleSheet.create({
  container: {
    ...globalStyle.paddingV,
    ...globalStyle.bottomBorder,
  },
  disView: {
    backgroundColor: allColor.theme,
    position: 'absolute',
    width: wp(15),
    height: hp(3),
    top: hp(2),
    borderTopRightRadius: wp(6),
    borderBottomRightRadius: wp(6),
    ...globalStyle.itemInCenter,
  },
  disTxt: {color: 'white', ...globalTxt.regular(12)},
  flex: {flex: 1, marginLeft: wp(4)},
  row: {marginTop: hp(1), ...globalStyle.itemInRow},
  priceTxt: {
    marginLeft: wp(2),
    ...globalTxt.medium(14),
    color: allColor.primaryTxt,
    textDecorationLine: 'line-through',
  },
  reviewTxt: {
    marginLeft: wp(4),
    ...globalTxt.regular(12),
    color: allColor.primaryTxt,
  },
});
