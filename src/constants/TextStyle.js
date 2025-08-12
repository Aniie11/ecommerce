import {allColor, allFont} from '@constants';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default {
  //for inter
  light: (w = 16) => {
    return {fontSize: w, fontFamily: allFont.light};
  },
  regular: (w = 16) => {
    return {fontSize: w, fontFamily: allFont.regular};
  },
  medium: (w = 16) => {
    return {fontSize: w, fontFamily: allFont.medium};
  },
  semiBold: (w = 16) => {
    return {fontSize: w, fontFamily: allFont.semiBold};
  },

  bold: (w = 18) => {
    return {fontSize: w, fontFamily: allFont.bold};
  },

  //for poppins

  PopinsRegular: (w = 16) => {
    return {fontSize: w, fontFamily: allFont.PopinsRegular};
  },
  PoppinsMedium: (w = 16) => {
    return {fontSize: w, fontFamily: allFont.PoppinsMedium};
  },
  PoppinsSemiBold: (w = 16) => {
    return {fontSize: w, fontFamily: allFont.PoppinsSemiBold};
  },

  PoppinsBold: (w = 18) => {
    return {fontSize: w, fontFamily: allFont.PoppinsBold};
  },

  ///////For mostly used text style
  //title text
  titleTxt: {
    fontFamily: allFont.medium,
    fontSize: 18,
    color: 'black',
  },
  cardTitle: {
    fontFamily: allFont.bold,
    fontSize: 16,
    color: allColor.theme,
  },

  normalTxt: {
    fontFamily: allFont.regular,
    fontSize: 16,
    color: allColor.primaryTxt,
  },
  normalMediumTxt: {
    fontFamily: allFont.regular,
    fontSize: 16,
    color: allColor.primaryTxt,
  },

  productTxt: {
    fontFamily: allFont.medium,
    fontSize: 14,
    color: allColor.primaryTxt,
  },

  //PRICETXT
  discountedPrice: {
    fontFamily: allFont.bold,
    fontSize: 16,
    color: allColor.lightRedish,
  },

  PriceTxt: {
    fontFamily: allFont.medium,
    fontSize: 18,
    color: allColor.primaryPriceColor,
  },

  //
  descriptionTxt: {
    fontFamily: allFont.regular,
    color: allColor.descriptionColor,
    marginTop: hp(1),
    fontSize: 14,
  },
  desTxt1: {
    fontFamily: allFont.regular,
    color: allColor.neutral,
    marginTop: hp(1),
    fontSize: 14,
  },
  descripMedium: {
    fontFamily: allFont.medium,
    marginTop: hp(1),
    fontSize: 14,
    color: allColor.descriptionColor,
  },

  //
  touchableTxt: {
    fontFamily: allFont.medium,
    color: allColor.touchableTxt,
    fontSize: 14,
  },

  //

  dateTxt: {
    fontFamily: allFont.regular,
    fontSize: 14,
    color: allColor.dateColor,
  },
  locationTxt: {
    fontFamily: allFont.regular,
    fontSize: 14,
    color: 'black',
  },

  //colorText

  redTxt: {
    fontFamily: allFont.regular,
    color: allColor.red,
  },
  whiteTxt: {
    fontFamily: allFont.regular,
    color: 'white',
  },
};
