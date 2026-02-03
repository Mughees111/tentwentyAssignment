// ChatsScreen.tsx
import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    Image,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Dimensions,
    SafeAreaView,
} from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from 'react-native-reanimated';
import { Icons } from '../assets/icons/svgs';
import SearchBar from '../components/common/SearchBar';
import { getWidth } from '../theme/responsiveFun';
import { navigate } from '../navigations/navigations';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = getWidth(90);
const CARD_HEIGHT = 84;
const ACTION_WIDTH = 50; // per action button

const fonts = {
    PRe: 'Poppins-Regular',
    PMe: 'Poppins-Medium',
    PSBo: 'Poppins-SemiBold',
    PBo: 'Poppins-Bold',
};

// Placeholder icon component – replace with real SIcons later
const SIcons = {
    Check: () => <Icons.checkIcon />,
    Cart: () => <Icons.cartIcon />,
    Sell: () => <Icons.sellingIcon />,
    Search: () => <View style={{ width: 18, height: 18, backgroundColor: '#999' }} />,
    Filter: () => <View style={{ width: 18, height: 18, backgroundColor: '#000' }} />,
    Heart: () => <View style={{ width: 22, height: 22, backgroundColor: '#000' }} />,
    Bell: () => <View style={{ width: 22, height: 22, backgroundColor: '#000' }} />,
    Home: () => <View style={{ width: 24, height: 24, backgroundColor: '#000' }} />,
    Chat: () => <View style={{ width: 24, height: 24, backgroundColor: '#000' }} />,
    SellTab: () => <View style={{ width: 24, height: 24, backgroundColor: '#000' }} />,
    Listings: () => <View style={{ width: 24, height: 24, backgroundColor: '#000' }} />,
    Account: () => <View style={{ width: 24, height: 24, backgroundColor: '#000' }} />,
    Trash: () => <Icons.binIcon />,
    Unread: () => <View style={{ width: 14, height: 14, borderWidth: 1, borderColor: '#fff', }} />,
};

const truckImage = 'https://thumbs.dreamstime.com/b/striking-red-semi-truck-parked-front-warehouse-under-evening-sky-close-up-vibrant-large-beautiful-sunset-372351889.jpg'; // picked one from search results

type ChatItem = {
    id: string;
    name: string;
    title: string;
    message: string;
    time: string;
    unreadCount: number;
    image: string;
};

const mockChats: ChatItem[] = [
    {
        id: '1',
        name: 'Robert James',
        title: '2007 Chevy Duramax - Low Miles',
        message: 'Lorem Ipsum is simply dummy text of the printing.',
        time: '10:23',
        unreadCount: 5,
        image: truckImage,
    },
    // duplicate for demo
    {
        id: '2',
        name: 'Robert James',
        title: '2007 Chevy Duramax - Low Miles',
        message: 'Lorem Ipsum is simply dummy text of the printing.',
        time: '10:23',
        unreadCount: 5,
        image: truckImage,
    },
    {
        id: '3',
        name: 'Robert James',
        title: '2007 Chevy Duramax - Low Miles',
        message: 'Lorem Ipsum is simply dummy text of the printing.',
        time: '10:23',
        unreadCount: 5,
        image: truckImage,
    },
];

const ChatsScreen: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'all' | 'buying' | 'selling'>('all');

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.time}></Text>
                <Text style={styles.headerTitle}>Chats</Text>
                <View style={styles.headerSIcons}>
                    <Icons.heartIcon />
                    <Icons.notificationIcon />
                </View>
            </View>

            {/* Tabs */}
            <View style={styles.tabsContainer}>
                <TouchableOpacity
                    style={[
                        styles.tab,
                        activeTab === 'all' && styles.tabActive,
                    ]}
                    onPress={() => setActiveTab('all')}
                >
                    <SIcons.Check />
                    <Text style={[styles.tabText, activeTab === 'all' && styles.tabTextActive]}>
                        ALL
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.tab}
                    onPress={() => setActiveTab('buying')}
                >
                    <SIcons.Cart />
                    <Text style={styles.tabText}>Buying</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.tab}
                    onPress={() => setActiveTab('selling')}
                >
                    <SIcons.Sell />
                    <Text style={styles.tabText}>Selling</Text>
                </TouchableOpacity>
            </View>

            {/* Search */}

            <ScrollView style={styles.list}>
                <SearchBar />
                <Text style={styles.sectionHeader}>Today</Text>

                {mockChats.map((item) => (
                    <SwipeableChatItem key={item.id} item={item} />
                ))}

                <Text style={styles.sectionHeader}>Yesterday</Text>

                {mockChats.slice(0, 2).map((item) => (
                    <SwipeableChatItem key={item.id + '-y'} item={item} />
                ))}
            </ScrollView>


        </SafeAreaView>
    );
};

const SwipeableChatItem: React.FC<{ item: ChatItem }> = ({ item }) => {
    const translateX = useSharedValue(0);

    const pan = Gesture.Pan()
        .onUpdate((e) => {
            translateX.value = Math.max(-2 * ACTION_WIDTH, Math.min(0, e.translationX));
        })
        .onEnd(() => {
            if (translateX.value < -ACTION_WIDTH) {
                translateX.value = withSpring(-2 * ACTION_WIDTH);
            } else {
                translateX.value = withSpring(0);
            }
        });

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: translateX.value }],
    }));

    const actionsStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: translateX.value + 2 * ACTION_WIDTH }],
        display: translateX.value < -ACTION_WIDTH / 2 ? 'flex' : 'none',
    }));

    return (
        <View style={styles.cardWrapper}>
            {/* Actions (revealed on swipe) */}
            <Animated.View style={[styles.actionsContainer, actionsStyle]}>
                <TouchableOpacity style={styles.actionUnread}>
                    <SIcons.Unread />
                    <Text style={styles.actionText}>Mark as Unread</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionDelete}>
                    <SIcons.Trash />
                    <Text style={styles.actionText}>Delete</Text>
                </TouchableOpacity>
            </Animated.View>

            {/* Card */}
            <GestureDetector gesture={pan}>
                <TouchableOpacity
                    onPress={()=>navigate('ChatDetails')}
                >
                    <Animated.View style={[styles.chatCard, animatedStyle]}>
                        <Image source={{ uri: item.image }} style={styles.chatImage} />
                        <View style={styles.chatContent}>
                            <Text style={styles.chatName}>{item.name}</Text>
                            <Text style={styles.chatTitle} numberOfLines={1}>
                                {item.title}
                            </Text>
                            <Text style={styles.chatMessage} numberOfLines={1}>
                                ✓ {item.message}
                            </Text>
                        </View>
                        <View style={styles.rightSide}>
                            <Text style={styles.time}>{item.time}</Text>
                            {item.unreadCount > 0 && (
                                <View style={styles.badge}>
                                    <Text style={styles.badgeText}>{item.unreadCount}</Text>
                                </View>
                            )}
                        </View>
                    </Animated.View>
                </TouchableOpacity>
            </GestureDetector>
        </View>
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
    time: { fontSize: 14, color: '#000' },
    headerTitle: {
        fontFamily: fonts.PMe,
        fontSize: 14,
        color: '#000',
    },
    headerSIcons: {
        flexDirection: 'row',
        gap: 5,
    },
    tabsContainer: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        paddingVertical: 12,
        gap: 12,
    },
    tab: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        borderRadius: 35,
        gap: 6,
        backgroundColor: 'rgba(0,0,0,0.06)',
        width: "30%",
        justifyContent: 'center'
    },
    tabActive: {
        backgroundColor: '#000',
    },
    tabText: {
        fontFamily: fonts.PMe,
        fontSize: 14,
        color: '#000',
    },
    tabTextActive: {
        color: '#fff',
    },
    searchContainer: {
        position: 'relative',
        height: 50,
        marginTop: 8,
    },
    searchInput: {
        position: 'absolute',
        left: 25,
        width: 340,
        height: 50,
        backgroundColor: 'rgba(0,0,0,0.06)',
        borderRadius: 25,
        paddingHorizontal: 50,
        paddingRight: 70,
        fontFamily: fonts.PRe,
        fontSize: 16,
    },
    searchIcon: {
        position: 'absolute',
        left: 45,
        top: 16,
    },
    filterIcon: {
        position: 'absolute',
        right: 45,
        top: 16,
    },
    list: {
        flex: 1,
        paddingHorizontal: 16,
    },
    sectionHeader: {
        fontFamily: fonts.PMe,
        fontSize: 9,
        color: '#000',
        marginTop: 20,
        marginBottom: 8,
    },
    cardWrapper: {
        marginBottom: 12,
        height: CARD_HEIGHT,
    },
    chatCard: {
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        backgroundColor: 'rgba(0,0,0,0.06)',
        borderRadius: 8,
        flexDirection: 'row',
        padding: 10,
        alignItems: 'center',
    },
    chatImage: {
        width: 60,
        height: 60,
        borderRadius: 8,
        marginRight: 12,
    },
    chatContent: {
        flex: 1,
    },
    chatName: {
        fontFamily: fonts.PMe,
        fontSize: 12,
        color: '#000',
    },
    chatTitle: {
        fontFamily: fonts.PBo,
        fontSize: 12,
        color: '#000',
        marginVertical: 2,
    },
    chatMessage: {
        fontFamily: fonts.PRe,
        fontSize: 8,
        color: '#000',
    },
    rightSide: {
        alignItems: 'flex-end',
    },
    time: {
        fontFamily: fonts.PRe,
        fontSize: 11,
        color: '#888',
        marginBottom: 4,
    },
    badge: {
        backgroundColor: '#000',
        borderRadius: 10,
        minWidth: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 6,
    },
    badgeText: {
        color: '#fff',
        fontFamily: fonts.PMe,
        fontSize: 11,
    },
    actionsContainer: {
        position: 'absolute',
        right: 0,
        top: 0,
        height: CARD_HEIGHT,
        flexDirection: 'row',
    },
    actionUnread: {
        width: ACTION_WIDTH,
        height: CARD_HEIGHT,
        backgroundColor: '#000',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        
    },
    actionDelete: {
        width: ACTION_WIDTH,
        height: CARD_HEIGHT,
        backgroundColor: 'rgba(255,0,0,0.43)',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        marginLeft: 5
    },
    actionText: {
        color: '#fff',
        fontFamily: fonts.PMe,
        fontSize: 8,
        marginTop: 4,
        textAlign: 'center',
    },
    bottomNav: {
        flexDirection: 'row',
        borderTopWidth: 1,
        borderColor: '#eee',
        backgroundColor: '#fff',
        paddingVertical: 8,
    },
    bottomNavItem: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 6,
    },
    bottomNavText: {
        fontFamily: fonts.PRe,
        fontSize: 10,
        color: '#666',
        marginTop: 4,
    },
    bottomNavTextActive: {
        color: '#000',
        fontFamily: fonts.PMe,
    },
});

export default ChatsScreen;