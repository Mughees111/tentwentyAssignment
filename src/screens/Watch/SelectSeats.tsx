import ZoomWrapper from '@ngenux/react-native-pinch-zoom-view';
import React from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import GeneralStatusBar from '../../components/common/GernalStatusBar'
import { colors } from '../../theme/colors'
import { Icons } from '../../assets/icons/svgs'
import { goBack } from '../../navigations/navigations'
import { fonts } from '../../theme/fonts'
import AppContentWrapper from '../../components/common/AppContentWrapper'
import HallSeatLayout from '../../components/ui/HallSeatLayout'
import { getHeight, getWidth } from '../../theme/responsiveFun';
import PrimaryButton from '../../components/ui/PrimaryButton';


const variants = [
    { color: '#CD9D0F', label: "Selected" },
    { color: '#A6A6A6', label: "Not available" },
    { color: '#564CA3', label: "VIP (150$)" },
    { color: '#61C3F2', label: "Regular (50 $)" },
]


const SelectSeats: React.FC = (props: any) => {

    const { movieName, selectedDate,
        selectedHallTime, } = props.route.params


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
                    <Text style={styles.dateText}>{selectedDate} | {selectedHallTime}</Text>
                </View>
                <View style={styles.headerSpacer} />
            </View>
            <ScrollView>
                <View style={styles.content}>
                    <AppContentWrapper>
                        <View
                            style={styles.cardContainer}
                        >

                            <View
                                style={[
                                    styles.hallContainer,
                                ]}
                            >
                                <View style={styles.hallCurve}>
                                    <Icons.hallSeatTopCurve2 />
                                </View>
                                <HallSeatLayout
                                    screenType="big"
                                />

                            </View>
                        </View>

                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', marginTop: getHeight(2) }}>
                            {
                                variants.map((v, i) => {
                                    return (
                                        <View style={{ flexDirection: 'row', alignItems: 'center', width: "43%", marginTop: getHeight(2) }}>
                                            <View>
                                                <View style={[styles.seatUpper, { backgroundColor: v.color }]}></View>
                                                <View style={[styles.seatLower, { backgroundColor: v.color }]}></View>
                                            </View>
                                            <Text style={styles.label}>{v.label}</Text>
                                        </View>
                                    )
                                })
                            }
                        </View>
                        <View style={styles.selectionNumberView}>
                            <Text style={{ fontFamily: fonts.PMe, fontSize: 14, color: colors.primaryText }}>4 /</Text>
                            <Text style={{ fontFamily: fonts.PRe, fontSize: 11, color: colors.primaryText }}>3 row</Text>
                            <Icons.crossIcon />
                        </View>
                        <View style={{
                            flexDirection: 'row', marginTop: 20,
                        }}>
                            <View style={styles.totalCard}>
                                <Text style={{ fontFamily: fonts.PRe, fontSize: 11, color: colors.primaryText }}>Total Price</Text>
                                <Text style={{ fontFamily: fonts.PSBo, fontSize: 14, color: colors.primaryText }}>$ 50</Text>
                            </View>
                            <PrimaryButton text='Proceed to pay' style={{ width: '70%', marginLeft: 10 }} />
                        </View>
                    </AppContentWrapper>
                </View>
            </ScrollView>
        </View>
    )
}

export default SelectSeats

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
    content: {
        flex: 1,
        marginTop: 10,
        backgroundColor: colors.appBgSecondary,
    },

    cardContainer: {
        // width: getWidth(75),
        // marginLeft: 10,
    },
    hallContainer: {
        marginTop: 10,
        borderRadius: 10,
        width: '95%',
        alignItems: 'flex-start',
    },
    hallCurve: {
        alignSelf: 'center',
        marginLeft: 30,
    },
    seatUpper: {
        width: 20,
        height: 14,
        borderRadius: 3,
        backgroundColor: 'red'
    },
    seatLower: {
        width: 12,
        height: 5,
        borderRadius: 3,
        alignSelf: 'center',
        marginTop: 1,
        backgroundColor: 'red'
    },
    label: {
        fontFamily: fonts.PMe,
        fontSize: 12,
        color: colors.textGrey,
        marginLeft: 5
    },
    selectionNumberView: {
        width: 100,
        paddingVertical: 10,
        borderRadius: 8,
        backgroundColor: 'rgba(166,166,166,0.3)',
        marginTop: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center'

    },
    totalCard: {
        width: 100,
        paddingVertical: 5,
        borderRadius: 8,
        backgroundColor: 'rgba(166,166,166,0.3)',
        alignItems: 'center',
        justifyContent: 'center'
    }

});