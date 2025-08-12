import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle, globalTxt} from '@constants';
import {Rating} from 'react-native-ratings';

const RatingCard = ({
  image = allImage.personImg,
  reviewer = 'Emron Cardon',
  reviewDate = 'Oct 23,2020',
  reviewDetails = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer tempus in tellus aliquam nibh ut. Eget... read more ',
  styleMain,
}) => {
  return (
    <View style={[styles.container, {...styleMain}]}>
      <View style={{flexDirection: 'row'}}>
        <Image
          resizeMode="contain"
          source={image}
          style={globalStyle.circlePanelAtWidth(wp(14))}
        />
        <View style={styles.container2}>
          <Text style={globalTxt.medium(18)}>{reviewer}</Text>
          <Text style={[globalTxt.regular(14), {color: allColor.dateColor}]}>
            {reviewDate}
          </Text>

          <View style={[globalStyle.itemInRow, {marginTop: hp(0.5)}]}>
            <Text style={[globalTxt.regular(16), {marginRight: wp(2)}]}>
              4.0
            </Text>
            <Rating type="star" ratingCount={5} imageSize={wp(4.5)} />
          </View>
        </View>
      </View>
      <Text style={globalTxt.descriptionTxt}>{reviewDetails}</Text>
      <TouchableOpacity>
        <Text style={{color: allColor.themeTxt, ...globalTxt.regular(14)}}>
          Read More
        </Text>
      </TouchableOpacity>

      <View style={{marginTop: hp(1.5), ...globalStyle.itemInRow}}>
        <Image
          resizeMode="contain"
          source={allImage.chatpop}
          style={globalStyle.imageSize(wp(6))}
        />
        <Text
          style={{
            color: allColor.themeTxt,
            ...globalTxt.medium(14),
            marginLeft: wp(2),
          }}>
          1 Reply
        </Text>
      </View>
    </View>
  );
};

export default RatingCard;

const styles = StyleSheet.create({
  starWrap: {flexDirection: 'row'},
  starImgWrap: {marginRight: wp(2), marginVertical: hp(1)},
  container: {
    backgroundColor: 'white',
    ...globalStyle.paddingV,
    ...globalStyle.bottomBorder,
  },
  container2: {marginLeft: wp(3), flex: 1},
});
