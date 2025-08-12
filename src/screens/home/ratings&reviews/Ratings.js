import RatingCard from '@components/card/RatingCard';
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
import {Rating} from 'react-native-ratings';
import CustomModal from '@components/customModals/CustomModal';

const Ratings = ({navigation}) => {
  const [sort, setSort] = useState(false);
  const [selectSortBy, setSelectSortBy] = useState(0);

  return (
    <View style={globalStyle.secondarybg}>
      <HeaderWithColor
        onpressBack={() => navigation.goBack(null)}
        showIcons={false}
        title={'Review & Ratings'}
      />
      <View style={globalStyle.flex1}>
        <FlatList
          ListHeaderComponent={() => {
            return (
              <View style={globalStyle.styleView}>
                <View style={globalStyle.spaceRowItem}>
                  <Text style={globalTxt.medium()}>Overall Rating</Text>
                  <TouchableOpacity onPress={() => setSort(true)}>
                    <Image
                      resizeMode="contain"
                      source={allImage.incline}
                      style={globalStyle.imageSize()}
                    />
                  </TouchableOpacity>
                </View>
                <View style={styles.ratingView}>
                  <Text style={globalTxt.semiBold(40)}>4.0</Text>
                  <View style={styles.ratingView1}>
                    <Rating type="star" ratingCount={5} imageSize={wp(5)} />
                    <Text style={globalTxt.dateTxt}>based on 23 reviews</Text>
                  </View>
                </View>
              </View>
            );
          }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: hp(2)}}
          data={[0, 1, 2, 3, 4]}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item, index}) => <RatingCard />}
        />
      </View>

      <CustomModal
        styleWhiteBg={{paddingHorizontal: 0}}
        showModal={sort}
        backHandler={() => setSort(false)}
        onPressView={() => setSort(false)}>
        <Text style={styles.modalTxtS}>Sort by </Text>
        {[
          'All(4) ',
          'With Pictures (0)',
          '5 Star & Above',
          '4 Star & Above',
          '3 Star & Above',
          '2 Star & Above',
          '1 Star & Above',
        ].map((item, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => setSelectSortBy(index)}
            style={[
              styles.ModalS2,
              {
                backgroundColor:
                  selectSortBy === index ? allColor.theme : 'white',
              },
            ]}>
            <Text
              style={{
                color: selectSortBy === index ? 'white' : allColor.primaryTxt,
                ...globalTxt.PoppinsMedium(),
              }}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </CustomModal>
    </View>
  );
};

export default Ratings;

const styles = StyleSheet.create({
  ratingView: {
    marginTop: hp(3),
    ...globalStyle.itemInRow,
    alignSelf: 'center',
  },
  ratingView1: {marginLeft: wp(4)},
  modalTxtS: {
    textAlign: 'center',
    ...globalTxt.PoppinsSemiBold(18),
    marginBottom: hp(2),
  },
  modalIconS: {
    ...globalStyle.imageSize(wp(3.5)),
    tintColor: allColor.theme,
  },

  ModalS5: {marginTop: hp(3)},
  ModalS2: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
    ...globalStyle.spaceRowItem,
  },
});
