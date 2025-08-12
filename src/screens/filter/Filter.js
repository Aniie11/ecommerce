import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import React, {useState} from 'react';
import HeaderWithColor from '@components/header/HeaderWithColor';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';

import MultipleSelect from '@components/SelectItems/MultipleSelect';
import SingleItemSelect from '@components/SelectItems/SingleItemSelect';
import InputComponent from '@components/input/InputComponent';
import TwoButton from '@components/button/TwoButton';

const Filter = ({onclickClose}) => {
  const [showCategories, setShowCategories] = useState(false);
  const [showSubCategories, setShowSubCategories] = useState(false);
  const [showBrands, setShowBrands] = useState(false);
  const [selectService, setSelectService] = useState(false);
  const [selectLocation, setSelectLocation] = useState(false);
  return (
    <View
      style={{
        backgroundColor: 'white',
        flex: 1,
        width: wp(92),
        // paddingHorizontal: wp(4),
      }}>
      <HeaderWithColor
        onpressBack={onclickClose}
        showIcons={false}
        title={'Filter'}
        style={{width: wp(92)}}
        leftImg={allImage.cross}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(3)}}>
        <View style={{paddingHorizontal: wp(4)}}>
          <View style={styles.container}>
            <TouchableOpacity
              onPress={() => setShowCategories(!showCategories)}
              style={globalStyle.spaceRowItem}>
              <Text style={globalTxt.medium()}>Categories</Text>
              <Image
                resizeMode="contain"
                source={showCategories ? allImage.down : allImage.next}
                style={globalStyle.imageSize(wp(5))}
              />
            </TouchableOpacity>
            {showCategories && (
              <MultipleSelect
                data={[
                  'All',
                  'Electronic & Appliances',
                  'Men’s Fashion',
                  'Women’s Fashion',
                ]}
              />
            )}
          </View>
          <View style={styles.container}>
            <TouchableOpacity
              onPress={() => setShowSubCategories(!showSubCategories)}
              style={globalStyle.spaceRowItem}>
              <Text style={globalTxt.medium()}>Sub Categories</Text>
              <Image
                resizeMode="contain"
                source={showSubCategories ? allImage.down : allImage.next}
                style={globalStyle.imageSize(wp(5))}
              />
            </TouchableOpacity>
            {showSubCategories && (
              <MultipleSelect
                data={[
                  'All',
                  'Electronic & Appliances',
                  'Men’s Fashion',
                  'Women’s Fashion',
                ]}
              />
            )}
          </View>
          <View style={styles.container}>
            <TouchableOpacity
              onPress={() => setShowBrands(!showBrands)}
              style={globalStyle.spaceRowItem}>
              <Text style={globalTxt.medium()}>Brands</Text>
              <Image
                resizeMode="contain"
                source={showBrands ? allImage.down : allImage.next}
                style={globalStyle.imageSize(wp(5))}
              />
            </TouchableOpacity>
            {showBrands && (
              <MultipleSelect
                data={[
                  'All',
                  'Electronic & Appliances',
                  'Men’s Fashion',
                  'Women’s Fashion',
                ]}
              />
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
            <Text style={globalTxt.medium()}>Location</Text>
            <SingleItemSelect
              data={['Nepal', 'India', 'China']}
              onSelect={item => setSelectLocation(item)}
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
        </View>
      </ScrollView>

      <View>
        <TwoButton
          BtnStyle1={{width: wp(40)}}
          BtnStyle2={{width: wp(40)}}
          txt2="Apply"
        />
      </View>
    </View>
  );
};

export default Filter;

const styles = StyleSheet.create({
  container: {paddingVertical: hp(2), ...globalStyle.bottomBorder},
  distanceTxt: {...globalTxt.medium(), color: allColor.themeTxt},
  distanceTxt1: {
    ...globalTxt.regular(12),
    color: allColor.primaryTxt,
    marginTop: hp(1),
  },
  distanceTxt2: {...globalTxt.medium(14), color: allColor.primaryTxt},
});
