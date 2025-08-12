import QueAnsCard from '@components/card/QueAnsCard';
import HeaderWithColor from '@components/header/HeaderWithColor';
import CustomTxtInput from '@components/input/CustomTxtInput';
import CircleWithIcon from '@components/viewStyle/CircleWithIcon';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import React, {useState, useRef} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
const QuestionsAns = ({navigation}) => {
  return (
    <View style={globalStyle.globalBg}>
      <HeaderWithColor
        onpressBack={() => navigation.goBack(null)}
        showIcons={false}
        title={'Questions & Answers'}
      />
      <View style={globalStyle.flex1}>
        <FlatList
          ListHeaderComponent={() => {
            return <Text style={styles.title}>Question & Answer (10)</Text>;
          }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: hp(2)}}
          data={[0, 1, 2, 3, 4]}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item, index}) => <QueAnsCard />}
        />
      </View>

      <View style={styles.bottom}>
        <View style={styles.bottom1}>
          <CustomTxtInput
            showTitle={false}
            placeholder="Ask question(s) here..."
            styleInput={styles.input}
          />
          <CircleWithIcon
            icon={allImage.send}
            styleView={styles.circleView}
            styleIcon={globalStyle.imageSize(wp(4.5))}
          />
        </View>
      </View>
    </View>
  );
};

export default QuestionsAns;

const styles = StyleSheet.create({
  title: {
    ...globalTxt.PopinsRegular(),
    color: allColor.primaryTxt,
    paddingLeft: wp(4),
    marginTop: hp(2),
  },
  circleView: {
    backgroundColor: '#6979F8',
    borderWidth: 0,
    ...globalStyle.circlePanelAtWidth(wp(9)),
    marginTop: hp(2),
  },
  bottom: {justifyContent: 'flex-end'},
  bottom1: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(1),
    ...globalStyle.spaceRowItem,
    backgroundColor: 'white',
  },
  input: {
    width: wp(78),
    marginTop: 0,
    height: hp(6.5),
  },
});
