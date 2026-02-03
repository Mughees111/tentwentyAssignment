import { colors } from '../../theme/colors';
import { fonts } from '../../theme/fonts';
import { getFontSize, getHeight } from '../../theme/responsiveFun';


// import { useSelector } from 'react-redux';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text, View, TouchableOpacity, StyleSheet, Image, Platform } from 'react-native';

import { Icons } from '../../assets/icons/svgs';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../../screens/Home';
import ProductDetails from '../../screens/ProductDetails';
import ChatsScreen from '../../screens/Chats';
import ChatDetails from '../../screens/ChatDetails';


const Stack = createNativeStackNavigator();
const BottomTabs = createBottomTabNavigator();





const TABS = [
    {
        name: "Home",
        component: Home,
        label: "Home",
        icon: Icons.dashboardIcon,
    },
    {
        name: "Chat",
        component: ChatsScreen,
        label: "Chat",
        icon: Icons.chatBottomIcon,
    },
    {
        name: "Sell",
        component: Home,
        label: "Sell",
        icon: Icons.sellIcon,
    },
    {
        name: "MyListings",
        component: Home,
        label: "My Listings",
        icon: Icons.listingIcon,
    },
    {
        name: "Account",
        component: Home,
        label: "Account",
        icon: Icons.accountBottomIcon,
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
                                focused={focused}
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
            <Stack.Screen name="ProductDetails" component={ProductDetails} />
            <Stack.Screen name="ChatDetails" component={ChatDetails} />
        </Stack.Navigator>
    )
}

export default HomeRoutes


const styles = StyleSheet.create({
    inActiveText: {
        fontFamily: fonts.PMe,
        fontSize: getFontSize(10),
        color: colors.textWhite,
        marginTop: getHeight(0.5)
    },
    activeText: {
        fontFamily: fonts.PBo,
        fontSize: getFontSize(10),
        color: colors.textWhite,
        marginTop: getHeight(0.5)
    }
})