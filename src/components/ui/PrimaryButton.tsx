import React from 'react';
import {
    TouchableOpacity, StyleSheet, ViewStyle, GestureResponderEvent, Text,
} from 'react-native';
import { colors } from '../../theme/colors'; // path adjust kar lena
import { fonts } from '../../theme/fonts';

interface PrimaryButtonProps {
    onPress?: (event: GestureResponderEvent) => void;
    style?: ViewStyle | ViewStyle[];
    disabled?: boolean;
    text: string
}

const PrimaryButton: React.FC<PrimaryButtonProps> = ({
    text,
    onPress,
    style,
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
            <Text style={styles.text}>{text}</Text>
        </TouchableOpacity>
    );
};

export default PrimaryButton;

const styles = StyleSheet.create({
    button: {
        backgroundColor: colors.skyBlue,
        height: 50,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,
        width: "100%",
        alignSelf: 'center'
    },
    disabledButton: {
        opacity: 0.6,
    },
    text: {
        color: colors.textWhite,
        fontSize: 16,
        fontFamily: fonts.PSBo
    }
});
