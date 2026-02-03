// ChatScreen.tsx
import React, { useState, useCallback, useEffect } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Image,
    StyleSheet,
    Dimensions,
    SafeAreaView,
    TextInput,
} from 'react-native';
import { GiftedChat, Bubble, InputToolbar, Send, QuickReplies } from 'react-native-gifted-chat';
import { Icons } from '../assets/icons/svgs';
import { goBack, navigate } from '../navigations/navigations';

const fonts = {
    PRe: 'Poppins-Regular',
    PMe: 'Poppins-Medium',
    PSBo: 'Poppins-SemiBold',
    PBo: 'Poppins-Bold',
};

type Message = {
    _id: string | number;
    text: string;
    createdAt: Date;
    user: {
        _id: number;
        name: string;
        avatar?: string;
    };
    quickReplies?: {
        values: Array<{ title: string; value: string }>;
        keepItAfterTap?: boolean;
    };
};

const truckImage = 'https://thumbs.dreamstime.com/b/striking-red-semi-truck-parked-front-warehouse-under-evening-sky-close-up-vibrant-large-beautiful-sunset-372351889.jpg';

const ChatDetails: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([]);

    useEffect(() => {
        // Initial messages (mock)
        setMessages([
            {
                _id: 2,
                text: 'Is It Still Available ?',
                createdAt: new Date(Date.now() - 5 * 60 * 1000), // 5 min ago
                user: {
                    _id: 2,
                    name: 'Abdullah',
                },
            },
        ]);
    }, []);

    const onSend = useCallback((newMessages: Message[] = []) => {
        setMessages((prev) => GiftedChat.append(prev, newMessages));
    }, []);

    const renderBubble = (props: any) => (
        <Bubble
            {...props}
            wrapperStyle={{
                right: {
                    backgroundColor: '#000',

                },
                left: {
                    backgroundColor: '#F0F0F0',
                },
            }}
            textStyle={{
                right: { color: '#fff', fontFamily: fonts.PRe },
                left: { color: '#000', fontFamily: fonts.PRe },
            }}
        />
    );

    const renderSend = (props: any) => (
        <Send {...props}>
            <View style={styles.sendButton}>
                <Text style={styles.sendText}>➤</Text>
            </View>
        </Send>
    );

    const renderQuickReplies = () => {
        return (
            <View style={styles.quickRepliesContainer}>
                <TouchableOpacity
                    style={styles.quickReplyButton}
                    onPress={() =>
                        onSend([
                            {
                                _id: Math.random(),
                                text: "Yes, It's Still Available.",
                                createdAt: new Date(),
                                user: { _id: 1, name: 'You' },
                            },
                        ])
                    }
                >
                    <Text style={styles.quickReplyText}>Yes, It's Still Available.</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.quickReplyButton}
                    onPress={() =>
                        onSend([
                            {
                                _id: Math.random(),
                                text: 'Price Is Negotiable',
                                createdAt: new Date(),
                                user: { _id: 1, name: 'You' },
                            },
                        ])
                    }
                >
                    <Text style={styles.quickReplyText}>Price Is Negotiable</Text>
                </TouchableOpacity>
            </View>
        );
    };

    const renderInputToolbar = (props: any) => (
        <View>
            {renderQuickReplies()}
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <TextInput
                    placeholder='Write text here'
                    style={{ width: "80%", height: 41, backgroundColor: '#FFFFFF', borderWidth: 0.5, borderColor: 'rgba(140,140,140,0.5)', marginLeft: 20, borderRadius: 7, paddingLeft: 15, fontFamily: fonts.PRe, }}
                />
                <TouchableOpacity style={{ width: 39, height: 39, borderRadius: 39 / 2, alignItems: 'center', justifyContent: 'center', backgroundColor: '#000000', marginLeft: 10 }} >
                    <Icons.sendIcon color="#fff" />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Custom Header */}
            <View style={styles.header}>



                <View style={{ flexDirection: 'row' }}>
                    <TouchableOpacity
                        onPress={goBack}
                        style={styles.backButton}>
                        <Icons.arrowBack color="#fff" />
                    </TouchableOpacity>
                    <Image
                        style={{ width: 40, height: 40, borderRadius: 40 / 2 }}
                        source={{ uri: "https://img.freepik.com/free-photo/happy-young-man-laughing_23-2148911860.jpg?semt=ais_hybrid&w=740&q=80" }}
                    />
                    <View style={{ marginLeft: 10 }}>
                        <Text style={styles.username}>Abdullah</Text>
                        <View style={styles.statusRow}>
                            <View style={styles.activeDot} />
                            <Text style={styles.activeText}>Active Now</Text>
                        </View>
                    </View>
                </View>

                <TouchableOpacity>
                    <Text style={styles.moreIcon}>⋯</Text>
                </TouchableOpacity>
            </View>

            {/* Product Card */}
            <TouchableOpacity
                onPress={() => navigate('ProductDetails')}
                style={styles.productCard} activeOpacity={0.9}>
                <Image source={{ uri: truckImage }} style={styles.productImage} />
                <View style={styles.productInfo}>
                    <Text style={styles.productTitle} numberOfLines={1}>
                        2007 Chevy Duramax - Low Miles
                    </Text>
                    <Text style={styles.productPrice}>$ 95000</Text>
                </View>
                <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>

            <GiftedChat
                messages={messages}
                onSend={(msgs) => onSend(msgs)}
                user={{
                    _id: 1,
                    name: 'You',
                }}
                renderBubble={renderBubble}
                renderSend={renderSend}
                renderInputToolbar={renderInputToolbar}
                placeholder="Write text here"
                alwaysShowSend
                scrollToBottom
                renderAvatar={() => { return null }}
                inverted={true}
                showUserAvatar={false}
                showAvatarForEveryMessage={false}
            />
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
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        backgroundColor: '#000'
    },
    backButton: {
        padding: 8,
    },




    username: {
        fontFamily: fonts.PBo,
        fontSize: 16,
        color: '#fff',
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    activeDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#fff',
    },
    activeText: {
        fontFamily: fonts.PRe,
        fontSize: 12,
        color: '#fff',
    },
    moreIcon: {
        fontSize: 24,
        color: '#fff',
        fontFamily: fonts.PBo,
        transform: [{ rotate: '90deg' }],
    },
    productCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        backgroundColor: '#FAFAFA',
    },
    productImage: {
        width: 60,
        height: 60,
        borderRadius: 6,
    },
    productInfo: {
        flex: 1,
        marginLeft: 12,
    },
    productTitle: {
        fontFamily: fonts.PMe,
        fontSize: 15,
        color: '#000',
    },
    productPrice: {
        fontFamily: fonts.PSBo,
        fontSize: 16,
        color: '#000',
        marginTop: 4,
    },
    arrow: {
        fontSize: 24,
        color: '#999',
    },
    quickRepliesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 12,
        paddingVertical: 8,
        gap: 8,
        backgroundColor: '#fff',
        // borderTopWidth: 1,
        // borderTopColor: '#eee',
    },
    quickReplyButton: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderWidth: 1,
        borderColor: '#000',
        borderRadius: 20,
    },
    quickReplyText: {
        fontFamily: fonts.PRe,
        fontSize: 13,
        color: '#000',
    },
    inputToolbar: {
        borderTopWidth: 1,
        borderTopColor: '#eee',
        backgroundColor: '#000',

    },
    inputPrimary: {
        borderRadius: 20,
        backgroundColor: '#F0F0F0',
    },
    sendButton: {
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 12,
    },
    sendText: {
        fontSize: 28,
        color: '#000',
    },
});

export default ChatDetails;