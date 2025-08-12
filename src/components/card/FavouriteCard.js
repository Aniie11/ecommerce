import PopModal from '@components/customModals/PopModal';
import SquareIcon from '@components/viewStyle/SquareIcon';
import ViewWithIcon from '@components/viewStyle/ViewWithIcon';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import React, {useState, useRef} from 'react';
import {StyleSheet, Text, View, Image} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const FavouriteCard = ({
  image = allImage.img,
  productInfo = 'HP 14 Intel Core i3 11th Gen 4GB DDR4 256GB Nvme (1920x1080) Full HD IPS...',
  offerPrice = '635',
  totalPrice = '660',
  discountPercent = 15,
  onclickAddCart,
  onClickDelete,
}) => {
  const [deleteModal, setDeleteModal] = useState(false);
  return (
    <View style={styles.container}>
      <View style={{flexDirection: 'row'}}>
        <Image
          resizeMode="contain"
          source={image}
          style={globalStyle.square(wp(25), wp(3))}
        />

        <View style={styles.view}>
          <Text>{productInfo}</Text>
          <Text style={styles.offerPrice}>${offerPrice}</Text>
          <View style={globalStyle.itemInRow}>
            <Text style={styles.totalPrice}>${totalPrice}</Text>
            <Text style={styles.disPercent}>-{discountPercent}%</Text>
          </View>
          <View style={globalStyle.spaceRowItem}>
            <ViewWithIcon
              onPress={onclickAddCart}
              isLeft={true}
              showTitle={false}
              icon={allImage.cart}
              styleView={styles.cartView}
              txt="Add to cart"
              styleTxt={styles.cartTxt}
            />
            <SquareIcon
              onPress={() => setDeleteModal(true)}
              styleView={{backgroundColor: allColor.redishColor}}
              icon={allImage.bin}
            />
          </View>
        </View>
      </View>

      <PopModal
        visible={deleteModal}
        onRequestClose={() => setDeleteModal(false)}>
        <Text style={styles.modalTxtP}>
          Are you sure you want to delete this item?
        </Text>

        <View style={styles.modalViewP}>
          <Text onPress={() => setDeleteModal(false)} style={styles.btnP}>
            Cancel
          </Text>
          <Text style={styles.btnP1}>Yes</Text>
        </View>
      </PopModal>
    </View>
  );
};

export default FavouriteCard;

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
    ...globalStyle.bottomBorder,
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
  cartView: {
    backgroundColor: allColor.theme,
    width: wp(35),
    height: hp(5.5),
  },
  cartTxt: {...globalTxt.regular(14), color: 'white'},
  modalTxtP: {color: allColor.primaryTxt, ...globalTxt.regular()},
  modalViewP: {
    alignSelf: 'flex-end',
    marginTop: hp(3),
    ...globalStyle.itemInRow,
  },
  btnP: {color: allColor.theme, ...globalTxt.medium()},
  btnP1: {
    color: allColor.theme,
    ...globalTxt.medium(),
    marginLeft: wp(6),
  },
});
