import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import MoviesScreen from '../screens/MoviesScreen';
import SearchScreen from '../screens/SearchScreen';
import TVShowsScreen from '../screens/TVShowsScreen';

const Tab = createMaterialTopTabNavigator();

const TabNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarActiveTintColor: '#000',
                tabBarInactiveTintColor: '#999',
                tabBarIndicatorStyle: {
                    backgroundColor: '#000',
                    height: 3,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '600',
                    textTransform: 'none',
                },
                tabBarStyle: {
                    backgroundColor: '#fff',
                },
                tabBarItemStyle: {
                    flex: 1,
                },
            }}
        >
            <Tab.Screen
                name="Movies"
                component={MoviesScreen}
                options={{
                    tabBarLabel: 'Movies',
                }}
            />
            <Tab.Screen
                name="Search"
                component={SearchScreen}
                options={{
                    tabBarLabel: 'Search Results',
                }}
            />
            <Tab.Screen
                name="TV Shows"
                component={TVShowsScreen}
                options={{
                    tabBarLabel: 'TV Shows',
                }}
            />
        </Tab.Navigator>
    );
};

export default TabNavigator;