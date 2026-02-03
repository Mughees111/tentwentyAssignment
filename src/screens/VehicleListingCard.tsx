import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { fonts } from '../theme/fonts';

const VehicleListingCard = ({ title = "2007 Chevy D..", price = "95000", image = "" }) => {
    return (
        <TouchableOpacity style={styles.cardContainer} activeOpacity={0.8}>

            <Image
                source={{
                    uri: image || 'https://picsum.photos/200/200'
                }}
                style={styles.image}
                resizeMode="cover"
            />

            <Text style={styles.title} numberOfLines={1}>
                {title}
            </Text>

            <Text style={styles.price}>
                $ {price}
            </Text>

        </TouchableOpacity>
    );
};

export default VehicleListingCard;

const styles = StyleSheet.create({
    cardContainer: {
        width: 103,
        height: 123,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        padding: 6,
    },

    image: {
        width: '100%',
        height: 60,
        borderRadius: 6,
    },

    title: {
        marginTop: 6,
        fontFamily: fonts.PRe,
        fontSize: 12,
        color: '#000',
    },

    price: {
        marginTop: 2,
        fontFamily: fonts.PSBo,
        fontSize: 13,
        color: '#000',
    },
});
