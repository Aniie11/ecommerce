import {showMessage, hideMessage} from 'react-native-flash-message';

export const CustomAlert = (message, type = 'danger') => {
  showMessage({
    message: message,
    type: type,
    autoHide: true,
    duration: 3000,
  });
};
