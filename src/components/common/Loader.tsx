import React from 'react'
import { ActivityIndicator, View } from 'react-native'
import { colors } from '../../theme/colors'
import { getHeight, getWidth } from '../../theme/responsiveFun'

const Loader = () => {
    return (
        <View style={{ flex: 1, position: 'absolute', alignItems: 'center', justifyContent: 'center', width: getWidth(100), height: getHeight(100), backgroundColor: 'rgba(0,0,0,0.3)' }}>
            <ActivityIndicator size={"large"} color={colors.primary} />
        </View>
    )
}

export default Loader