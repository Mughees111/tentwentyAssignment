/**
 * AUTHOR: MUGHEES ABBAS
 * SIMPLE TEXTINPUT WITH
 * LABEL,
 * RIGHT ICON,
 * ERROR TEXT AND ALL OTHER FUNCTIONS
 */

import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import {
  StyleSheet, TextInput, View, Text, TouchableOpacity, Platform, TextInputProps, StyleProp, TextStyle, ViewStyle,
} from 'react-native';


// import { appColors } from '../utils/colors';
// import { getFontSize, getHeight } from '../utils/ResponsiveFun';

import { fonts } from '../../theme/fonts';
import { colors } from '../../theme/colors';
import { getFontSize, getHeight } from '../../theme/responsiveFun';

export interface CustomTextInputRef {
  focusRef: () => void;
  updateValueRef: (value: string) => void;
  isError: () => void;
  clear: () => void;
}

export interface CustomTextInputProps extends TextInputProps {
  label?: string;
  value?: string;
  defaultValue?: string;
  multiline?: boolean;
  editable?: boolean;
  disabled?: boolean;

  isError?: boolean;
  errorText?: string;

  inputStyle?: StyleProp<TextStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  errorTextStyle?: StyleProp<TextStyle>;
  textInputContainer?: StyleProp<ViewStyle>;
  iconStyle?: StyleProp<ViewStyle>;

  rightIcon?: React.ComponentType<any>;
  onRightIconPress?: () => void;
  iconType?: 'left' | 'right';

  textAlignVertical?: 'auto' | 'top' | 'bottom' | 'center';
}

const CustomTextInput = forwardRef<
  CustomTextInputRef,
  CustomTextInputProps
>(({
  value,
  defaultValue,
  placeholder,
  onFocus,
  onBlur,
  onSubmitEditing,
  onChangeText,
  multiline,
  inputStyle,
  label,
  editable = true,
  disabled = false,
  placeholderTextColor,
  isError = false,
  errorText,
  rightIcon: Icon,
  onRightIconPress,
  containerStyle,
  labelStyle,
  iconType = 'right',
  textAlignVertical = 'center',
  textInputContainer,
  iconStyle,
  ...props
}, ref) => {

  const textInputRef = useRef<TextInput>(null);
  const [tempValue, setTempValue] = useState<string | undefined>(value);

  const styles = getStyles();

  const showError = () => {
    textInputRef.current?.setNativeProps({
      style: { borderColor: 'red' },
    });
  };

  useImperativeHandle(ref, () => ({
    focusRef: () => textInputRef.current?.focus(),
    updateValueRef: (v: string) => {
      setTempValue(v);
    },

    isError: () => showError(),
    clear: () => textInputRef.current?.clear(),
  }));





  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={[styles.label, labelStyle]}>{label}</Text>}

      <View
        style={[
          styles.textInputContainer,
          { marginTop: label ? getHeight(1) : 0 },
          textInputContainer,
        ]}
      >
        <TextInput
          {...props}
          ref={textInputRef}
          value={tempValue}
          defaultValue={defaultValue}
          multiline={multiline}
          editable={!disabled && editable}
          placeholder={placeholder}
          placeholderTextColor={
            placeholderTextColor ?? colors.textGrey
          }
          textAlignVertical={textAlignVertical}
          style={[
            styles.textInput,
            inputStyle,
            iconType === 'left' && { marginLeft: '7%' },
          ]}
          onFocus={onFocus}
          onBlur={onBlur}
          onSubmitEditing={onSubmitEditing}
          onChangeText={(text) => {
            setTempValue(text);
            onChangeText?.(text);
          }}
          autoCapitalize="none"
          blurOnSubmit={false}
        />

        {Icon && (
          <TouchableOpacity
            onPress={onRightIconPress}
            style={[
              styles.iconContainer,
              iconType === 'left' && { left: 0 },
              iconStyle,
            ]}
          >
            <Icon />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
});

export default CustomTextInput;


const getStyles = () =>
  StyleSheet.create({
    container: {},
    textInput: {
      width: '90%',
      alignSelf:'center',
      height: getHeight(6),
      paddingHorizontal: 10,
      // borderWidth: 1,
      // borderColor: colors.gre,
      borderRadius: 30,
      // color: appColors.g,
      fontSize: getFontSize(16),
      backgroundColor: '#EFEFEF',
      paddingBottom: Platform.OS === 'android' ? getHeight(1) : 0,
      
    },
    label: {
      // color: appColors.textBlack,
      fontSize: getFontSize(16),
      marginTop: getHeight(3),
      fontWeight: '500',
    },
    iconContainer: {
      position: 'absolute',
      right: 10,
      height: '90%',
      marginTop: getHeight(0.6),
      alignItems: 'center',
      justifyContent: 'center',
      width: '10%',
    },
    textInputContainer: {
      width: '100%',
      height: getHeight(5),
    },
  });


  //  <TextInput
  //                     style={styles.searchInput}
  //                     placeholder="Tim"
  //                     placeholderTextColor="#999"
  //                     value={query}
  //                     onChangeText={setQuery}
  //                     autoFocus
  //                     selectionColor="#202C43"
  //                 />
  
  //                 {/* Left: Search Icon (hamesha dikhega) */}
  //                 <View style={styles.searchIconLeft}>
  //                     <Icons.searchIcon  color="#000"/>
  //                 </View>
  
  //                 {/* Right: Clear / Cross Icon (sirf jab text ho tab dikhega) */}
  //                 {showClear && (
  //                     <TouchableOpacity
  //                         style={styles.clearIconRight}
  //                         onPress={() => setQuery('')}
  //                         hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
  //                     >
  //                         <Icons.crossIcon  />
  //                     </TouchableOpacity>
  //                 )}
