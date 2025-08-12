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
import Swiper from 'react-native-swiper';
import ImageWithLoading from '@components/global/ImageWithLoading';
import ShowAll from '@components/commons/ShowAll';
import {ImageBackground} from 'react-native';
import TopProductCard from '@components/card/TopProductCard';
import AllProductCard from '@components/card/AllProductCard';
import Filter from '@screens/filter/Filter';

const Dashboard = ({navigation}) => {
  const [openFilter, setOpenFilter] = useState(false);
  return (
    <View style={globalStyle.globalBg}>
      <HeaderWithColor
        showInput={true}
        onclickRightImg={() => navigation.navigate('Notification')}
        onpressBack={() => setOpenFilter(true)}
        leftImg={allImage.filter}
        onclickSearch={() => navigation.navigate('Search')}
        onpressSideImg={() => navigation.navigate('MyCart')}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(3)}}>
        <View style={styles.swiperView}>
          <Swiper
            loop={false}
            activeDotStyle={styles.styleActiveDot1}
            dotStyle={styles.styleDot}>
            {[allImage.ad, allImage.ad, allImage.ad].map((item, index) => {
              return (
                <ImageWithLoading
                  key={index}
                  source={item}
                  style={styles.swiperImg}
                />
              );
            })}
          </Swiper>
        </View>
        <View>
          <ShowAll
            title={'Categories'}
            onPress={() => navigation.navigate('CategoryList')}
          />
          <FlatList
            contentContainerStyle={{paddingRight: wp(4)}}
            showsHorizontalScrollIndicator={false}
            horizontal={true}
            data={[1, 2, 3, 4]}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item, index}) => (
              <TouchableOpacity
                onPress={() => navigation.navigate('ProductDetails')}>
                <ImageBackground
                  source={allImage.img}
                  //  borderRadius={wp(2)}
                  style={{
                    ...globalStyle.imageSize(wp(27)),
                    marginLeft: wp(4),
                    marginTop: hp(1),
                    justifyContent: 'flex-end',
                    paddingBottom: hp(1),
                    backgroundColor: 'rgba(0,0,0, 0.2)',
                  }}>
                  <Text
                    style={{
                      color: 'white',
                      ...globalTxt.medium(14),
                      marginHorizontal: wp(3),
                    }}>
                    Women’s Fashion
                  </Text>
                </ImageBackground>
              </TouchableOpacity>
            )}
          />
        </View>

        <View>
          <View style={styles.styleT}>
            <View style={globalStyle.itemInRow}>
              <Text style={globalTxt.titleTxt}>Flash Sale</Text>
              <View style={styles.timerView}>
                <View style={styles.timerView1}>
                  <Text style={styles.timerTxt}>08</Text>
                </View>
                <View style={styles.timerView1}>
                  <Text style={styles.timerTxt}>00</Text>
                </View>
                <View style={styles.timerView1}>
                  <Text style={styles.timerTxt}>55</Text>
                </View>
              </View>
            </View>

            <TouchableOpacity>
              <Text style={globalTxt.touchableTxt}>View all</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.swiperView}>
            <Swiper
              loop={false}
              activeDotStyle={styles.styleActiveDot1}
              dotStyle={styles.styleDot}>
              {[allImage.ad, allImage.ad, allImage.ad].map((item, index) => {
                return (
                  <ImageWithLoading
                    key={index}
                    source={item}
                    style={styles.swiperImg}
                  />
                );
              })}
            </Swiper>
          </View>
        </View>
        <View>
          <ShowAll title={'Top Products'} />
          <FlatList
            contentContainerStyle={{paddingRight: wp(4)}}
            showsHorizontalScrollIndicator={false}
            horizontal={true}
            data={[1, 2, 3, 4]}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item, index}) => <TopProductCard />}
          />
        </View>
        <View>
          <ShowAll title={'Trendy'} />
          <FlatList
            contentContainerStyle={{paddingRight: wp(4)}}
            showsHorizontalScrollIndicator={false}
            horizontal={true}
            data={[1, 2, 3, 4]}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item, index}) => <TopProductCard />}
          />
        </View>
        <View>
          <Text style={styles.styleTxt}>ALL</Text>
          <View style={{paddingHorizontal: wp(4)}}>
            <FlatList
              numColumns={2}
              showsVerticalScrollIndicator={false}
              data={[1, 2, 3, 4]}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({item, index}) => (
                <AllProductCard
                  onPress={() => navigation.navigate('ProductDetails')}
                  styleView={{marginLeft: index % 2 === 1 ? wp(4) : wp(0)}}
                />
              )}
            />
          </View>
        </View>
      </ScrollView>
      <Modal
        animationType="slide"
        transparent={true}
        visible={openFilter}
        onRequestClose={() => setOpenFilter(false)}>
        <View style={{flex: 1, backgroundColor: 'rgba(0,0,0,0.1)'}}>
          <Filter onclickClose={() => setOpenFilter(false)} />
        </View>
      </Modal>
    </View>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  swiperView: {height: hp(20), marginTop: hp(2)},
  swiperImg: {
    height: hp(18),
    width: wp(92),
    borderRadius: wp(5),
  },
  styleDot: {
    ...globalStyle.circlePanelAtWidth(wp(2)),
    backgroundColor: allColor.neutral,
  },
  styleActiveDot1: {
    height: wp(1.5),
    width: wp(8),
    borderRadius: wp(3),
    backgroundColor: 'white',
  },
  styleT: {
    ...globalStyle.spaceRowItem,
    paddingHorizontal: wp(4),
    marginTop: hp(2.5),
  },
  timerView: {
    marginLeft: wp(3),
    ...globalStyle.spaceRowItem,
    width: wp(25),
  },
  timerView1: {
    ...globalStyle.square(wp(7), wp(1)),
    backgroundColor: allColor.theme,
    ...globalStyle.itemInCenter,
  },
  timerTxt: {color: 'white', ...globalTxt.regular()},
  styleTxt: {
    marginLeft: wp(4),
    ...globalTxt.titleTxt,
    marginTop: hp(2),
  },
});
