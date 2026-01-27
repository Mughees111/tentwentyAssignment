import React, { useCallback, useEffect, useState } from 'react';
import {
    Text, View, StyleSheet, TouchableOpacity, Image, FlatList, ListRenderItem,
} from 'react-native';

import GeneralStatusBar from '../../components/common/GernalStatusBar';
import { fonts } from '../../theme/fonts';
import { colors } from '../../theme/colors';
import { Icons } from '../../assets/icons/svgs';
import { getHeight } from '../../theme/responsiveFun';
import { images } from '../../assets/images';
import { getRequest } from '../../Api';
import { routes } from '../../Api/routes';
import Loader from '../../components/common/Loader';
import { IMAGE_BASE_URL } from '../../Api/constants';
import { navigate } from '../../navigations/navigations';

interface MovieItem {
    id: number;
    title: string;
    poster_path: string | null;
}

interface ApiResponse {
    results: MovieItem[];
}

const Watch: React.FC = () => {
    const [loading, setLoading] = useState<boolean>(false);
    const [data, setData] = useState<MovieItem[]>([]);


    const getList = useCallback(async () => {
        setLoading(true);

        const onSuccess = (res: ApiResponse) => {
            setData(res?.results ?? []);
            setLoading(false);
        };

        const onError = () => {
            setLoading(false);
        };

        await getRequest(null, routes.upcoming, onSuccess, onError);
    }, []);

    useEffect(() => {
        getList();
    }, [getList]);


    const renderItem: ListRenderItem<MovieItem> = useCallback(
        ({ item }) => {
            if (!item.poster_path) return null;

            return (
                <TouchableOpacity
                    onPress={() => navigate('WatchDetails', { movieId: item.id })}
                    style={styles.card} activeOpacity={0.8}>
                    <Image
                        source={{ uri: IMAGE_BASE_URL + item.poster_path }}
                        style={styles.poster}
                        resizeMode="cover"
                    />
                    <Image source={images.moviesMask} style={styles.mask} />
                    <Text style={styles.title} numberOfLines={2}>
                        {item.title}
                    </Text>
                </TouchableOpacity>
            );
        },
        []
    );


    return (
        <View style={styles.container}>
            {loading && <Loader />}
            <GeneralStatusBar />

            <View style={styles.header}>
                <Text style={styles.watchText}>Watch</Text>
                <TouchableOpacity
                    onPress={() => navigate('SearchMovies', { data: data })}
                >
                    <Icons.searchIcon />
                </TouchableOpacity>
            </View>

            <FlatList
                data={data}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContainer}
                initialNumToRender={5}
                maxToRenderPerBatch={5}
                windowSize={7}
                removeClippedSubviews
            />
        </View>
    );
};


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.appBg,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '88%',
        alignSelf: 'center',
    },
    watchText: {
        fontSize: 22,
        fontFamily: fonts.PMe,
        color: colors.primaryText,
    },
    listContainer: {
        paddingTop: 20,
        backgroundColor: colors.appBgSecondary,
    },
    card: {
        width: '90%',
        height: getHeight(22),
        alignSelf: 'center',
        borderRadius: 10,
        marginBottom: 20,
        overflow: 'hidden',
    },
    poster: {
        width: '100%',
        height: '100%',
    },
    mask: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        bottom: 0,
    },
    title: {
        fontSize: 18,
        color: colors.textWhite,
        fontFamily: fonts.PMe,
        position: 'absolute',
        bottom: 20,
        left: 15,
    },
});

export default Watch;
