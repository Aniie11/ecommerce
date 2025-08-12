import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle, globalTxt} from '@constants';

const SupportCard = ({
  item = {
    ticketNo: '235678',
    ticketType: 'Technical',
    message: 'Chat section cannot be opened',
    date: '26 Aug 2020',
    time: '10:00 AM',
  },
  status,
  onpressDetails,
}) => {
  return (
    <TouchableOpacity onPress={onpressDetails} style={styles.styleCard}>
      <View style={globalStyle.spaceRowItem}>
        <View style={styles.styleView1}>
          <View style={styles.styleView}>
            <Text style={globalTxt.regular(14)}>#{item.ticketNo}</Text>
          </View>
          <View style={[styles.styleView, {marginLeft: wp(3)}]}>
            <Text style={globalTxt.regular(14)}>{item.ticketType}</Text>
          </View>
        </View>

        <View style={globalStyle.itemInRow}>
          <View
            style={{
              backgroundColor: status ? allColor.secondary : allColor.red,
              ...globalStyle.circlePanelAtWidth(wp(1.8)),
            }}
          />
          <Text
            style={{
              ...globalTxt.medium(14),
              marginLeft: wp(1),
              color: status ? allColor.secondary : allColor.red,
            }}>
            {status ? 'Active' : 'Closed'}
          </Text>
        </View>
      </View>
      <Text
        style={{
          marginTop: hp(2),
          marginBottom: hp(0.5),
          ...globalTxt.regular(),
        }}>
        {item.message}
      </Text>
      <Text style={globalTxt.dateTxt}>
        {item.date}, {item.time}
      </Text>
    </TouchableOpacity>
  );
};

export default SupportCard;

const styles = StyleSheet.create({
  styleCard: {
    marginTop: hp(2),
    backgroundColor: 'white',
    marginHorizontal: wp(4),
    paddingVertical: hp(2),
    paddingHorizontal: wp(4),
    borderRadius: wp(2),
  },
  styleView: {
    borderRadius: wp(6),
    paddingHorizontal: wp(3),
    height: hp(3.5),
    ...globalStyle.styleBorder,
    ...globalStyle.itemInCenter,
  },
  styleView1: {width: wp(55), flexDirection: 'row'},
});
