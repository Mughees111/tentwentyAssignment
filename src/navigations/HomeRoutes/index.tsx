import { colors } from '../../theme/colors';
import { fonts } from '../../theme/fonts';
import { getFontSize, getHeight } from '../../theme/responsiveFun';


// import { useSelector } from 'react-redux';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text, View, TouchableOpacity, StyleSheet, Image, Platform } from 'react-native';

import { Icons } from '../../assets/icons/svgs';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Watch from '../../screens/Watch';
import WatchDetails from '../../screens/Watch/WatchDetails';
import GetTickets from '../../screens/Watch/GetTickets';
import SelectSeats from '../../screens/Watch/SelectSeats';
import SearchMovies from '../../screens/Watch/SearchMovies';

const Stack = createNativeStackNavigator();
const BottomTabs = createBottomTabNavigator();


const Home = () => {
    return <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1 }}>
        <Text>Navigate to Watch screen to see the movies list</Text>
    </View>
}


const WatchStack = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="WatchMain" component={Watch} />
            <Stack.Screen name="WatchDetails" component={WatchDetails} />
            <Stack.Screen name="SearchMovies" component={SearchMovies} />
        </Stack.Navigator>
    )
}

const TABS = [
    {
        name: "Home",
        component: Home,
        label: "Dashboard",
        icon: Icons.dashboardIcon,
    },
    {
        name: "WatchStack",
        component: WatchStack,
        label: "Watch",
        icon: Icons.watchBottomIcon,
    },
    {
        name: "Media",
        component: Home,
        label: "Media Library",
        icon: Icons.mediaLibraryBottomIcon,
    },
    {
        name: "More",
        component: Home,
        label: "More",
        icon: Icons.moreBottomIcon,
    },
]

const renderLabel = (label: string, focused: boolean) => (
    <Text style={focused ? styles.activeText : styles.inActiveText}>
        {label}
    </Text>
)


const BottomTabStack = () => {
    return (
        <BottomTabs.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveBackgroundColor: colors.primary,
                tabBarInactiveBackgroundColor: colors.primary,
                tabBarStyle: {
                    backgroundColor: colors.primary,
                    borderTopLeftRadius: 27,
                    borderTopRightRadius: 27,
                    overflow: 'hidden',
                    height: 75,
                },
            }}
        >
            {TABS.map(({ name, component, label, icon: Icon }) => (
                <BottomTabs.Screen
                    key={name}
                    name={name}
                    component={component}
                    options={{
                        tabBarLabel: ({ focused }) => renderLabel(label, focused),
                        tabBarIcon: ({ focused }) => (
                            <Icon
                                color={
                                    focused ? colors.textWhite : colors.primaryLight
                                }
                            />
                        ),
                    }}
                />
            ))}
        </BottomTabs.Navigator>
    )
}


const HomeRoutes = () => {
    return (
        <Stack.Navigator
            screenOptions={{ headerShown: false }}>
            <Stack.Screen name="BottomTabStack" component={BottomTabStack} />
            <Stack.Screen name="GetTickets" component={GetTickets} />
            <Stack.Screen name="SelectSeats" component={SelectSeats} />

        </Stack.Navigator>
    )
}

export default HomeRoutes


const styles = StyleSheet.create({
    inActiveText: {
        fontFamily: fonts.PRe,
        fontSize: getFontSize(10),
        color: colors.primaryLight,
        marginTop: getHeight(0.5)
    },
    activeText: {
        fontFamily: fonts.PSBo,
        fontSize: getFontSize(10),
        color: colors.textWhite,
        marginTop: getHeight(0.5)
    }
})