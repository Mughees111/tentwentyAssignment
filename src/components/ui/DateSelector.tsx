import React, { useState } from 'react'
import {
    View,
    Text,
    FlatList,
    Pressable,
    StyleSheet,
    ListRenderItem,
    TouchableOpacity,
} from 'react-native'
import { fonts } from '../../theme/fonts'
import { colors } from '../../theme/colors'
import { getWidth } from '../../theme/responsiveFun'

interface DateItem {
    id: string
    label: string
}

interface DateSelectorProps {
    onDateChange?: (date: string) => void
}

const dates: DateItem[] = [
    { id: '1', label: '5 Mar' },
    { id: '2', label: '6 Mar' },
    { id: '3', label: '7 Mar' },
    { id: '4', label: '8 Mar' },
    { id: '5', label: '9 Mar' },
]

const DateSelector: React.FC<DateSelectorProps> = ({
    onDateChange = () => { },
}) => {
    const [selectedId, setSelectedId] = useState<string>('1')

    const renderItem: ListRenderItem<DateItem> = ({ item }) => {
        const isSelected = item.id === selectedId

        return (
            <TouchableOpacity
                onPress={() => {
                    setSelectedId(item.id);
                    onDateChange(item.label)
                }}
                style={[
                    styles.item,
                    { backgroundColor: isSelected ? colors.skyBlue : '#A6A6A6', },
                ]}
            >
                <Text style={styles.text}>{item.label}</Text>
            </TouchableOpacity>
        )
    }

    return (
        <View style={{ width: getWidth(100), marginTop: 15 }} >

            <FlatList<DateItem>
                data={dates}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.list}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    heading: {
        fontSize: 18,
        fontFamily: fonts.PSBo,
        marginBottom: 12,
    },
    list: {
        paddingHorizontal: 4,
    },
    item: {
        // paddingVertical: 14,
        height: 32,
        paddingHorizontal: 22,
        borderRadius: 12,
        marginRight: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        fontFamily: fonts.PSBo,
        fontSize: 16,
        color: '#FFFFFF',
    },
})


export default DateSelector
