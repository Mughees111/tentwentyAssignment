/**
 * AUTHOR: MUGHEES ABBAS
 * COMPONENT: PRIMARY BUTTON
 *
 * THIS IS A COMMON REUSABLE PRIMARY BUTTON COMPONENT
 * USED THROUGHOUT THE APP FOR MAIN ACTIONS
 *
 * FEATURES:
 * - USES SKY BLUE THEME COLOR
 * - ACCEPTS CUSTOM STYLES
 * - SUPPORTS DISABLED STATE
 * - ACCEPTS TEXT LABEL
 */

import React, { ReactNode } from 'react'
import { StyleSheet, View, StyleProp, ViewStyle } from 'react-native'
import { getWidth } from '../../theme/responsiveFun'

interface AppContentWrapperProps {
    children: ReactNode
    style?: StyleProp<ViewStyle>
}

const AppContentWrapper: React.FC<AppContentWrapperProps> = ({
    children,
    style,
}) => {
    return (
        <View style={[styles.container, style]}>
            {children}
        </View>
    )
}

export default AppContentWrapper

const styles = StyleSheet.create({
    container: {
        width: getWidth(88),
        flex: 1,
        alignSelf: 'center',
    },
})
