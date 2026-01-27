import React, { useMemo, useState } from 'react';
import {
    View,
    Text,
    TextInput,
    FlatList,
    Image,
    TouchableOpacity,
    StyleSheet,
    Dimensions,
} from 'react-native';
import { fonts } from '../../theme/fonts';
import { colors } from '../../theme/colors';
import { IMAGE_BASE_URL } from '../../Api/constants';
import { Icons } from '../../assets/icons/svgs';
import { goBack, navigate } from '../../navigations/navigations';


const { width } = Dimensions.get('window');



type SearchResult = {
    id: string;
    title: string;
    genre: string;
    imageUrl: string;
};



const SearchMovies = (props: any) => {

    const movieList = props.route.params?.data;

    const [searchText, setSearchText] = useState('');


    const filteredData = useMemo(() => {
        if (!searchText) return movieList;

        return movieList?.filter((item: any) =>
            item.title
                ?.toLowerCase()
                .includes(searchText.toLowerCase())
        );
    }, [searchText, movieList]);



    const renderItem = ({ item }: { item: SearchResult }) => (
        <TouchableOpacity
            onPress={() => navigate('WatchDetails', { movieId: item.id })}
            style={styles.itemContainer} activeOpacity={0.7}>
            <Image
                source={{ uri: IMAGE_BASE_URL + item.poster_path }}
                style={styles.poster}
                resizeMode="cover"
            />
            <View style={styles.textContainer}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.genre}>{item.genre}</Text>
            </View>
            <Text style={styles.dots}>⋯</Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            {/* Search Bar */}
            <View style={styles.searchBarContainer}>
                <View style={styles.inputWrapper}>

                    <Icons.searchIcon />

                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search movie"
                        placeholderTextColor="#999"
                        autoFocus
                        selectionColor="#202C43"
                        value={searchText}
                        onChangeText={setSearchText}
                    />
                    <TouchableOpacity
                        onPress={() => {
                            if (searchText.length > 1) setSearchText('');
                            else goBack();
                        }}
                        style={{ padding: 5, margin: -5 }} >
                        <Icons.crossIcon width={20} height={20} />
                    </TouchableOpacity>

                </View>
            </View>


            {/* Results */}
            <FlatList
                data={filteredData}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                ListHeaderComponent={
                    <Text style={styles.sectionTitle}>Top Results</Text>
                }
                contentContainerStyle={styles.listContent}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.appBgSecondary,
    },

    searchBarContainer: {
        backgroundColor: '#EFEFEF',
        paddingHorizontal: 16,
        paddingTop: 50,
        paddingBottom: 12,
    },

    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 10,
        paddingHorizontal: 12,
    },

    searchInput: {
        flex: 1,                // 👈 icons ke beech expand hoga
        paddingVertical: 12,
        paddingHorizontal: 10,  // text spacing
        fontSize: 16,
        color: '#000',
        fontFamily: fonts.PMe,
    },

    sectionTitle: {
        color: '#202C43',
        fontFamily: fonts.PMe,
        fontSize: 12,
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 8,
        backgroundColor: 'white',
    },

    listContent: {
        backgroundColor: colors.appBgSecondary,
        paddingBottom: 20,
    },

    itemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: colors.appBgSecondary,
    },

    poster: {
        width: 120,
        height: 100,
        borderRadius: 6,
        backgroundColor: '#ddd',
    },

    textContainer: {
        flex: 1,
        marginLeft: 16,
    },

    title: {
        color: colors.primaryText,
        fontFamily: fonts.PMe,
        fontSize: 16,
        marginBottom: 4,
    },

    genre: {
        color: colors.primaryText,
        fontFamily: fonts.PMe,
        fontSize: 13,
    },

    dots: {
        fontSize: 24,
        color: '#888',
        paddingHorizontal: 8,
        includeFontPadding: false,
        textAlignVertical: 'center',
    },
});

export default SearchMovies