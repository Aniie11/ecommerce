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

const allProducts = [
  {
    image: allImage.img,
    title: 'Iphone 11 pro',
  },
  {
    image: allImage.img,
    title: 'Men Shoe',
  },
  {
    image: allImage.img,
    title: 'T-Shirt',
  },
  {
    image: allImage.img,
    title: 'Jacket',
  },
  {
    image: allImage.img,
    title: 'Puzzle',
  },
  {
    image: allImage.img,
    title: 'Cereal',
  },
];
const CategoryList = ({navigation}) => {
  const [selectCategory, setSelectCategory] = useState('All');
  const [selectElectronics, setSelectElectronics] = useState(false);
  return (
    <View style={globalStyle.globalBg}>
      <HeaderWithColor
        onclickRightImg={() => navigation.navigate('Notification')}
        onpressBack={() => navigation.goBack(null)}
        title="Categories"
      />

      <View style={styles.container}>
        <ScrollView
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{paddingRight: wp(4)}}>
          {[
            'All',
            'Electronics & Appliances',
            'TV & Home Appliances',
            'Men Fashion',
          ].map((item, index) => (
            <TouchableOpacity
              onPress={() => setSelectCategory(item)}
              key={index}
              style={[
                styles.listView,
                {
                  backgroundColor:
                    selectCategory === item
                      ? allColor.theme
                      : allColor.SecondaryBg,
                },
              ]}>
              <Text
                style={{
                  color:
                    selectCategory === item ? 'white' : allColor.primaryTxt,
                  ...globalTxt.medium(14),
                }}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {selectCategory === 'All' && (
        <View style={styles.container1}>
          <FlatList
            numColumns={3}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{paddingBottom: hp(2)}}
            data={allProducts}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item, index}) => (
              <TouchableOpacity
                onPress={() => navigation.navigate('ProductDetails')}
                style={styles.productView}>
                <Image
                  resizeMode="contain"
                  source={item.image}
                  style={globalStyle.square(wp(28), wp(3))}
                />
                <Text style={styles.title}>{item.title}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}

      {selectCategory === 'Electronics & Appliances' && (
        <View style={{marginTop: hp(2)}}>
          <TouchableOpacity
            onPress={() => setSelectElectronics(!selectElectronics)}
            style={{
              paddingVertical: hp(2),
              paddingHorizontal: wp(4),
              ...globalStyle.spaceRowItem,
              borderColor: allColor.borderColor,
              borderBottomWidth: selectElectronics ? 0 : 1,
            }}>
            <Text style={globalTxt.regular()}>Mobiles</Text>
            <Image
              resizeMode="contain"
              source={selectElectronics ? allImage.up : allImage.down}
              style={globalStyle.imageSize(wp(5))}
            />
          </TouchableOpacity>
          {selectElectronics && (
            <FlatList
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{paddingBottom: hp(2)}}
              data={[0, 1, 2, 3, 4]}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({item, index}) => (
                <View style={{marginLeft: wp(4), marginTop: hp(2)}}>
                  <Image
                    resizeMode="contain"
                    source={allImage.img}
                    style={globalStyle.square(wp(28), wp(3))}
                  />
                  <Text style={styles.title}>Iphone 11 pro</Text>
                </View>
              )}
            />
          )}
        </View>
      )}
    </View>
  );
};

export default CategoryList;

const styles = StyleSheet.create({
  container: {flexDirection: 'row', marginTop: hp(2)},
  listView: {
    ...globalStyle.itemInCenter,
    borderRadius: wp(6),
    height: hp(4.5),
    paddingHorizontal: wp(4),
    marginLeft: wp(4),
  },
  container1: {flex: 1, paddingHorizontal: wp(4)},
  productView: {
    //borderWidth: 1,
    marginTop: hp(2.5),
    width: wp(92) / 3,
    ...globalStyle.itemInCenter,
  },
  title: {
    textAlign: 'center',
    ...globalTxt.normalTxt,
    marginTop: hp(1),
  },
});
