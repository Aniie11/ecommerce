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
import CircleWithIcon from '@components/viewStyle/CircleWithIcon';
import CustomButton from '@components/button/CustomButton';
import Swiper from 'react-native-swiper';
import ImageWithLoading from '@components/global/ImageWithLoading';
import SuggestedProductCard from '@components/card/SuggestedProductCard';
import RatingCard from '@components/card/RatingCard';
import QueAnsCard from '@components/card/QueAnsCard';
import {Rating} from 'react-native-ratings';
import CustomModal from '@components/customModals/CustomModal';

const specificationList = [
  {
    title: 'Brand',
    spec: 'HP',
  },
  {
    title: 'Display Size',
    spec: '14 Inch',
  },
  {
    title: 'CPU Cores',
    spec: 'Octa Core',
  },
  {
    title: 'RAM',
    spec: '8GB',
  },
  {
    title: 'Storage',
    spec: '256GB SSD',
  },
  {
    title: 'Processor',
    spec: 'Intel Core i3',
  },
  {
    title: 'Generation',
    spec: '10th Gen',
  },
  {
    title: 'Model',
    spec: 'HP-14',
  },
];

const ProductDetails = ({navigation}) => {
  const [addCartModal, setAddCartModal] = useState(false);
  const [buyNowModal, setBuyNowModal] = useState(false);
  const [selectColor, setSelectColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectCategory, setSelectCategory] = useState('Overview');
  const [showPopup, setShowPopup] = useState(false);
  const [showSpecificationModal, setShowSpecificationModal] = useState(false);

  return (
    <View style={globalStyle.secondarybg}>
      <HeaderWithColor
        showInput={true}
        showBellFlag={false}
        showCartFlag={false}
        rightImg={allImage.menuDot}
        onclickSearch={() => navigation.navigate('Search')}
      />
      <View style={globalStyle.flex1}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: hp(15)}}>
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
          <View style={styles.descriptionView}>
            <Text style={globalTxt.normalTxt}>
              HP 14 Intel Core i3 11th Gen 4GB DDR4 256GB Nvme (1920x1080) Full
              HD IPS Display
            </Text>

            <View style={styles.rowView}>
              <View>
                <Text style={styles.priceTxt}>$635</Text>
                <View style={globalStyle.itemInRow}>
                  <Text style={styles.priceTxt1}>$705</Text>
                  <Text style={styles.percentTxt}>-11%</Text>
                </View>
                <View style={styles.rowView1}>
                  <Text style={globalTxt.normalTxt}>4</Text>
                  <Rating
                    type="star"
                    style={{marginLeft: wp(2)}}
                    ratingCount={5}
                    imageSize={wp(5)}
                  />
                </View>
              </View>

              <View style={globalStyle.itemInRow}>
                <CircleWithIcon
                  styleView={globalStyle.circlePanelAtWidth(wp(8))}
                  icon={allImage.share}
                />
                <CircleWithIcon
                  styleView={styles.circleView}
                  icon={allImage.heart}
                  styleIcon={{...globalStyle.imageSize(wp(6))}}
                />
              </View>
            </View>
          </View>

          <View style={styles.container}>
            <View style={styles.borderView}>
              <ScrollView
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{paddingRight: wp(4)}}>
                {[
                  'Overview',
                  'Rating',
                  'Product Details',
                  'Recommendations',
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
                          selectCategory === item
                            ? 'white'
                            : allColor.primaryTxt,
                        ...globalTxt.medium(14),
                      }}>
                      {item}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
            {selectCategory === 'Overview' && (
              <View>
                <View style={styles.container1}>
                  <TouchableOpacity
                    onPress={() => setShowSpecificationModal(true)}
                    style={styles.flexView}>
                    <Text style={globalTxt.normalTxt}>Specifications</Text>
                    <Text style={styles.styleTxt}>
                      Brand, Display Size, Operating System
                    </Text>
                  </TouchableOpacity>
                  <Image
                    resizeMode="contain"
                    source={allImage.next}
                    style={globalStyle.imageSize(wp(5.5))}
                  />
                </View>

                <View style={styles.container1}>
                  <TouchableOpacity style={styles.flexView}>
                    <Text style={globalTxt.normalTxt}>Delivery</Text>
                    <Text style={styles.locationTxt}>Bagmati Bhaktapur</Text>
                    <Text style={styles.styleTxt}>Home Delivery</Text>
                  </TouchableOpacity>
                  <Image
                    resizeMode="contain"
                    source={allImage.next}
                    style={globalStyle.imageSize(wp(5.5))}
                  />
                </View>

                <View style={styles.container1}>
                  <View style={styles.flexView}>
                    <Text style={globalTxt.normalTxt}>Service</Text>
                    <View style={styles.rowView2}>
                      <View style={styles.dotCircle} />
                      <View style={{marginLeft: wp(3)}}>
                        <Text style={globalTxt.regular(14)}>
                          7 Days Returns
                        </Text>
                        <Text
                          style={[
                            globalTxt.regular(14),
                            {color: allColor.dateColor},
                          ]}>
                          Change of mind is not applicable
                        </Text>
                      </View>
                    </View>
                  </View>
                  <Image
                    resizeMode="contain"
                    source={allImage.next}
                    style={globalStyle.imageSize(wp(5.5))}
                  />
                </View>
              </View>
            )}

            {selectCategory === 'Rating' && (
              <View style={styles.detailsView}>
                <View style={styles.styleT}>
                  <Text style={globalTxt.PopinsRegular()}>
                    Review & Ratings (3)
                  </Text>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('Ratings')}>
                    <Text style={globalTxt.touchableTxt}>View all</Text>
                  </TouchableOpacity>
                </View>

                <RatingCard styleMain={styles.padding} />
                <View>
                  <View style={styles.styleT}>
                    <Text style={globalTxt.PopinsRegular()}>
                      Questions & Answers
                    </Text>
                    <TouchableOpacity
                      onPress={() => navigation.navigate('QuestionsAns')}>
                      <Text style={globalTxt.touchableTxt}>View all</Text>
                    </TouchableOpacity>
                  </View>
                  <QueAnsCard styleMain={styles.padding} />
                  <Text style={styles.askTxt}>Ask Questions</Text>
                </View>
              </View>
            )}

            {selectCategory === 'Product Details' && (
              <View style={styles.detailsView}>
                <View style={styles.detailsView1}>
                  <Text style={styles.detailTitle}>Highlights</Text>
                </View>

                {[1, 2, 3, 4].map((item, index) => (
                  <View key={index} style={styles.detailsView2}>
                    <View style={styles.dotCircle1} />
                    <Text style={globalTxt.PopinsRegular(14)}>Brand:HP</Text>
                  </View>
                ))}
                <View style={styles.detailsView1}>
                  <Text style={styles.detailTitle}>Description</Text>
                </View>
                <Text style={styles.detailTxt}>
                  HP 14 Intel Core i3 11th Gen 4GB DDR4 256GB Nvme (1920x1080)
                  Full HD IPS Display
                </Text>
              </View>
            )}

            {selectCategory === 'Recommendations' && (
              <View style={styles.detailsView}>
                <Text style={styles.styleTxt1}>You may also like</Text>
                <FlatList
                  numColumns={2}
                  showsVerticalScrollIndicator={false}
                  data={[1, 2, 3, 4]}
                  keyExtractor={(item, index) => index.toString()}
                  renderItem={({item, index}) => (
                    <SuggestedProductCard
                      styleView={{marginLeft: index % 2 === 1 ? wp(4) : wp(0)}}
                    />
                  )}
                />
              </View>
            )}
          </View>
        </ScrollView>
      </View>

      <View style={styles.bottomView}>
        {showPopup && (
          <View style={styles.popView}>
            <Text style={styles.popTxt}>Added to cart successfully!</Text>
            <Text
              onPress={() => navigation.navigate('MyCart')}
              style={styles.popTxt1}>
              Go to Cart
            </Text>
          </View>
        )}
        <View style={styles.bottomView1}>
          <View style={globalStyle.itemInRow}>
            <TouchableOpacity onPress={() => navigation.navigate('ChatScreen')}>
              <Image
                resizeMode="contain"
                source={allImage.chat2}
                style={styles.chatIcon}
              />
              <Text style={globalTxt.regular(14)}>Chat</Text>
            </TouchableOpacity>

            <View style={styles.styleLine} />

            <CustomButton
              onPress={() => setAddCartModal(true)}
              styleBtn={styles.cartBtn}
              text="Add to Cart"
              btnTxt={{color: allColor.theme}}
            />
            <CustomButton
              onPress={() => setBuyNowModal(true)}
              styleBtn={styles.buyBtn}
              text="Buy Now"
            />
          </View>
        </View>
      </View>

      <Modal
        animationType="fade"
        transparent={true}
        visible={addCartModal}
        onRequestClose={() => setAddCartModal(false)}>
        <View style={styles.modalView}>
          <View style={styles.modalView1}>
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{paddingBottom: hp(3)}}>
              <View style={styles.modalView2}>
                <View style={{flexDirection: 'row'}}>
                  <Image
                    resizeMode="contain"
                    source={allImage.img}
                    style={globalStyle.square(wp(25), wp(3))}
                  />
                  <View style={styles.view}>
                    <Text style={globalTxt.regular(12)}>
                      HP 14 Intel Core i3 11th Gen 4GB DDR4 256GB Nvme
                      (1920x1080) Full HD IPS...
                    </Text>
                    <Text style={styles.famTxt}>HP, Color Family: Silver</Text>
                    <Text style={styles.offerPrice}>$635</Text>
                    <View style={globalStyle.itemInRow}>
                      <Text style={styles.totalPrice}>$700</Text>
                      <Text style={styles.disPercent}>- 11%</Text>
                    </View>
                  </View>
                </View>
              </View>
              <View style={styles.modalView2}>
                <Text style={globalTxt.regular()}>Color Family</Text>
                <View style={styles.colorView}>
                  {[
                    allColor.SecondaryBg,
                    'black',
                    allColor.theme,
                    allColor.rating,
                  ].map((item, index) => (
                    <TouchableOpacity
                      onPress={() => setSelectColor(index)}
                      key={index}
                      style={[
                        styles.colorCircle,
                        {
                          borderWidth: selectColor === index ? 1.5 : 0,
                        },
                      ]}>
                      <View
                        style={[styles.colorCircle1, {backgroundColor: item}]}
                      />
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.quantityView}>
                <Text style={globalTxt.regular()}>Quantity</Text>
                <View style={globalStyle.itemInRow}>
                  <TouchableOpacity onPress={() => setQuantity(quantity - 1)}>
                    <Image
                      resizeMode="contain"
                      source={allImage.minus}
                      style={globalStyle.imageSize(wp(4))}
                    />
                  </TouchableOpacity>

                  <View style={styles.quantityView1}>
                    <Text style={styles.quantityTxt}>{quantity}</Text>
                  </View>
                  <TouchableOpacity onPress={() => setQuantity(quantity + 1)}>
                    <Image
                      resizeMode="contain"
                      source={allImage.add}
                      style={globalStyle.imageSize(wp(5))}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            </ScrollView>
            <View>
              <CustomButton
                onPress={() => {
                  setAddCartModal(false);
                  setShowPopup(true);
                }}
                text={'Add to Cart'}
              />
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="fade"
        transparent={true}
        visible={buyNowModal}
        onRequestClose={() => setBuyNowModal(false)}>
        <View style={styles.modalView}>
          <View style={styles.modalView1}>
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{paddingBottom: hp(3)}}>
              <View style={styles.modalView2}>
                <View style={{flexDirection: 'row'}}>
                  <Image
                    resizeMode="contain"
                    source={allImage.img}
                    style={globalStyle.square(wp(25), wp(3))}
                  />
                  <View style={styles.view}>
                    <Text style={globalTxt.regular(12)}>
                      HP 14 Intel Core i3 11th Gen 4GB DDR4 256GB Nvme
                      (1920x1080) Full HD IPS...
                    </Text>
                    <Text style={styles.famTxt}>HP, Color Family: Silver</Text>
                    <Text style={styles.offerPrice}>$635</Text>
                    <View style={globalStyle.itemInRow}>
                      <Text style={styles.totalPrice}>$700</Text>
                      <Text style={styles.disPercent}>- 11%</Text>
                    </View>
                  </View>
                </View>
              </View>
              <View style={styles.modalView2}>
                <Text style={globalTxt.regular()}>Color Family</Text>
                <View style={styles.colorView}>
                  {[
                    allColor.SecondaryBg,
                    'black',
                    allColor.theme,
                    allColor.rating,
                  ].map((item, index) => (
                    <TouchableOpacity
                      onPress={() => setSelectColor(index)}
                      key={index}
                      style={[
                        styles.colorCircle,
                        {
                          borderWidth: selectColor === index ? 1.5 : 0,
                        },
                      ]}>
                      <View
                        style={[styles.colorCircle1, {backgroundColor: item}]}
                      />
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.quantityView}>
                <Text style={globalTxt.regular()}>Quantity</Text>
                <View style={globalStyle.itemInRow}>
                  <TouchableOpacity onPress={() => setQuantity(quantity - 1)}>
                    <Image
                      resizeMode="contain"
                      source={allImage.minus}
                      style={globalStyle.imageSize(wp(4))}
                    />
                  </TouchableOpacity>

                  <View style={styles.quantityView1}>
                    <Text style={styles.quantityTxt}>{quantity}</Text>
                  </View>
                  <TouchableOpacity onPress={() => setQuantity(quantity + 1)}>
                    <Image
                      resizeMode="contain"
                      source={allImage.add}
                      style={globalStyle.imageSize(wp(5))}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            </ScrollView>
            <View>
              <CustomButton
                onPress={() => {
                  setBuyNowModal(false);
                  navigation.navigate('Checkout');
                }}
                text={'Buy Now'}
              />
            </View>
          </View>
        </View>
      </Modal>
      <CustomModal
        styleWhiteBg={{height: hp(60)}}
        showModal={showSpecificationModal}
        backHandler={() => setShowSpecificationModal(false)}
        onPressView={() => setShowSpecificationModal(false)}>
        <View>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{paddingBottom: hp(3)}}>
            <Text
              style={{textAlign: 'center', ...globalTxt.PoppinsSemiBold(18)}}>
              Specification
            </Text>
            <View>
              {specificationList.map((item, index) => (
                <View key={index} style={{marginTop: hp(2)}}>
                  <Text style={globalTxt.PoppinsMedium()}>{item.title}</Text>
                  <View style={styles.rowView2}>
                    <View style={styles.dotCircle} />
                    <View style={{marginLeft: wp(3)}}>
                      <Text
                        style={{
                          color: allColor.dateColor,
                          ...globalTxt.PoppinsMedium(),
                        }}>
                        {item.spec}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>
      </CustomModal>
    </View>
  );
};

export default ProductDetails;

const styles = StyleSheet.create({
  swiperView: {height: hp(30), width: wp(100)},
  swiperImg: {
    height: hp(30),
    width: wp(100),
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
  descriptionView: {
    backgroundColor: 'white',
    ...globalStyle.paddingV,
    borderBottomRightRadius: wp(6),
    borderBottomLeftRadius: wp(6),
  },
  rowView: {flexDirection: 'row', justifyContent: 'space-between'},
  priceTxt: {
    color: allColor.primaryPriceColor,
    ...globalTxt.medium(24),
    marginTop: hp(2),
  },
  priceTxt1: {
    ...globalTxt.regular(14),
    color: allColor.secondaryPriceColor,
    textDecorationLine: 'line-through',
  },
  percentTxt: {
    marginLeft: wp(4),
    ...globalTxt.regular(14),
    color: allColor.primaryTxt,
  },
  rowView1: {marginTop: hp(1), ...globalStyle.itemInRow},
  container: {
    marginTop: hp(1),
    backgroundColor: 'white',
    borderTopLeftRadius: wp(6),
    borderTopRightRadius: wp(6),
  },
  container1: {
    ...globalStyle.paddingV,
    ...globalStyle.bottomBorder,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  flexView: {flex: 0.9},
  styleTxt: {
    color: allColor.neutralTxt,
    ...globalTxt.regular(14),
    marginTop: hp(1),
  },
  locationTxt: {
    ...globalTxt.regular(14),
    color: allColor.theme,
    marginTop: hp(1),
  },
  rowView2: {
    flexDirection: 'row',
    marginTop: hp(1),
  },
  dotCircle: {
    ...globalStyle.circlePanelAtWidth(wp(1.5)),
    backgroundColor: allColor.neutral,
    marginTop: hp(1),
  },

  bottomView: {justifyContent: 'flex-end'},
  bottomView1: {
    backgroundColor: 'white',
    paddingVertical: hp(4),
    paddingHorizontal: wp(4),
  },
  chatIcon: {
    tintColor: allColor.theme,
    ...globalStyle.imageSize(wp(6)),
  },
  styleLine: {
    height: hp(5),
    width: wp(0.2),
    borderWidth: 1,
    backgroundColor: allColor.borderColor,
    borderColor: allColor.borderColor,
    marginHorizontal: wp(4),
  },
  cartBtn: {
    width: wp(36),
    height: hp(6),
    borderWidth: 1,
    borderColor: allColor.btnColor,
    backgroundColor: 'white',
    borderRadius: wp(1),
  },
  buyBtn: {
    width: wp(36),
    height: hp(6),
    marginLeft: wp(4),
    borderRadius: wp(1),
  },
  modalView: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalView1: {
    backgroundColor: 'white',
    minHeight: hp(50),
    width: wp(100),
    borderTopLeftRadius: wp(4),
    borderTopRightRadius: wp(4),
    ...globalStyle.paddingV,
  },
  modalView2: {paddingVertical: hp(2.5), ...globalStyle.bottomBorder},
  famTxt: {
    color: allColor.primaryTxt,
    ...globalTxt.regular(12),
    marginTop: hp(0.5),
  },
  view: {flex: 1, marginLeft: wp(4)},
  offerPrice: {
    color: allColor.primaryPriceColor,
    ...globalTxt.medium(18),
  },
  totalPrice: {
    ...globalTxt.regular(14),
    color: allColor.secondaryPriceColor,
    textDecorationLine: 'line-through',
  },
  disPercent: {
    marginLeft: wp(4),
    ...globalTxt.regular(14),
    color: allColor.primaryTxt,
  },
  colorView: {flexDirection: 'row', marginTop: hp(2)},
  colorCircle: {
    marginRight: wp(4),
    ...globalStyle.circlePanelAtWidth(wp(10)),
    borderColor: allColor.theme,
    ...globalStyle.itemInCenter,
  },
  colorCircle1: {
    ...globalStyle.circlePanelAtWidth(wp(7)),
  },
  quantityView: {
    paddingVertical: hp(2.5),
    ...globalStyle.bottomBorder,
    ...globalStyle.spaceRowItem,
  },
  quantityView1: {
    backgroundColor: allColor.theme,
    borderRadius: wp(5),
    height: hp(3.5),
    ...globalStyle.itemInCenter,
    paddingHorizontal: wp(4),
    marginHorizontal: wp(2),
  },
  quantityTxt: {color: 'white', ...globalTxt.medium(14)},
  listView: {
    ...globalStyle.itemInCenter,
    borderRadius: wp(6),
    height: hp(4.5),
    paddingHorizontal: wp(4),
    marginLeft: wp(4),
  },
  detailsView: {paddingHorizontal: wp(4), paddingBottom: hp(2)},
  detailsView1: {
    ...globalStyle.bottomBorder,
    paddingBottom: hp(1),
    paddingTop: hp(2),
  },
  detailTitle: {
    color: allColor.primaryTxt,
    ...globalTxt.PopinsRegular(16),
  },
  detailsView2: {flexDirection: 'row', marginTop: hp(1.5)},
  dotCircle1: {
    ...globalStyle.circlePanelAtWidth(wp(1.5)),
    backgroundColor: 'black',
    marginRight: wp(2),
    marginTop: hp(1),
  },
  detailTxt: {marginTop: hp(2), ...globalTxt.PopinsRegular(14)},
  styleT: {
    ...globalStyle.spaceRowItem,
    marginTop: hp(2),
  },
  askTxt: {
    color: allColor.lightRedish,
    ...globalTxt.PoppinsMedium(),
    marginTop: hp(2),
    textAlign: 'center',
  },
  padding: {paddingHorizontal: 0},
  circleView: {
    ...globalStyle.circlePanelAtWidth(wp(8)),
    marginLeft: wp(4),
  },
  borderView: {
    flexDirection: 'row',
    paddingVertical: hp(2),
    ...globalStyle.bottomBorder,
  },
  styleTxt1: {
    ...globalTxt.PoppinsMedium(18),
    textAlign: 'center',
    marginTop: hp(2),
  },
  popView: {
    backgroundColor: 'black',
    ...globalStyle.paddingV,
    ...globalStyle.spaceRowItem,
  },
  popTxt: {color: 'white', ...globalTxt.regular(14)},
  popTxt1: {color: '#2F80ED', ...globalTxt.medium(14)},
});
