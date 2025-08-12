import TwoButton from '@components/button/TwoButton';
import HeaderWithColor from '@components/header/HeaderWithColor';
import InputComponent from '@components/input/InputComponent';
import MultipleSelect from '@components/SelectItems/MultipleSelect';
import SingleItemSelect from '@components/SelectItems/SingleItemSelect';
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

const FilterSearch = ({onclickBack}) => {
  const [showBrand, setShowBrand] = useState(true);
  const [selectBrand, setSelectBrand] = useState('');
  const [selectService, setSelectService] = useState();
  const [showProcessor, setShowProcessor] = useState(false);
  const [selectProcessor, setSelectProcessor] = useState();
  const [showStorage, setShowStorage] = useState(false);
  const [selectStorage, setSelectStorage] = useState();
  const [showCpuCores, setShowCpuCores] = useState(false);
  const [selectCpuCores, setSelectCpuCores] = useState();
  return (
    <View style={globalStyle.globalBg}>
      <HeaderWithColor
        onpressBack={onclickBack}
        showIcons={false}
        title={'Filter'}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(10)}}>
        <View style={{paddingHorizontal: wp(4)}}>
          <View style={styles.container}>
            <Text style={globalTxt.medium()}>Category</Text>

            <View style={{marginTop: hp(1.5), flexDirection: 'row'}}>
              <View
                style={{
                  ...globalStyle.itemInCenter,
                  borderWidth: 1.3,
                  borderColor: allColor.theme,
                  borderRadius: wp(1),
                  paddingHorizontal: wp(4),
                  height: hp(4.8),
                }}>
                <CircleWithIcon
                  icon={allImage.cross}
                  styleIcon={{
                    tintColor: 'white',
                    ...globalStyle.imageSize(wp(3)),
                  }}
                  styleView={styles.styleCircle}
                />
                <Text
                  style={{color: allColor.themeTxt, ...globalTxt.medium(15)}}>
                  Laptop
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.container}>
            <TouchableOpacity
              onPress={() => setShowBrand(!showBrand)}
              style={globalStyle.spaceRowItem}>
              <Text style={globalTxt.medium()}>Brand</Text>
              <Image
                resizeMode="contain"
                source={showBrand ? allImage.down : allImage.next}
                style={globalStyle.imageSize(wp(5))}
              />
            </TouchableOpacity>
            {showBrand && (
              <MultipleSelect data={['Dell', 'Lenovo', 'Acer', 'HP', 'ASUS']} />
            )}
          </View>
          <View style={styles.container}>
            <Text style={globalTxt.medium()}>Service</Text>
            <SingleItemSelect
              data={['Cash on Delivery', 'Free Shipping']}
              onSelect={item => setSelectService(item)}
            />
          </View>
          <View style={styles.container}>
            <Text style={globalTxt.medium()}>Price</Text>
            <View style={globalStyle.spaceRowItem}>
              <InputComponent
                showTitle={false}
                placeholder="Min"
                inputStyle={{width: wp(37)}}
              />
              <Image
                resizeMode="contain"
                source={allImage.minus}
                style={globalStyle.imageSize(wp(4))}
              />
              <InputComponent
                showTitle={false}
                placeholder="Max"
                inputStyle={{width: wp(37)}}
              />
            </View>
          </View>

          <View style={styles.container}>
            <View style={globalStyle.spaceRowItem}>
              <Text style={globalTxt.medium()}>Distance</Text>
              <Text style={styles.distanceTxt}>15 KM</Text>
            </View>
            <Text style={styles.distanceTxt1}>
              Display all the item within the specified radius
            </Text>
            <View style={globalStyle.spaceMarginT}>
              <Text style={styles.distanceTxt2}>1km</Text>
              <Text style={styles.distanceTxt2}>30km</Text>
            </View>
          </View>
          <View style={styles.container}>
            <TouchableOpacity
              onPress={() => setShowProcessor(!showProcessor)}
              style={globalStyle.spaceRowItem}>
              <Text style={globalTxt.medium()}>Processor</Text>
              <Image
                resizeMode="contain"
                source={showProcessor ? allImage.down : allImage.next}
                style={globalStyle.imageSize(wp(5))}
              />
            </TouchableOpacity>
            {showProcessor && (
              <MultipleSelect data={['Dell', 'Lenovo', 'Acer', 'HP', 'ASUS']} />
            )}
          </View>

          <View style={styles.container}>
            <TouchableOpacity
              onPress={() => setShowStorage(!showStorage)}
              style={globalStyle.spaceRowItem}>
              <Text style={globalTxt.medium()}>Storage Capacity</Text>
              <Image
                resizeMode="contain"
                source={showStorage ? allImage.down : allImage.next}
                style={globalStyle.imageSize(wp(5))}
              />
            </TouchableOpacity>
            {showStorage && (
              <MultipleSelect data={['Dell', 'Lenovo', 'Acer', 'HP', 'ASUS']} />
            )}
          </View>
          <View style={styles.container}>
            <TouchableOpacity
              onPress={() => setShowCpuCores(!showCpuCores)}
              style={globalStyle.spaceRowItem}>
              <Text style={globalTxt.medium()}>CPU Cores</Text>
              <Image
                resizeMode="contain"
                source={showCpuCores ? allImage.down : allImage.next}
                style={globalStyle.imageSize(wp(5))}
              />
            </TouchableOpacity>
            {showCpuCores && (
              <MultipleSelect data={['Dell', 'Lenovo', 'Acer', 'HP', 'ASUS']} />
            )}
          </View>
        </View>
      </ScrollView>

      <View style={globalStyle.itemInBottom}>
        <View style={{backgroundColor: 'white', paddingBottom: hp(3)}}>
          <TwoButton txt2="Apply" />
        </View>
      </View>
    </View>
  );
};

export default FilterSearch;

const styles = StyleSheet.create({
  container: {paddingVertical: hp(2), ...globalStyle.bottomBorder},
  styleCircle: {
    position: 'absolute',
    backgroundColor: allColor.theme,
    ...globalStyle.itemInCenter,
    ...globalStyle.circlePanelAtWidth(wp(4.5)),
    top: hp(-1),
    right: wp(-1),
  },
  distanceTxt: {...globalTxt.medium(), color: allColor.themeTxt},
  distanceTxt1: {
    ...globalTxt.regular(12),
    color: allColor.primaryTxt,
    marginTop: hp(1),
  },
  distanceTxt2: {...globalTxt.medium(14), color: allColor.primaryTxt},
});
