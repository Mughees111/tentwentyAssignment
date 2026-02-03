import React, { useState } from 'react';
import { FlatList, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import AppContentWrapper from '../components/common/AppContentWrapper';
import { Icons } from '../assets/icons/svgs';
import { getFontSize, getHeight, getWidth } from '../theme/responsiveFun';
import { fonts } from '../theme/fonts';
import { colors } from '../theme/colors';
import { images } from '../assets/images';
import SearchBar from '../components/common/SearchBar';
import TruckPostCard from '../components/common/TruckPostCard';
import { TruckPost } from '../types';
import { navigate } from '../navigations/navigations';


const TRUCK_POSTS: TruckPost[] = [
    {
        id: '1',
        user: {
            id: 'u1',
            name: 'Macro Logistics',
            avatar: 'https://images.unsplash.com/photo-1654110455429-cf322b40a906?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YXZhdGFyfGVufDB8fDB8fHww',
            city: 'Lahore',
            isVerified: true,
        },
        timeAgo: '2 hours ago',
        title: '2007 Chevy Duramax - Low Miles',
        description:
            'Big Truck, 12 Wheeler, strong engine, LBZ Duramax, Suncoast Transmission...',
        images: [
            'https://media.istockphoto.com/id/1465157700/photo/brightly-red-colored-semi-truck-speeding-on-a-two-lane-highway-with-cars-in-background-under.jpg?s=612x612&w=0&k=20&c=cfbbPy2ylvFGRULNLGO_Ucm-C5DsOJMFHiZBdKGsq3c=',
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT48r9dPw-oILbt1w2Ey4TDjmz1WMkvVh1Cgg&s',
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFM3uQgw',
            'https://images.stockcake.com/public/2/0/1/truck.jpg',
            'https://images.stockcake.com/public/extra.jpg',
        ],
        price: 95000,
        likes: 29,
        commentsCount: 4,
        recentComment: {
            id: 'c1',
            userName: 'Jack Turbo',
            userAvatar:
                'https://images.unsplash.com/photo-1654110455429-cf322b40a906',
            text: 'Lorem Ipsum is simply dummy text of the printing industry...',
            time: '2 hours ago',
        },
    },
    {
        id: '2',
        user: {
            id: 'u2',
            name: 'Robert James',
            avatar: 'https://img.freepik.com/free-photo/happy-young-man-laughing_23-2148911860.jpg?semt=ais_hybrid&w=740&q=80',
            city: 'Lahore',
            isVerified: true,
        },
        timeAgo: '3 hours ago',
        title: '2008 Chevy Duramax - Low Miles',
        description:
            'Big Truck, 14 Wheeler, strong engine, LBZ Duramax, Suncoast Transmission...',
        images: [
            'https://eu.ridefox.com/cdn/shop/articles/1-scaled.jpg?v=1718674801&width=1940',
            'https://eu.ridefox.com/cdn/shop/articles/1-scaled.jpg?v=1718674801&width=1940',
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFM3uQgw',
            'https://images.stockcake.com/public/2/0/1/truck.jpg',
            'https://images.stockcake.com/public/extra.jpg',
        ],
        price: 75000,
        likes: 29,
        commentsCount: 4,
        recentComment: {
            id: 'c1',
            userName: 'Jack Turbo',
            userAvatar:
                'https://images.unsplash.com/photo-1654110455429-cf322b40a906',
            text: 'Lorem Ipsum is simply dummy text of the printing industry...',
            time: '2 hours ago',
        },
    },
];


const Home = () => {



    const [selectedCat, setSelectedCat] = useState('');

    const truckCategories = ['Trucks', 'Spare Parts', 'Engines'];
    const categories = [
        { name: 'Trucks', icon: "🚛" },
        { name: 'Spare Parts', icon: "⚙" },
        { name: 'Tires', icon: "🛞" },
        { name: 'Services', icon: "🔧" },
    ];

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Icons.logoIcon />
                <View style={styles.headerIcons}>
                    <Icons.heartIcon />
                    <Icons.notificationIcon style={styles.notificationIcon} />
                </View>
            </View>
            <ScrollView contentContainerStyle={{ paddingBottom: 50 }} style={{ marginTop: 20 }} showsVerticalScrollIndicator={false} >
                <AppContentWrapper style={{ marginTop: -20 }} >
                    <TouchableOpacity style={styles.locationButton}>
                        <View style={styles.locationContent}>
                            <Icons.locationIcon />
                            <Text style={styles.locationText}>Calgary, Alberta (10 km)</Text>
                            <Icons.dropdownIcon style={styles.dropdownIcon} />
                        </View>
                        <Image style={styles.locationPerson} source={images.locationPerson} />
                    </TouchableOpacity>
                    <SearchBar />
                    <TouchableOpacity
                        onPress={() => navigate('ProductDetails')}
                        style={styles.heroContainer}>
                        <Image source={images.heroImg} />
                        <View style={styles.heroOverlay}>
                            <Text style={styles.heroTitle}>BUY & SELL{"\n"}TRUCKS</Text>
                            <View style={styles.categoriesRow}>
                                {truckCategories.map((category, index) => (
                                    <View key={category} style={styles.categoryItem}>
                                        <View style={styles.bullet} />
                                        <Text style={styles.categoryText}>{category}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>
                    </TouchableOpacity>
                    <View style={{ marginTop: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Text style={{ fontFamily: fonts.PMe, fontSize: 14, color: colors.primaryText }}>Browse categories</Text>
                        <TouchableOpacity style={{ padding: 10 }}>
                            <Text style={{ fontFamily: fonts.PMe, fontSize: 14, color: colors.primaryText }}>see all</Text>
                        </TouchableOpacity>
                    </View>
                    <View>
                        <FlatList
                            data={categories}
                            horizontal
                            style={{ marginLeft: -10 }}
                            renderItem={({ item, index }) => {
                                return (
                                    <TouchableOpacity
                                        onPress={() => setSelectedCat(item.name)}
                                        style={[styles.categoryCard, item.name == selectedCat && { borderColor: '#000' }]}>
                                        <Text style={{ fontSize: 25 }}>{item.icon}</Text>
                                        <Text style={{ fontSize: 9, fontFamily: fonts.PMe, color: colors.primaryText }}>{item.name}</Text>
                                    </TouchableOpacity>
                                )
                            }}
                        />
                    </View>

                    <FlatList
                        data={TRUCK_POSTS}
                        renderItem={({ item, index }) => {
                            return <TruckPostCard data={item} />
                        }}
                    />

                </AppContentWrapper>
            </ScrollView>
        </View>
    );
};


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.appBg,
    },

    // Header
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: getWidth(88),
        alignSelf: 'center'
    },
    headerIcons: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    notificationIcon: {
        marginLeft: 10,
    },

    // Location
    locationButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: getHeight(2),
    },
    locationContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    locationText: {
        fontFamily: fonts.PRe,
        fontSize: 14,
        color: colors.primaryText,
        marginLeft: getWidth(2),
    },
    dropdownIcon: {
        marginLeft: getWidth(3),
    },
    locationPerson: {
        width: 24,
        height: 24,
    },


    heroContainer: {
        marginTop: getHeight(3),
        position: 'relative',
    },
    heroImage: {
        width: '100%',
        height: undefined,
        aspectRatio: 343 / 180,
        borderRadius: 12,
    },
    heroOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        padding: 15,
        paddingTop: 15,
        justifyContent: 'flex-start',
    },
    heroTitle: {
        fontFamily: fonts.PBo,
        fontSize: 25,
        color: colors.white,
        lineHeight: 32,
    },
    categoriesRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: getHeight(0.5),
        marginLeft: -10,
    },
    categoryItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 10,
    },
    bullet: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#FFFFFF',
        marginRight: 4,
    },
    categoryText: {
        fontFamily: fonts.PMe,
        fontSize: getFontSize(9),
        color: colors.white,
    },
    categoryCard: {
        width: 62,
        height: 62,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: 'rgba(27, 26, 26, 0.1)',
        borderRadius: 8,
        flexGrow: 0,
        flexShrink: 0,
        flexBasis: 'auto',
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 10

    },
});

export default Home;