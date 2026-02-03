import React from 'react';
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    StyleSheet,
    Dimensions,
    TextInput,
} from 'react-native';
import { Icons } from '../../assets/icons/svgs';
import { getHeight, getWidth } from '../../theme/responsiveFun';
import { fonts } from '../../theme/fonts';
import { TruckPost } from '../../types';



const { width } = Dimensions.get('window');
const CARD_WIDTH = Math.min(344, width - 32);


interface Props {
    data: TruckPost;
}

const TruckPostCard: React.FC<Props> = ({ data }) => {
    const {
        user,
        timeAgo,
        title,
        description,
        images,
        price,
        likes,
        commentsCount,
        recentComment,
    } = data;
    return (
        <View style={styles.mainContainer}>
            {/* Header - User + Time */}
            <View style={styles.header}>
                <View style={{ flexDirection: 'row' }}>
                    <Image
                        style={{ width: 50, height: 50, borderRadius: 50 / 2 }}
                        source={{ uri: user.avatar }}
                    />
                    <View style={{ marginLeft: 10 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Text style={styles.nameText}>{user.name}</Text>
                            <Icons.verifiedBadgeIcon style={{ marginLeft: getWidth(1) }} />
                        </View>

                        <View style={styles.locationRow}>
                            <Text style={styles.cityText}>Lahore</Text>
                            <View style={styles.dot} />
                            <Text style={styles.timeText}>2 hours ago</Text>
                        </View>
                    </View>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', }}>
                    <TouchableOpacity style={{ padding: 5, margin: -5 }} >
                        <Icons.postFavIcon />
                    </TouchableOpacity>
                    <TouchableOpacity style={{ padding: 5, margin: -5, marginLeft: 7 }} >
                        <Icons.more3DotsIcon />
                    </TouchableOpacity>

                </View>
            </View>
            <Text style={styles.title}>2007 Chevy Duramax - Low Miles</Text>
            <Text style={styles.description} numberOfLines={2} ellipsizeMode="tail">
                {description}
            </Text>

            {/* Images Grid */}
            <View style={styles.imageGrid}>
                <Image
                    source={{ uri: images[0] }}
                    style={styles.mainImage}
                    resizeMode="cover"
                />
                <View style={styles.smallImagesContainer}>
                    <Image
                        source={{ uri: images[1] }}
                        style={styles.smallImage}
                    />
                    <Image
                        source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFM3uQgwM5kEX7tEzJAg2a0J5b4KGgHbGeHw&s' }}
                        style={styles.smallImage}
                    />
                    <Image
                        source={{ uri: 'https://images.stockcake.com/public/2/0/1/20103b6a-b0b0-459f-92a5-e15312a0d164_large/truck-in-field-stockcake.jpg' }}
                        style={styles.smallImage}
                    />
                    <View style={styles.moreOverlay}>
                        <Text style={styles.moreText}>+3 More</Text>
                    </View>
                </View>
            </View>

            {/* Price + Actions */}
            <View style={styles.priceActionsRow}>
                <Text style={styles.price}>${price}</Text>

                <View style={styles.actionsContainer}>
                    <View style={styles.likeComment}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Icons.postFavIcon style={{ marginRight: -5 }} />
                            <Text style={styles.likeText}>  29</Text>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Icons.commentIcon />
                            <Text style={styles.commentCount}>04</Text>
                        </View>
                    </View>

                    <TouchableOpacity style={styles.messageButton}>
                        <Text style={styles.messageText}>Message</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Sample Comment */}
            <View style={styles.commentContainer}>
                <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
                    <Image
                        style={{ width: 38, height: 38, borderRadius: 38 / 2 }}
                        source={{ uri: 'https://images.unsplash.com/photo-1654110455429-cf322b40a906?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YXZhdGFyfGVufDB8fDB8fHww' }}
                    />
                    <View style={{ marginLeft: 8 }}>
                        <View style={styles.commentHeader}>
                            <Text style={styles.commentAuthor}>Jack Turbo</Text>
                            <Text style={styles.commentTime}>2 hours ago</Text>
                        </View>
                        <Text style={styles.commentText}>
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...
                        </Text>
                    </View>
                </View>

            </View>

            <Text style={styles.viewAllComments}>View all Comments</Text>

            {/* Comment Input */}
            <View style={styles.commentInput} >
                <TextInput
                    style={{ width: "90%", height: "100%" }}
                    placeholder='Write a comment..'
                />
                <Icons.sendIcon />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    mainContainer: {
        width: CARD_WIDTH,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#DADADA',
        borderRadius: 10,
        padding: 13,
        gap: 12,
        marginTop:getHeight(2)
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },

    nameText: {
        fontFamily: fonts.PMe,
        fontSize: 14,
        lineHeight: 21,
        color: '#000000',
    },

    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },

    cityText: {
        fontFamily: fonts.PRe,
        fontSize: 12,
        // lineHeight: 18,
        color: '#ABABAB',
    },

    dot: {
        width: 5,
        height: 5,
        borderRadius: 2.5,
        backgroundColor: '#D9D9D9',
    },

    timeText: {
        fontFamily: fonts.PRe,
        fontSize: 12,
        // lineHeight: 18,
        color: '#ABABAB',
    },

    title: {
        fontFamily: fonts.PBo,
        fontSize: 16,
        lineHeight: 24,
        color: '#000000',
    },

    description: {
        fontFamily: fonts.PRe,
        fontSize: 14,
        lineHeight: 21,
        color: '#333333',
    },

    imageGrid: {
        flexDirection: 'row',
        gap: 8,
        height: 180,
    },

    mainImage: {
        flex: 1,
        borderRadius: 2,
    },

    smallImagesContainer: {
        width: CARD_WIDTH * 0.38,
        gap: 5,
    },

    smallImage: {
        flex: 1,
        borderRadius: 2,
    },

    moreOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.5)',
        borderRadius: 6,
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 20
    },

    moreText: {
        fontFamily: fonts.PBo,
        fontSize: 16,
        color: '#FFFFFF',
    },

    priceActionsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    price: {
        fontFamily: fonts.PBo,
        fontSize: 22,
        lineHeight: 33,
        color: '#000000',
    },

    actionsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },

    likeComment: {
        flexDirection: 'row',
        gap: 12,
    },

    likeText: {
        fontFamily: fonts.PRe,
        fontSize: 16,
        color: '#000000',
    },

    commentCount: {
        fontFamily: fonts.PRe,
        fontSize: 16,
        color: '#000000',
    },

    messageButton: {
        backgroundColor: '#000000',
        borderRadius: 6,
        paddingVertical: 11,
        paddingHorizontal: 16,
        justifyContent: 'center',
        alignItems: 'center',
        minWidth: 87,
    },

    messageText: {
        fontFamily: fonts.PRe,
        fontSize: 12,
        color: '#FFFFFF',
    },

    commentContainer: {
        backgroundColor: '#F6F6F6',
        borderWidth: 1,
        borderColor: '#E6E6E6',
        borderRadius: 5,
        padding: 10,
        gap: 4,
    },

    commentHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },

    commentAuthor: {
        fontFamily: fonts.PBo,
        fontSize: 12,
        lineHeight: 18,
        color: '#000000',
    },

    commentTime: {
        fontFamily: fonts.PRe,
        fontSize: 8,
        lineHeight: 12,
        color: '#ABABAB',
    },

    commentText: {
        fontFamily: fonts.PRe,
        fontSize: 10,
        lineHeight: 15,
        color: '#000000',
        width: getWidth(62)
    },

    viewAllComments: {
        fontFamily: fonts.PRe,
        fontSize: 12,
        lineHeight: 18,
        color: '#000000',
        textDecorationLine: 'underline',
        alignSelf: 'center'
    },

    commentInput: {
        height: 50,
        backgroundColor: '#F6F6F6',
        borderWidth: 1,
        borderColor: '#DADADA',
        borderRadius: 5,
        paddingLeft: 10,


        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 19,
        paddingVertical: 12,
        gap: 10,
        alignSelf: 'center',
        width: "100%",





    },
});

export default TruckPostCard;