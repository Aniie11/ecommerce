import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
  FlatList,
  Modal,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import HeaderWithColor from '@components/header/HeaderWithColor';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import CustomModal from '@components/customModals/CustomModal';
import SuggestedProductCard from '@components/card/SuggestedProductCard';
import PopularProductCard from '@components/card/PopularProductCard';
import FilterSearch from './FilterSearch';

const SearchItems = ({navigation}) => {
  const [sort, setSort] = useState(false);
  const [selectSortBy, setSelectSortBy] = useState(0);
  const [showFilter, setShowFilter] = useState(false);
  return (
    <View style={globalStyle.globalBg}>
      <HeaderWithColor
        showInput={true}
        showBellFlag={false}
        showCartFlag={false}
        rightImg={allImage.menuDot}
        onclickRightImg={() => navigation.navigate('Notification')}
        onpressBack={() => navigation.goBack(null)}
      />
      <View style={styles.container}>
        <TouchableOpacity
          onPress={() => setSort(true)}
          style={globalStyle.itemInRow}>
          <Text style={styles.styleTxt}>Popular</Text>
          <Image
            resizeMode="contain"
            source={allImage.sort}
            style={styles.sortImg}
          />
        </TouchableOpacity>
        <View style={globalStyle.itemInRow}>
          <TouchableOpacity onPress={() => setShowFilter(true)}>
            <Image
              resizeMode="contain"
              source={allImage.filter}
              style={[
                globalStyle.imageSize(wp(6)),
                {tintColor: allColor.primaryIcon},
              ]}
            />
            <View style={styles.styleBell1}>
              <Text style={styles.bellTxt}>2</Text>
            </View>
          </TouchableOpacity>
          <View style={styles.styleLine} />
          <TouchableOpacity>
            <Image
              resizeMode="contain"
              source={allImage.grid}
              style={globalStyle.imageSize(wp(6))}
            />
          </TouchableOpacity>
        </View>
      </View>
      <View style={globalStyle.flex1}>
        <FlatList
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: hp(2)}}
          data={[0, 1, 2, 3, 4]}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item, index}) => (
            <PopularProductCard
              onPress={() => navigation.navigate('ProductDetails')}
            />
          )}
        />
      </View>
      <CustomModal
        styleWhiteBg={{paddingHorizontal: 0}}
        showModal={sort}
        backHandler={() => setSort(false)}
        onPressView={() => setSort(false)}>
        <Text style={styles.modalTxtS}>Sort by </Text>
        {[
          'Popular',
          'Newest',
          'Price:  lowest to high',
          'Price:  highest to low',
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

      <Modal visible={showFilter} onRequestClose={() => setShowFilter(false)}>
        <View style={globalStyle.globalBg}>
          <FilterSearch onclickBack={() => setShowFilter(false)} />
        </View>
      </Modal>
    </View>
  );
};

export default SearchItems;

const styles = StyleSheet.create({
  styleBell1: {
    position: 'absolute',
    backgroundColor: 'white',
    ...globalStyle.itemInCenter,
    ...globalStyle.circlePanelAtWidth(wp(4)),
    left: wp(3),
    top: hp(-0.8),
    borderWidth: 1,
    borderColor: allColor.theme,
  },
  bellTxt: {
    ...globalTxt.semiBold(10),
    color: allColor.themeTxt,
  },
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
  container: {
    ...globalStyle.bottomBorder,
    ...globalStyle.paddingV,
    ...globalStyle.spaceRowItem,
  },
  styleTxt: {...globalTxt.medium(), color: allColor.themeTxt},
  sortImg: {
    tintColor: allColor.theme,
    ...globalStyle.imageSize(wp(6)),
    marginLeft: wp(2),
  },
  styleLine: {
    marginHorizontal: wp(3),
    borderWidth: 0.5,
    borderColor: allColor.borderColor,
    height: hp(4),
    width: 0.02,
    backgroundColor: allColor.borderColor,
  },
});
