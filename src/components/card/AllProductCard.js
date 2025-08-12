import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import CircleWithIcon from '@components/viewStyle/CircleWithIcon';
import RatingStar from '@components/SelectItems/RatingStar';

const AllProductCard = ({
  image = allImage.img,
  offerPrice = '199',
  totalPrice = '288',
  productTitle = 'Watch',
  totalReviews = 2,
  discountPercent = '50%',
  onPress,
  styleView,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.productView,
        {
          ...styleView,
        },
      ]}>
      <Image
        resizeMode="contain"
        source={image}
        style={globalStyle.square(wp(44), wp(3))}
      />
      <View style={styles.disView}>
        <Text style={styles.disTxt}>-{discountPercent}</Text>
      </View>

      <CircleWithIcon
        styleView={styles.circle}
        icon={allImage.heart}
        styleIcon={{...globalStyle.imageSize(wp(6))}}
      />
      <View style={styles.row}>
        <RatingStar styleIcon={globalStyle.imageSize(wp(3))} />
        <Text style={styles.reviewTxt}>({totalReviews})</Text>
      </View>
      <Text style={[globalTxt.productTxt, {marginTop: hp(1)}]}>
        {productTitle}
      </Text>
      <View style={styles.row}>
        <Text style={globalTxt.PriceTxt}>${offerPrice}</Text>
        <Text style={styles.priceTxt}>${totalPrice}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default AllProductCard;

const styles = StyleSheet.create({
  productView: {
    width: wp(44),
    marginTop: hp(2),
    borderTopRightRadius: wp(4),
    borderTopLeftRadius: wp(4),
    overflow: 'hidden',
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
  circle: {
    marginTop: hp(-2),
    alignSelf: 'flex-end',
    marginRight: wp(2),
    ...globalStyle.circlePanelAtWidth(wp(8)),
  },
  row: {marginTop: hp(1), ...globalStyle.itemInRow},
  reviewTxt: {
    marginLeft: wp(4),
    ...globalTxt.regular(12),
    color: allColor.primaryTxt,
  },
  priceTxt: {
    marginLeft: wp(2),
    ...globalTxt.medium(14),
    color: allColor.primaryTxt,
    textDecorationLine: 'line-through',
  },
});
