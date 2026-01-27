import React from 'react'
import { View, StatusBar, StyleSheet, StatusBarStyle } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { colors } from '../../theme/colors'


interface GeneralStatusBarProps {
    backgroundColor?: string
    barStyle?: StatusBarStyle
}

const GeneralStatusBar: React.FC<GeneralStatusBarProps> = ({
    backgroundColor = colors.appBg,
    barStyle = 'dark-content',
}) => {
    const insets = useSafeAreaInsets()

    return (
        <View
            style={[
                styles.container,
                {
                    height: insets.top,
                    backgroundColor,
                },
            ]}
        >
            <StatusBar
                translucent
                backgroundColor={backgroundColor}
                barStyle={barStyle}
            />
        </View>
    )
}

export default GeneralStatusBar

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
})
