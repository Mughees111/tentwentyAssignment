import React, { useCallback, useState } from 'react'
import { Alert, FlatList, Image, ImageBackground, Platform, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { routes } from '../../Api/routes';
import { getRequest } from '../../Api';
import GeneralStatusBar from '../../components/common/GernalStatusBar';
import { Icons } from '../../assets/icons/svgs';
import { fonts } from '../../theme/fonts';
import { colors } from '../../theme/colors';
import { IMAGE_BASE_URL } from '../../Api/constants';
import { images } from '../../assets/images';
import { getHeight } from '../../theme/responsiveFun';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import PrimaryButton from '../../components/ui/PrimaryButton';
import SecondaryButton from '../../components/ui/SecondaryButton';
import AppContentWrapper from '../../components/common/AppContentWrapper';
import { goBack, navigate } from '../../navigations/navigations';

function formatReleaseDate(release_date: any): string {
    const date = new Date(release_date);

    return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "2-digit"
    });
}

function getGenreBackground(name: string) {
    switch (name.toLowerCase()) {
        case 'action':
            return colors.parrot;
        case 'fantasy':
            return colors.pink
        case 'thriller':
            return colors.purple
        default:
            return colors.yellow
    }


}


interface Genre {
    id: number;
    name: string;
}

interface ProductionCompany {
    id: number;
    logo_path: string | null;
    name: string;
    origin_country: string;
}

export interface MovieDetails {
    id: number;
    original_title: string;
    overview: string;
    poster_path: string | null;
    backdrop_path: string | null;
    release_date: string;
    runtime: number;
    vote_average: number;
    vote_count: number;
    genres: Genre[];
    tagline: string;
    status: string;
}


interface MovieItem {
    id: number;
    title: string;
    poster_path: string | null;
}




const WatchDetails: React.FC = (props: any) => {

    const [loading, setLoading] = useState<boolean>(false);
    const [data, setData] = useState<MovieDetails | null>(null);
    const insets = useSafeAreaInsets()


    const { movieId } = props.route.params;
    console.log('Movie ID:', movieId);


    const getDetails = async () => {
        setLoading(true);

        const onSuccess = (res: MovieDetails) => {
            console.log('DETAILS RESPONSE:', res);
            setData(res);
            setLoading(false);
        };

        const onError = () => {
            setLoading(false);
        };

        const route = `/${movieId}`; // correct
        await getRequest(null, route, onSuccess, onError);
    };

    React.useEffect(() => {
        getDetails();
    }, []);


    return (
        <View style={{ flex: 1, backgroundColor: colors.appBg, }}>
            <View style={{ height: getHeight(45), alignItems: 'center' }}>
                <Image
                    style={{ position: 'absolute', width: '100%', height: getHeight(45), top: 0 }}
                    source={{ uri: IMAGE_BASE_URL + data?.poster_path }}
                />
                <Image
                    style={{ width: '100%', height: "100%", position: 'absolute', bottom: 0 }}
                    source={images.detailsMask}
                />
                <View style={{ position: 'absolute', bottom: 50, alignItems: 'center', width: "100%", paddingHorizontal: 20 }}>
                    <Text style={styles.orignalTittle}>{data?.original_title}</Text>
                    <Text style={styles.releaseText}> In theaters {formatReleaseDate(data?.release_date)}</Text>
                    <PrimaryButton
                        // onPress={() => navigate('GetTickets')}
                        onPress={() => navigate('GetTickets', { movieName: data?.original_title, date: formatReleaseDate(data?.release_date) })}

                        style={{ marginTop: 20, width: "80%" }}
                        text="Get Tickets"
                    />
                    <SecondaryButton
                        onPress={() => Alert.alert('No trailer url exists in API response')}
                        style={{ marginTop: 10, width: "80%" }}
                        text="Watch Trailer"
                        leftIcon={<Icons.watchTrailerIcon />}
                    />
                </View>
                <StatusBar hidden={Platform.OS == 'android' ? true : false} barStyle="light-content" />
                <TouchableOpacity
                    onPress={goBack}
                    style={{ width: "100%", flexDirection: 'row', alignItems: 'center', marginTop: insets.top }}>
                    <Icons.backIcon />
                    <Text style={styles.watchText}>Watch</Text>
                </TouchableOpacity>
            </View>
            <ScrollView>
                <AppContentWrapper style={{ marginTop: 20 }} >
                    <Text style={styles.genresText}>Genres</Text>
                    <View>
                        <FlatList
                            horizontal={true}
                            data={data?.genres}
                            style={{ marginLeft: -10, marginTop: 10 }}
                            renderItem={({ item }) => (
                                <View style={[styles.genreCard, { backgroundColor: getGenreBackground(item.name) }]}>
                                    <Text style={styles.genreText}>{item.name}</Text>
                                </View>
                            )}
                        />
                    </View>

                    <View style={styles.seperator} />
                    <Text style={styles.genresText}>Overview</Text>
                    <Text style={styles.overviewText}>{data?.overview}</Text>

                </AppContentWrapper>
            </ScrollView>

        </View>
    )
}

const styles = StyleSheet.create({
    watchText: {
        fontSize: 20,
        fontFamily: fonts.PMe,
        color: colors.textWhite,
        marginLeft: 10,
    },
    orignalTittle: {
        fontSize: 20,
        fontFamily: fonts.PMe,
        color: colors.textWhite,

    },
    releaseText: {
        fontSize: 16,
        fontFamily: fonts.PMe,
        color: colors.textWhite,
        textAlign: 'center',
        alignSelf: 'center',
        marginTop: 5
    },
    genresText: {
        fontFamily: fonts.PMe,
        fontSize: 16,
        color: colors.primaryText
    },
    genreCard: {
        paddingHorizontal: 12,
        borderRadius: 20,
        height: 25,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 10
    },
    genreText: {
        fontFamily: fonts.PRe,
        fontSize: 14,
        color: colors.textWhite,
    },
    overviewText: {
        fontFamily: fonts.PRe,
        fontSize: 12,
        color: colors.textGrey,
    },
    seperator: {
        height: 1,
        backgroundColor: colors.grey,
        marginTop: 20,
        marginBottom: 20
    }
})

export default WatchDetails
