import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import React, {useState, useRef} from 'react';
import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const MyCartCard = ({
  productImg = allImage.img,
  productInfo = 'HP 14 Intel Core i3 11th Gen 4GB DDR4 256GB Nvme (1920x1080) Full HD IPS...',
  spec = 'HP, Color Family: Silver',
  offerPrice = '635',
  totalPrice = '700',
  discount = '11%',
  totalItem = '1',
  showQuantity = false,
  styleMain,
}) => {
  const [quantity, setQuantity] = useState(1);

  return (
    <View style={[styles.container, {...styleMain}]}>
      <View style={styles.row}>
        <Image
          resizeMode="contain"
          source={productImg}
          style={globalStyle.square(wp(25), wp(3))}
        />
        <View style={styles.view}>
          <Text style={globalTxt.regular(12)}>{productInfo}</Text>
          <Text style={styles.famTxt}>{spec}</Text>
          <View style={globalStyle.spaceRowItem}>
            <View style={{flex: 0.9}}>
              <Text style={styles.offerPrice}>${offerPrice}</Text>
              <View style={globalStyle.itemInRow}>
                <Text style={styles.totalPrice}>${totalPrice}</Text>
                <Text style={styles.disPercent}>- {discount}</Text>
              </View>
            </View>

            {showQuantity ? (
              <View style={globalStyle.itemInRow}>
                <TouchableOpacity onPress={() => setQuantity(quantity - 1)}>
                  <Image
                    resizeMode="contain"
                    source={allImage.minus}
                    style={globalStyle.imageSize(wp(4))}
                  />
                </TouchableOpacity>

                <View style={styles.quantityView1}>
                  <Text style={styles.quantityTxt}>{quantity}</Text>
                </View>
                <TouchableOpacity onPress={() => setQuantity(quantity + 1)}>
                  <Image
                    resizeMode="contain"
                    source={allImage.add}
                    style={globalStyle.imageSize(wp(5))}
                  />
                </TouchableOpacity>
              </View>
            ) : (
              <View>
                <Text style={globalTxt.normalTxt}>{totalItem}x</Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </View>
  );
};

export default MyCartCard;

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    paddingVertical: hp(2),
    borderBottomWidth: 1,
    borderColor: allColor.borderColor,
  },
  row: {flexDirection: 'row'},
  famTxt: {
    color: allColor.primaryTxt,
    ...globalTxt.regular(12),
    marginTop: hp(0.5),
  },
  view: {flex: 1, marginLeft: wp(4)},
  offerPrice: {
    color: allColor.primaryPriceColor,
    ...globalTxt.medium(18),
  },
  totalPrice: {
    ...globalTxt.regular(14),
    color: allColor.secondaryPriceColor,
    textDecorationLine: 'line-through',
  },
  disPercent: {
    marginLeft: wp(4),
    ...globalTxt.regular(14),
    color: allColor.primaryTxt,
  },
  quantityView: {
    paddingVertical: hp(2.5),
    ...globalStyle.bottomBorder,
    ...globalStyle.spaceRowItem,
  },
  quantityView1: {
    backgroundColor: allColor.theme,
    borderRadius: wp(5),
    height: hp(3.5),
    ...globalStyle.itemInCenter,
    paddingHorizontal: wp(4),
    marginHorizontal: wp(3),
  },
  quantityTxt: {color: 'white', ...globalTxt.medium(14)},
});
