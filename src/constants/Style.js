import {allColor, allFont} from '@constants';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default {
  globalBg: {flex: 1, backgroundColor: allColor.primaryBg},
  secondarybg: {flex: 1, backgroundColor: allColor.SecondaryBg},
  itemInCenter: {alignItems: 'center', justifyContent: 'center'},
  itemInRow: {alignItems: 'center', flexDirection: 'row'},
  itemInBottom: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: hp(3),
  },
  spaceRowItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  spaceMargin: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: hp(2.5),
    marginHorizontal: wp(4),
  },
  spaceMarginT: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: hp(2.5),
  },
  rowTop: {
    flexDirection: 'row',
    marginTop: hp(2.5),
  },
  rowWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  bottomView: {paddingBottom: hp(3), justifyContent: 'flex-end'},

  //margins
  marginH: {marginHorizontal: wp(4)},
  margin: {marginTop: hp(3), marginHorizontal: wp(4)},
  paddingH: {paddingHorizontal: wp(4)},
  paddingV: {paddingVertical: hp(2.5), paddingHorizontal: wp(4)},

  flex1: {flex: 1},

  //MAKINGVIEW

  txtInputStyle: {
    height: hp(7),
    width: wp(92),
    borderWidth: 1,
    borderRadius: wp(2),
    borderColor: allColor.borderColor,
    paddingHorizontal: wp(4),
  },

  inputStyleH: {
    height: hp(20),
    textAlignVertical: 'top',
    paddingVertical: hp(2),
  },

  viewCard: {
    borderBottomWidth: 0.8,
    borderColor: allColor.borderColor,
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
  },

  styleView: {
    backgroundColor: 'white',
    paddingHorizontal: wp(4),
    paddingVertical: hp(2.5),
    marginBottom: hp(1),
  },

  //rectangleView
  rectangle: {
    height: hp(7),
    width: wp(92),
    borderWidth: 1,
    borderRadius: wp(2),
    borderColor: allColor.borderColor,
    paddingHorizontal: wp(4),
  },

  //Square View
  squareView: (w = wp(12), r = wp(3)) => {
    return {
      width: w,
      height: w,
      borderRadius: r,
      backgroundColor: 'white',
      alignItems: 'center',
      justifyContent: 'center',
    };
  },

  //images
  imageSize: (w = wp(5)) => {
    return {width: w, height: w};
  },

  //Circle
  circlePanelAtWidth: (w = wp(5)) => {
    return {width: w, height: w, borderRadius: wp(100)};
  },
  //square
  square: (w = wp(5), r = wp(2)) => {
    return {width: w, height: w, borderRadius: r};
  },

  //borders
  bottomBorder: {
    borderBottomWidth: 0.8,
    borderColor: allColor.borderColor,
  },

  styleBorder: {
    borderWidth: 1,
    borderColor: allColor.borderColor,
  },

  makeLine: {
    borderBottomWidth: 0.8,
    borderColor: allColor.borderColor,
    marginVertical: hp(2),
  },

  //shadows
  shadow: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
};
