import HeaderWithColor from '@components/header/HeaderWithColor';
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
import MyReviewCard from '@components/card/MyReviewCard';

const MyReviews = ({navigation}) => {
  const [selectTab, setSelectTab] = useState(true);
  return (
    <View style={globalStyle.secondarybg}>
      <HeaderWithColor
        onpressBack={() => navigation.goBack(null)}
        showIcons={false}
        title={'My Reviews'}
      />
      <View style={styles.styleTab}>
        <TouchableOpacity
          onPress={() => setSelectTab(true)}
          style={[styles.styleTab1, {borderBottomWidth: selectTab ? 2 : 0}]}>
          <Text
            style={[
              globalTxt.regular(),
              {color: selectTab ? allColor.theme : allColor.primaryTxt},
            ]}>
            To review (2)
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setSelectTab(false)}
          style={[styles.styleTab1, {borderBottomWidth: selectTab ? 0 : 2}]}>
          <Text
            style={[
              globalTxt.regular(),
              {color: selectTab ? allColor.primaryTxt : allColor.theme},
            ]}>
            History
          </Text>
        </TouchableOpacity>
      </View>

      {selectTab ? (
        <View style={globalStyle.flex1}>
          <FlatList
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{paddingBottom: hp(2)}}
            data={[0, 1, 2, 3, 4]}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item, index}) => (
              <MyReviewCard
                onPress={() => navigation.navigate('WriteReview')}
              />
            )}
          />
        </View>
      ) : (
        <View style={globalStyle.flex1}>
          <FlatList
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{paddingBottom: hp(2)}}
            data={[0, 1, 2, 3, 4]}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item, index}) => <MyReviewCard isReviewed />}
          />
        </View>
      )}
    </View>
  );
};

export default MyReviews;

const styles = StyleSheet.create({
  styleTab: {
    ...globalStyle.spaceRowItem,
    backgroundColor: 'white',
    paddingHorizontal: wp(10),
    marginBottom: hp(2),
  },
  styleTab1: {
    height: hp(7),
    ...globalStyle.itemInCenter,
    borderColor: allColor.theme,
    width: wp(35),
  },
});
