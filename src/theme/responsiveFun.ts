import { StatusBar, PixelRatio, Dimensions, Platform } from 'react-native';
import DeviceInfo from 'react-native-device-info';
const { height, width } = Dimensions.get('window');
export function isIphoneX() {
    return Platform.OS === 'ios' && DeviceInfo.hasNotch();
}

export function getHeight(h: number) {
    const elemHeight = parseFloat(h);
    return PixelRatio.roundToNearestPixel((height * elemHeight) / 100);
}
export function getWidth(w: number) {
    const elemWidth = parseFloat(w);
    return PixelRatio.roundToNearestPixel((width * elemWidth) / 100);
}


export const getFontSize = (fontSize: number) => {

    const standardWidth = 375;
    const standardHeight = 667;

    const widthRatio = width / standardWidth;
    const heightRatio = height / standardHeight;

    const scaleFactor = Math.min(widthRatio, heightRatio) * 0.95;

    // Return the responsive font size
    return Math.round(fontSize * scaleFactor);
};