import {StyleSheet, Text, View, Image} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import CircleWithIcon from '@components/viewStyle/CircleWithIcon';
import RatingStar from '@components/SelectItems/RatingStar';

const SuggestedProductCard = ({
  image = allImage.img,
  offerPrice = '199',
  totalPrice = '288',
  productTitle = 'Watch',
  totalReviews = 2,
  productInfo = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ornare sed nulla nisl lacus',

  styleView,
}) => {
  return (
    <View
      style={{
        width: wp(44),
        marginTop: hp(3),
        borderTopRightRadius: wp(4),
        borderTopLeftRadius: wp(4),
        overflow: 'hidden',
        ...styleView,
      }}>
      <Image
        resizeMode="contain"
        source={allImage.img}
        style={globalStyle.square(wp(44), wp(3))}
      />
      <View
        style={{
          backgroundColor: allColor.theme,
          position: 'absolute',
          width: wp(15),
          height: hp(3),
          top: hp(2),
          borderTopRightRadius: wp(6),
          borderBottomRightRadius: wp(6),
          ...globalStyle.itemInCenter,
        }}>
        <Text style={{color: 'white', ...globalTxt.regular(12)}}>-50%</Text>
      </View>
      <Text style={globalTxt.descriptionTxt}>{productInfo}</Text>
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

      <View style={{marginTop: hp(1), ...globalStyle.itemInRow}}>
        <RatingStar styleIcon={globalStyle.imageSize(wp(3))} />
        <Text
          style={{
            marginLeft: wp(4),
            ...globalTxt.regular(12),
            color: allColor.primaryTxt,
          }}>
          ({totalReviews})
        </Text>
      </View>
    </View>
  );
};

export default SuggestedProductCard;

const styles = StyleSheet.create({});
