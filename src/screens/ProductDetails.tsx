// ProductDetails.tsx
import React from 'react';
import {
    View,
    Text,
    Image,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    Dimensions,
    SafeAreaView,
} from 'react-native';
import { Icons } from '../assets/icons/svgs';
import ProductImagesSlider from '../components/common/ProductImagesSlider';
import VehicleListingCard from './VehicleListingCard';
import { getHeight } from '../theme/responsiveFun';
import { goBack, navigate } from '../navigations/navigations';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const fonts = {
    PRe: 'Poppins-Regular',
    PMe: 'Poppins-Medium',
    PSBo: 'Poppins-SemiBold',
    PBo: 'Poppins-Bold',
};

const PIcons = {
    Verified: () => <View style={{ width: 16, height: 16, backgroundColor: '#4CAF50', borderRadius: 8 }} />,
    LocationPin: () => <Icons.locationMapIcon />,
    Share: () => <Icons.shareIcon />,
    Heart: () => <Icons.heartIconDetailsScreen />,
    Report: () => <Icons.reportIcon />,
    Hide: () => <Icons.hideIcon />,
    Sms: () => <Icons.smsIcon />,
    Call: () => <Icons.phoneIcon />,
    Chat: () => <Icons.chatBottomIcon color="#000" />,
};

const sliderImages = [
    'https://www.gearpatrol.com/wp-content/uploads/sites/2/2022/01/155880416-506266684111574-7630756380245794649-n-1617806280-jpg.webp',
    'https://w0.peakpx.com/wallpaper/112/432/HD-wallpaper-kenworth-truck-on-a-black-kenworth-red-truck-car-thumbnail.jpg',
    'https://eu.ridefox.com/cdn/shop/articles/1-scaled.jpg?v=1718674801&width=1940',
];

const Seperator = () => (
    <View style={{ width: "100%", height: 0.5, backgroundColor: '#dedede', marginVertical: 10 }} />
)

const ProductDetails: React.FC = () => {
    // For real app you would use FlatList + onScroll + useState for current index
    const [currentImageIndex] = React.useState(0);

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header / Navigation */}
                <View style={styles.header}>
                    <TouchableOpacity
                        onPress={goBack}
                    >
                        <Icons.arrowBack />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Product Details</Text>
                    <View style={styles.headerActions}>
                        <PIcons.Share />
                        <PIcons.Heart />
                    </View>
                </View>

                {/* Main Image + Verified Badge + Dots */}
                <ProductImagesSlider sliderImages={sliderImages} />

                {/* Title & Price & Location */}
                <View style={styles.infoContainer}>
                    <Text style={styles.title}>2007 Chevy Duramax - Low Miles</Text>

                    <View style={styles.priceRow}>
                        <Text style={styles.price}>$ 95000</Text>
                    </View>

                    <View style={styles.locationDateRow}>
                        <View style={styles.location}>
                            <PIcons.LocationPin />
                            <Text style={styles.locationText}>Calgary, Alberta</Text>
                        </View>
                        <Text style={styles.date}>13/03/2025</Text>
                    </View>
                    <Seperator />
                    {/* Vehicle Details */}
                    <Text style={styles.sectionTitle}>Vehicle Details</Text>
                    <View style={styles.detailsGrid}>
                        {[
                            { label: 'Registered In', value: 'Toronto, Canada' },
                            { label: 'Company', value: 'Chevy Duramax' },
                            { label: 'Model Year', value: '2007' },
                            { label: 'Condition', value: 'Used' },
                            { label: 'Miles Driven', value: '25690 KMs' },
                            { label: 'Transmission', value: 'Automatic' },
                            { label: 'Color', value: 'Red' },
                            { label: 'Engine Capacity', value: '800 cc' },
                        ].map((item, i) => (
                            <View key={i} style={styles.detailRow}>
                                <Text style={styles.detailLabel}>{item.label}</Text>
                                <Text style={styles.detailValue}>{item.value}</Text>
                            </View>
                        ))}
                    </View>

                    <Seperator />
                    {/* Description */}
                    <Text style={styles.sectionTitle}>Description</Text>
                    <Text style={styles.description}>
                        Powerful and well-maintained diesel truck in excellent used condition. With only 25,690 KMs, automatic transmission, and a strong 800cc engine, it's perfect for work or long drives.
                    </Text>
                    <TouchableOpacity >
                        <Text style={styles.readMore}>Read more </Text>
                    </TouchableOpacity>

                    {/* Seller Button */}
                    <TouchableOpacity style={styles.sellerButton}>
                        <Icons.viewAllListing style={{ marginRight: 4 }} />
                        <Text style={styles.sellerButtonText}>View all listings from this seller</Text>
                    </TouchableOpacity>

                    <View style={styles.otherListings}>
                        {sliderImages.map((_, i) => (
                            <VehicleListingCard
                                key={_}
                                title="2007 Chevy D.."
                                price="95000"
                                image={_}
                            />
                        ))}
                    </View>

                    <Seperator />
                    {/* Seller Info */}
                    <Text style={styles.sectionTitle}>Listed by </Text>
                    <View style={styles.sellerInfo}>
                        <Image
                            source={{ uri: 'https://img.freepik.com/free-photo/happy-young-man-laughing_23-2148911860.jpg?semt=ais_hybrid&w=740&q=80' }}
                            style={styles.avatar} />
                        <View>
                            <Text style={styles.sellerName}>Robert James</Text>
                            <Text style={styles.memberSince}>Member since Aug 2018</Text>
                        </View>
                    </View>

                    <Seperator />
                    <Text style={styles.sectionTitle}>Location </Text>
                    <View style={styles.locationDateRow}>
                        <View style={styles.location}>
                            <PIcons.LocationPin />
                            <Text style={styles.locationText}>Calgary, Alberta</Text>
                        </View>
                        <Text style={styles.date}>13/03/2025</Text>
                    </View>

                    {/* Location Map Placeholder */}
                    <View style={styles.mapPlaceholder}>
                        <Image
                            style={{ width: "100%", height: "100%" }}
                            source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPAXM0SkpgwWfSWOrQqnAqUt7jF4dSRK4seQ&s" }}
                        />
                        <TouchableOpacity style={styles.seeLocation}>
                            <Text style={styles.seeLocationText}>See Location</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Report / Hide */}
                    <View style={styles.reportRow}>
                        <TouchableOpacity style={styles.reportHideButtons}>
                            <PIcons.Report />
                            <Text style={[styles.reportHideButtonText]}>Report</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.reportHideButtons}>
                            <PIcons.Hide />
                            <Text style={styles.reportHideButtonText}>Hide</Text>
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.sectionTitle}>Similar Ads </Text>
                    <View style={styles.otherListings}>
                        {sliderImages.map((_, i) => (
                            <VehicleListingCard
                                key={_}
                                title="2007 Chevy D.."
                                price="95000"
                                image={_}
                            />
                        ))}
                    </View>

                    {/* Safety Notice */}
                    <View style={styles.safety}>
                        <Text style={styles.safetyTitle}>Your Safety Comes First!</Text>
                        <Text style={styles.safetyItem}>→ Always meet in busy, well-lit areas.</Text>
                        <Text style={styles.safetyItem}>→ Never go alone to a meet-up—bring a friend along for extra peace of mind.</Text>
                        <Text style={styles.safetyItem}>→ Avoid paying upfront or transferring money until you're sure about the product's condition.</Text>
                    </View>
                </View>
            </ScrollView>

            {/* Bottom Action Bar */}
            <View style={styles.bottomBar}>
                <TouchableOpacity style={styles.bottomBtn}>
                    <PIcons.Sms />
                    <Text style={styles.bottomBtnText}>SMS</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.bottomBtn}>
                    <PIcons.Call />
                    <Text style={styles.bottomBtnText}>Call</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => navigate('ChatDetails')}
                    style={[styles.bottomBtn, { backgroundColor: '#fff' }]}>
                    <PIcons.Chat />
                    <Text style={[styles.bottomBtnText, { color: '#000', fontFamily: fonts.PMe }]}>Chat</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    backText: { fontSize: 28, fontWeight: 'bold' },
    headerTitle: {
        fontFamily: fonts.PMe,
        fontSize: 18,
        color: '#000',
    },
    headerActions: {
        flexDirection: 'row',
        gap: 5,
    },

    infoContainer: {
        paddingHorizontal: 16,

    },
    title: {
        fontFamily: fonts.PBo,
        fontSize: 16,
        lineHeight: 24,
        color: '#000',
        marginBottom: 8,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 12,
        marginBottom: 4,
    },
    price: {
        fontFamily: fonts.PSBo,
        fontSize: 22,
        lineHeight: 33,
        color: '#000',
    },
    miles: {
        fontFamily: fonts.PRe,
        fontSize: 12,
        color: '#444',
    },
    locationDateRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',

    },
    location: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    locationText: {
        fontFamily: fonts.PRe,
        fontSize: 12,
        color: 'rgba(0,0,0,0.7)',
        textTransform: 'capitalize',
    },
    date: {
        fontFamily: fonts.PRe,
        fontSize: 12,
        color: 'rgba(0,0,0,0.7)',
    },
    sectionTitle: {
        fontFamily: fonts.PMe,
        fontSize: 14,
        lineHeight: 21,
        color: '#000',

        marginBottom: 4
    },
    detailsGrid: {
        borderColor: '#4D4D4D',
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 5,
    },
    detailLabel: {
        fontFamily: fonts.PRe,
        fontSize: 12,
        color: '#000',
        width: '45%',

    },
    detailValue: {
        fontFamily: fonts.PSBo,
        fontSize: 12,
        color: '#000',
        textAlign: 'left',
        width: '55%',
    },
    description: {
        fontFamily: fonts.PRe,
        fontSize: 12,
        lineHeight: 18,
        color: '#000',
        marginBottom: 8,
    },
    readMore: {
        fontFamily: fonts.PSBo,
        fontSize: 12,
        color: '#000',
        marginBottom: 20,
    },
    sellerButton: {
        backgroundColor: '#000',
        borderRadius: 35,
        height: 40,

        paddingLeft: 10,
        alignItems: 'center',
        marginVertical: 10,
        marginTop: 0,
        flexDirection: 'row'
    },
    sellerButtonText: {
        fontFamily: fonts.PSBo,
        fontSize: 12,
        color: '#fff',
    },
    otherListings: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 10,
    },
    otherItem: {
        alignItems: 'center',
    },
    otherImage: {
        width: 100,
        height: 80,
        borderRadius: 8,
        marginBottom: 4,
    },
    otherPrice: {
        fontFamily: fonts.PSBo,
        fontSize: 12,
        color: '#000',
    },
    sellerInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 20,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#ccc',
    },
    sellerName: {
        fontFamily: fonts.PBo,
        fontSize: 14,
    },
    memberSince: {
        fontFamily: fonts.PRe,
        fontSize: 12,
        color: '#666',
    },
    mapPlaceholder: {
        height: getHeight(16),
        marginTop: 15,
        backgroundColor: '#e0e0e0',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12,
        marginBottom: 20,
        position: 'relative',
    },
    mapText: { color: '#555', fontSize: 16 },
    seeLocation: {
        position: 'absolute',
        bottom: 16,
        backgroundColor: '#000',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    seeLocationText: {
        color: '#fff',
        fontFamily: fonts.PMe,
        fontSize: 12,
    },
    reportRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 10,
        marginBottom: 24,
    },
    actionBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    actionText: {
        fontFamily: fonts.PRe,
        fontSize: 14,
        color: '#333',
    },
    safety: {
        padding: 16,
        borderRadius: 12,
        marginBottom: 100,
    },
    safetyTitle: {
        fontFamily: fonts.PMe,
        fontSize: 14,
        marginBottom: 5,
    },
    safetyItem: {
        fontFamily: fonts.PRe,
        fontSize: 9,
        lineHeight: 18,

    },
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        borderTopWidth: 1,
        borderColor: '#eee',
        backgroundColor: '#000',
        paddingVertical: 12,
        paddingHorizontal: 20,
        paddingBottom: 20,
        justifyContent: 'center',
        width: "100%"
    },
    bottomBtn: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 9,
        borderWidth: 1,
        borderColor: '#fff',
        width: "20%",
        flexDirection: 'row',
        height: getHeight(5),
        borderRadius: 35,
        marginRight: 10
    },
    bottomBtnText: {
        fontFamily: fonts.PRe,
        fontSize: 12,
        color: '#fff',
    },
    reportHideButtons: {
        justifyContent: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 20,
        gap: 10,
        height: 34,
        backgroundColor: '#000000',
        borderRadius: 35,

    },
    reportHideButtonText: {
        fontFamily: fonts.PMe,
        fontSize: 9,
        color: '#fff'
    }
});

export default ProductDetails;