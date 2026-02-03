import React from 'react';
import { View, TextInput, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { getHeight } from '../../theme/responsiveFun';
import { Icons } from '../../assets/icons/svgs';
import { fonts } from '../../theme/fonts';


interface SearchBarProps {
    containerStyle?: StyleProp<ViewStyle>;
}
const SearchBar: React.FC<SearchBarProps> = ({ containerStyle }) => {
    return (
        <View style={[styles.inputContainer, containerStyle]}>
            <Icons.searchIcon />
            <TextInput
                placeholder="Search"
                style={{ flex: 1, fontSize: 12, color: '#5B5B5B', fontFamily: fonts.PRe }}
                placeholderTextColor="#999"
            />
        </View>
    );
}

const styles = StyleSheet.create({
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 19,
        paddingVertical: 12,
        gap: 10,
        marginTop: getHeight(2),
        alignSelf: 'center',
        width: "100%",
        height: 50,
        backgroundColor: '#F6F6F6',
        borderWidth: 1,
        borderColor: '#EEEEEE',
        borderRadius: 35,
    },
});

export default SearchBar