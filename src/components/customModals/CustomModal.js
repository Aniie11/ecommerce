import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Modal,
} from 'react-native';
import React, {Children} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle, globalTxt} from '@constants';
import CustomButton from '@components/button/CustomButton';

const CustomModal = ({
  showModal,
  backHandler,
  children,
  onPressView,
  styleMain,
  styleWhiteBg,
  showBtn = false,
  onPressReset,
  onPressApply,
  styleApplyBtn,
  ...props
}) => {
  return (
    <View>
      <Modal
        animationType="slide"
        transparent={true}
        visible={showModal}
        onRequestClose={backHandler}
        {...props}>
        <TouchableOpacity
          activeOpacity={1}
          onPress={onPressView}
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.5)',
            justifyContent: 'flex-end',
            ...styleMain,
          }}>
          <View
            style={{
              backgroundColor: 'white',
              borderTopLeftRadius: wp(8),
              borderTopRightRadius: wp(8),
              minHeight: hp(25),
              paddingVertical: hp(3),
              paddingHorizontal: wp(4),
              ...styleWhiteBg,
            }}>
            <View>{children}</View>

            {showBtn && (
              <View style={globalStyle.spaceMarginT}>
                <CustomButton
                  onPress={onPressReset}
                  text="Reset"
                  styleBtn={styles.resetBtn}
                  btnTxt={styles.resetBtnTxt}
                />
                <CustomButton
                  onPress={onPressApply}
                  text="Apply"
                  styleBtn={{width: wp(55), height: hp(6), ...styleApplyBtn}}
                />
              </View>
            )}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default CustomModal;

const styles = StyleSheet.create({
  resetBtn: {
    width: wp(30),
    height: hp(6),
    backgroundColor: 'white',
  },
  resetBtnTxt: {color: allColor.red, fontSize: wp(3.8)},
  applyBtn: {width: wp(55), height: hp(6)},
});
