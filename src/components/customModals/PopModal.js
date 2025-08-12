import CustomButton from '@components/button/CustomButton';
import {allImage, globalStyle, allColor, allFont, globalTxt} from '@constants';
import React from 'react';
import {Children} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Modal,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const PopModal = ({visible, onRequestClose, children, props}) => {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onRequestClose}
      {...props}>
      <View style={styles.styleView}>
        <View style={styles.viewWrapper}>{children}</View>
      </View>
    </Modal>
  );
};

export default PopModal;

const styles = StyleSheet.create({
  styleView: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    ...globalStyle.itemInCenter,
  },

  viewWrapper: {
    backgroundColor: 'white',
    minHeight: wp(30),
    width: wp(92),
    marginHorizontal: wp(4),
    borderRadius: wp(5),
    paddingVertical: hp(3),
    paddingHorizontal: wp(4),
    alignItems: 'center',
  },
});
