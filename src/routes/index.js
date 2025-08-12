import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import Onboarding from '@screens/onBoarding/Onboarding';
import Login from '@screens/login/Login';
import RegisterDetails from '@screens/register/registerDetails/RegisterDetails';
import Verification from '@screens/register/verification/Verification';
import ForgotPw from '@screens/forgotPassword/forgotPw/ForgotPw';
import Otp from '@screens/forgotPassword/otp/Otp';
import ResetPassword from '@screens/forgotPassword/resetPassword/ResetPassword';
import TabRoutes from './Tabroutes';
import ChatScreen from '@screens/messageTab/chatScreen/ChatScreen';
import MyProfile from '@screens/accountTab/myProfile/MyProfile';
import MyOrder from '@screens/accountTab/myOrder/MyOrder';
import MyReviews from '@screens/accountTab/myReviews/MyReviews';
import SavedCards from '@screens/accountTab/savedCards/SavedCards';
import ChangePassword from '@screens/accountTab/changePassword/ChangePassword';
import Address from '@screens/accountTab/address/Address';
import MessageSettings from '@screens/accountTab/messageSettings/MessageSettings';
import Help from '@screens/accountTab/help/Help';
import Faq from '@screens/accountTab/faq/Faq';
import Support from '@screens/accountTab/support/Support';
import Policies from '@screens/accountTab/policies/Policies';
import TermsConditions from '@screens/accountTab/termsConditions/TermsConditions';
import PrivacyPolicy from '@screens/accountTab/privacyPolicy/PrivacyPolicy';
import Notification from '@screens/Notification/Notification';
import EditProfile from '@screens/accountTab/editProfile/EditProfile';
import ProductDetails from '@screens/home/productDetails/ProductDetails';
import CategoryList from '@screens/home/categoryList/CategoryList';
import MyCart from '@screens/home/myCart/MyCart';
import Checkout from '@screens/home/checkout/Checkout';
import Ratings from '@screens/home/ratings&reviews/Ratings';
import QuestionsAns from '@screens/home/questionAns/QuestionsAns';
import Search from '@screens/home/search/Search';
import SearchItems from '@screens/home/searchItems/SearchItems';
import CheckoutDetails from '@screens/home/checkoutDetails/CheckoutDetails';
import PaymentDetails from '@screens/home/paymentDetails/PaymentDetails';
import OrderDetails from '@screens/home/orderDetails/OrderDetails';
import CancellationReq from '@screens/home/cancellationRequest/CancellationReq';
import CancellationDetails from '@screens/home/cancellationDetails/CancellationDetails';
import TrackPackage from '@screens/accountTab/trackPackage/TrackPackage';
import DeliveryDetails from '@screens/accountTab/deliveryDetails/DeliveryDetails';
import WriteReview from '@screens/accountTab/writeReview/WriteReview';
import ShipOrderDetails from '@screens/accountTab/shipOrderDetails/ShipOrderDetails';

const Stack = createStackNavigator();

const MyStack = () => {
  return (
    <Stack.Navigator
      screenOptions={({route, navigation}) => ({headerShown: false})}
      //   initialRouteName="TabRoutes"
    >
      <Stack.Screen name="Onboarding" component={Onboarding} />
      <Stack.Screen name="Login" component={Login} />

      {/* REGISTER Screens*/}
      <Stack.Screen name="RegisterDetails" component={RegisterDetails} />
      <Stack.Screen name="Verification" component={Verification} />

      {/* FORGOTPW Screens*/}
      <Stack.Screen name="ForgotPw" component={ForgotPw} />
      <Stack.Screen name="Otp" component={Otp} />
      <Stack.Screen name="ResetPassword" component={ResetPassword} />

      <Stack.Screen name="TabRoutes" component={TabRoutes} />

      <Stack.Screen name="Notification" component={Notification} />

      {/* HOME Screens*/}
      <Stack.Screen name="CategoryList" component={CategoryList} />
      <Stack.Screen name="ProductDetails" component={ProductDetails} />
      <Stack.Screen name="Ratings" component={Ratings} />
      <Stack.Screen name="QuestionsAns" component={QuestionsAns} />
      <Stack.Screen name="MyCart" component={MyCart} />
      <Stack.Screen name="Checkout" component={Checkout} />
      <Stack.Screen name="CheckoutDetails" component={CheckoutDetails} />
      <Stack.Screen name="PaymentDetails" component={PaymentDetails} />
      <Stack.Screen name="OrderDetails" component={OrderDetails} />
      <Stack.Screen name="CancellationReq" component={CancellationReq} />
      <Stack.Screen
        name="CancellationDetails"
        component={CancellationDetails}
      />

      <Stack.Screen name="Search" component={Search} />
      <Stack.Screen name="SearchItems" component={SearchItems} />

      {/* CHAT Screens*/}
      <Stack.Screen name="ChatScreen" component={ChatScreen} />

      {/* MYACCOUNT Screens*/}
      <Stack.Screen name="MyProfile" component={MyProfile} />
      <Stack.Screen name="EditProfile" component={EditProfile} />
      <Stack.Screen name="MyOrder" component={MyOrder} />
      <Stack.Screen name="ShipOrderDetails" component={ShipOrderDetails} />
      <Stack.Screen name="TrackPackage" component={TrackPackage} />
      <Stack.Screen name="DeliveryDetails" component={DeliveryDetails} />
      <Stack.Screen name="MyReviews" component={MyReviews} />
      <Stack.Screen name="WriteReview" component={WriteReview} />
      <Stack.Screen name="SavedCards" component={SavedCards} />
      <Stack.Screen name="ChangePassword" component={ChangePassword} />
      <Stack.Screen name="Address" component={Address} />
      <Stack.Screen name="MessageSettings" component={MessageSettings} />
      <Stack.Screen name="Help" component={Help} />
      <Stack.Screen name="Faq" component={Faq} />
      <Stack.Screen name="Support" component={Support} />
      <Stack.Screen name="Policies" component={Policies} />
      <Stack.Screen name="TermsConditions" component={TermsConditions} />
      <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
    </Stack.Navigator>
  );
};

export default MyStack;
