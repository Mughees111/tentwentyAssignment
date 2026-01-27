import React, { useState, useCallback, lazy, Suspense } from 'react'
import {
    Text,
    TouchableOpacity,
    View,
    StyleSheet,
    FlatList,
    ActivityIndicator,
    Alert

} from 'react-native'

import { colors } from '../../theme/colors'
import { fonts } from '../../theme/fonts'
import { getWidth } from '../../theme/responsiveFun'

import GeneralStatusBar from '../../components/common/GernalStatusBar'
import AppContentWrapper from '../../components/common/AppContentWrapper'
import DateSelector from '../../components/ui/DateSelector'
import HallSeatLayout from '../../components/ui/HallSeatLayout'
import PrimaryButton from '../../components/ui/PrimaryButton'

import { Icons } from '../../assets/icons/svgs'
import { goBack, navigate } from '../../navigations/navigations'


const PriceText: React.FC<{ price: string; bonus: string }> = ({
    price,
    bonus,
}) => {
    return (
        <Text style={styles.priceBase}>
            <Text style={styles.priceLight}>From </Text>
            <Text style={styles.priceBold}>{price}</Text>
            <Text style={styles.priceLight}> or </Text>
            <Text style={styles.priceBold}>{bonus}</Text>
        </Text>
    )
}


const SHOW_TIMES = [
    {
        id: '1',
        time: '12:30',
        hall: 'Cinetech + Hall 1',
        hallNo: 'Hall 1',
        price: '50$',
        bonus: '2500 bonus',
    },
    {
        id: '2',
        time: '15:45',
        hall: 'Cinetech + Hall 2',
        hallNo: 'Hall 2',
        price: '65$',
        bonus: '3200 bonus',
    },
    {
        id: '3',
        time: '19:00',
        hall: 'IMAX Hall',
        hallNo: 'IMAX Hall',
        price: '80$',
        bonus: '4000 bonus',
    },
]


const GetTickets: React.FC = (props: any) => {
    const { movieName, date } = props.route.params
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [selectedDate, setSelectedDate] = useState('5 Mar');
    const [selectedHallTime, setSelectedHallTime] = useState('');

    const navigateNext = () => {
        if (!selectedHallTime) return Alert.alert("Please select Hall");
        navigate('SelectSeats', {
            selectedDate,
            selectedHallTime,
            movieName
        })
    }


    const renderItem = useCallback(({ item }: any) => {
        const isSelected = selectedId === item.id

        return (
            <TouchableOpacity
                onPress={() => {
                    setSelectedId(item.id);
                    setSelectedHallTime(item.time + " " + item.hallNo);
                }}
                style={styles.cardContainer}
                activeOpacity={0.8}
            >
                <View style={styles.timeRow}>
                    <Text style={styles.timeText}>{item.time}</Text>
                    <Text style={styles.hallName}>{item.hall}</Text>
                </View>

                <View
                    pointerEvents='none'
                    style={[
                        styles.hallContainer,
                        isSelected && styles.selectedHall,
                    ]}
                >
                    <View style={styles.hallCurve}>
                        <Icons.hallSeatTopCurve />
                    </View>
                    <HallSeatLayout />
                </View>

                <PriceText price={item.price} bonus={item.bonus} />
            </TouchableOpacity>
        )
    }, [selectedId])


    return (
        <View style={styles.root}>
            <GeneralStatusBar />

            {/* HEADER */}
            <View style={styles.header}>
                <TouchableOpacity onPress={goBack}>
                    <Icons.backIcon color="#000" />
                </TouchableOpacity>

                <View style={styles.headerCenter}>
                    <Text style={styles.movieName}>{movieName}</Text>
                    <Text style={styles.dateText}>In theaters {date}</Text>
                </View>

                <View style={styles.headerSpacer} />
            </View>

            <View style={styles.content}>
                <AppContentWrapper>
                    <Text style={styles.headingText}>Date</Text>
                    <DateSelector
                        onDateChange={(date) => setSelectedDate(date)}
                    />

                    <FlatList
                        data={SHOW_TIMES}
                        horizontal
                        keyExtractor={(item) => item.id}
                        renderItem={renderItem}
                        showsHorizontalScrollIndicator={false}
                        extraData={selectedId}

                    />

                    <PrimaryButton
                        onPress={navigateNext}
                        style={styles.button}
                        text="Select Seats"
                    />
                </AppContentWrapper>
            </View>
        </View>
    )
}


const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: colors.appBg,
    },
    header: {
        width: '95%',
        alignSelf: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    headerCenter: {
        alignItems: 'center',
    },
    headerSpacer: {
        width: 20,
    },
    content: {
        flex: 1,
        marginTop: 10,
        backgroundColor: colors.appBgSecondary,
    },

    movieName: {
        fontFamily: fonts.PMe,
        fontSize: 16,
        color: colors.primaryText,
    },
    dateText: {
        fontFamily: fonts.PMe,
        fontSize: 12,
        color: colors.skyBlue,
        marginTop: 1,
    },
    headingText: {
        fontFamily: fonts.PMe,
        fontSize: 16,
        color: colors.primaryText,
        marginTop: 30,
    },

    /* CARD */
    cardContainer: {
        width: getWidth(75),
        marginRight: 10,
    },
    timeRow: {
        flexDirection: 'row',
        marginTop: 20,
        alignItems: 'center',
    },
    timeText: {
        fontFamily: fonts.PMe,
        fontSize: 12,
        color: colors.primaryText,
    },
    hallName: {
        marginLeft: 4,
        color: colors.textGrey,
        fontSize: 12,
        fontFamily: fonts.PRe,
    },
    hallContainer: {
        marginTop: 10,
        borderRadius: 10,
        width: '95%',
        alignItems: 'flex-start',
    },
    hallCurve: {
        alignSelf: 'center',
        marginRight: 80,
    },

    /* PRICE */
    priceBase: {
        lineHeight: 30,
        marginTop: 6,
    },
    priceLight: {
        color: colors.textGrey,
        fontFamily: fonts.PMe,
        fontSize: 12,
    },
    priceBold: {
        color: '#000',
        fontFamily: fonts.PSBo,
        fontSize: 12,
    },

    /* BUTTON */
    button: {
        position: 'absolute',
        bottom: 80,
        alignSelf: 'center',
    },
    selectedHall: {
        borderWidth: 1,
        borderColor: colors.skyBlue,
    },
    loader: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: 300,
    },
})

export default GetTickets
