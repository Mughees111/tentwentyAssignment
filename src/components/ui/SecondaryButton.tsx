/**
 * AUTHOR: MUGHEES ABBAS
 * COMPONENT: SECONDARY / OUTLINE BUTTON
 *
 * FEATURES:
 * - TRANSPARENT BACKGROUND
 * - SKY BLUE BORDER
 * - OPTIONAL LEFT ICON (BACK / ANY ICON)
 * - ACCEPTS TEXT
 */

import React from 'react';
import {
    TouchableOpacity,
    StyleSheet,
    Text,
    ViewStyle,
    TextStyle,
    GestureResponderEvent,
    View,
} from 'react-native';
import { colors } from '../../theme/colors';
import { fonts } from '../../theme/fonts';


interface SecondaryButtonProps {
    text: string;
    onPress?: (event: GestureResponderEvent) => void;
    style?: ViewStyle | ViewStyle[];
    textStyle?: TextStyle;
    leftIcon?: React.ReactNode; // 👈 NEW
    disabled?: boolean;
}

const SecondaryButton: React.FC<SecondaryButtonProps> = ({
    text,
    onPress,
    style,
    textStyle,
    leftIcon,
    disabled = false,
}) => {
    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPress}
            disabled={disabled}
            style={[
                styles.button,
                disabled && styles.disabledButton,
                style,
            ]}
        >
            <View style={styles.content}>
                {leftIcon && <View style={styles.icon}>{leftIcon}</View>}

                <Text style={[styles.text, textStyle]}>
                    {text}
                </Text>
            </View>
        </TouchableOpacity>
    );
};

export default SecondaryButton;

const styles = StyleSheet.create({
    button: {
        borderWidth: 1.5,
        borderColor: colors.skyBlue,
        backgroundColor: 'transparent',
        height:50,
        alignItems:'center',
        justifyContent:'center',
        // paddingVertical: 14,
        // paddingHorizontal: 20,
        borderRadius: 8,
        width:"100%",
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    icon: {
        marginRight: 8,
    },
    text: {
        color: colors.textWhite,
        fontSize: 16,
        fontFamily: fonts.PSBo
    },
    disabledButton: {
        opacity: 0.5,
    },
});
