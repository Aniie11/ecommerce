import CustomButton from '@components/button/CustomButton';
import {allImage, globalStyle, allColor, allFont, globalTxt} from '@constants';
import React from 'react';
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

const DiscardModal = ({
  img = allImage.queMark,
  visible,
  onRequestClose,
  onPress1,
  onPress2,
  txt1 = 'Are you sure you want to leave?',
  txt2 = 'Closing this form will erase all the answers you’ve provided.',
  btnTxt1 = 'Stay and post your enquiry',
  btnTxt2,
  children,
  showTxt3 = false,
}) => {
  return (
    <View>
      <Modal
        animationType="fade"
        transparent={true}
        visible={visible}
        onRequestClose={onRequestClose}>
        <View style={styles.styleView}>
          <View style={styles.viewWrapper}>
            <Image
              resizeMode="contain"
              source={img}
              style={globalStyle.imageSize(wp(35))}
            />
            <Text style={styles.styleTxt}>{txt1}</Text>
            <Text style={styles.styleTxt1}>{txt2}</Text>
            {showTxt3 && <View>{children}</View>}
            {/*showTxt3 && <Text style={styles.styleTxt1}>{children}</Text> */}
            <CustomButton
              onPress={onPress1}
              text={btnTxt1}
              styleBtn={styles.styleBtn}
            />
            <TouchableOpacity onPress={onPress2}>
              <Text style={styles.leaveTxt}>{btnTxt2}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default DiscardModal;

const styles = StyleSheet.create({
  styleView: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    ...globalStyle.itemInCenter,
  },
  viewWrapper: {
    backgroundColor: 'white',
    minHeight: wp(50),
    width: wp(92),
    marginHorizontal: wp(4),
    borderRadius: wp(5),
    paddingVertical: hp(3),
    paddingHorizontal: wp(6),
    alignItems: 'center',
  },
  styleTxt: {
    ...globalTxt.bold(23),
    color: allColor.theme,
    textAlign: 'center',
    marginTop: hp(1),
  },
  styleTxt1: {
    ...globalTxt.regular(),
    textAlign: 'center',
    marginTop: hp(2),
  },
  styleBtn: {width: wp(65), marginTop: hp(3)},
  leaveTxt: {
    ...globalTxt.medium(),
    color: allColor.red,
    textAlign: 'center',
    marginTop: hp(3),
  },
});
