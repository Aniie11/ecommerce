import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle, globalTxt} from '@constants';

const MyReviewCard = ({
  title = 'Lorem ipsum',
  purchasedOn = '08/25/2021',
  productImg = allImage.img,
  spec = 'HP, Color Family: Silver',
  reviewNote = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. ',
  isReviewed = false,
  onPress,
  styleView,
}) => {
  return (
    <View style={[globalStyle.styleView, {...styleView}]}>
      <View style={styles.row}>
        <View>
          <Text style={globalTxt.regular(14)}>{title}</Text>
          <Text style={globalTxt.dateTxt}>Purchased on {purchasedOn}</Text>
        </View>
        <TouchableOpacity onPress={onPress}>
          <Text
            style={{
              color: isReviewed ? allColor.green : allColor.redishColor,
              ...globalTxt.regular(14),
            }}>
            {isReviewed ? 'Reviewed' : 'Review'}
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.row1}>
        <Image source={productImg} style={styles.styleImg} />
        <View style={styles.flex}>
          <Text style={globalTxt.regular(14)}>{reviewNote}</Text>
          <Text style={globalTxt.dateTxt}>{spec}</Text>
          <Text style={styles.styleTxt}>Delivered</Text>
        </View>
      </View>
    </View>
  );
};

export default MyReviewCard;

const styles = StyleSheet.create({
  container: {marginLeft: wp(3), width: wp(55)},
  row: {flexDirection: 'row', justifyContent: 'space-between'},
  styleImg: {...globalStyle.imageSize(wp(20)), borderRadius: wp(2)},
  flex: {
    marginLeft: wp(4),
    flex: 1,
  },
  styleTxt: {
    color: allColor.theme,
    textAlign: 'right',
    ...globalTxt.regular(14),
    marginTop: hp(1),
  },
  row1: {marginTop: hp(2), flexDirection: 'row'},
});
