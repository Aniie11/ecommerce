import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle, globalTxt} from '@constants';

const QueAnsCard = ({
  question = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  questionBy = 'Carter B.',
  questionDate = '1 week ago',
  answer = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  answerBy = 'Admin',
  answerDate = '1 week ago',
  styleMain,
}) => {
  return (
    <View style={[styles.container, {...styleMain}]}>
      <View style={styles.row}>
        <Image
          resizeMode="contain"
          source={allImage.que}
          style={styles.styleIcon}
        />
        <View style={styles.styleView}>
          <Text style={globalTxt.PopinsRegular()}>{question}</Text>
          <Text style={styles.styleTxt}>
            {questionBy} - {questionDate}
          </Text>
        </View>
      </View>

      <View style={styles.row1}>
        <Image
          resizeMode="contain"
          source={allImage.ans}
          style={styles.styleIcon}
        />
        <View style={styles.styleView}>
          <Text style={globalTxt.PopinsRegular()}>{answer}</Text>
          <Text style={styles.styleTxt}>
            {answerBy} - {answerDate}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default QueAnsCard;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: wp(4),
    ...globalStyle.bottomBorder,
    paddingTop: hp(2),
    paddingBottom: hp(1),
  },
  row: {flexDirection: 'row'},
  styleView: {marginLeft: wp(4), flex: 1},
  styleIcon: {...globalStyle.imageSize(wp(5.5)), marginTop: hp(0.5)},
  styleTxt: {...globalTxt.PopinsRegular(14), color: allColor.dateColor},
  row1: {flexDirection: 'row', marginTop: hp(1)},
});
