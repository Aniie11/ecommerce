import {StyleSheet, Text, View, Image, Modal} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  allFont,
  allColor,
  globalStyle,
  allImage,
  globalTxt,
} from '../../constants';

import CustomButton from '@components/button/CustomButton';

const SuccessModal = ({txt, txt1, visible, onRequestClose, onPress, props}) => {
  return (
    <View>
      <Modal visible={visible} onRequestClose={onRequestClose} {...props}>
        <View style={globalStyle.globalBg}>
          <View style={styles.styleModal}>
            <View style={globalStyle.itemInCenter}>
              <Text style={styles.ModalTxt}>{txt}</Text>
              <Text style={styles.ModalTxt1}>{txt1}</Text>
              <Image
                resizeMode="contain"
                source={allImage.doneImg}
                style={{width: wp(92), height: hp(40), marginTop: hp(8)}}
              />
            </View>

            <View style={globalStyle.itemInBottom}>
              <CustomButton onPress={onPress} isRectangle text="Go to Login" />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default SuccessModal;

const styles = StyleSheet.create({
  styleModal: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: wp(4),
  },
  ModalTxt: {
    ...globalTxt.semiBold(44),
    marginTop: hp(8),
    color: allColor.theme,
  },
  ModalTxt1: {
    ...globalTxt.regular(18),
    color: allColor.primaryTxt,
  },
});
