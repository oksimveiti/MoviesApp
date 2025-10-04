import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    ActivityIndicator,
    StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { fetchTVShows } from '../api/tmdb';
import { TV_CATEGORIES } from '../constants/config';
import MediaCard from '../components/MediaCard';
import Dropdown from '../components/Dropdown';

const TVShowsScreen = () => {
    const [selectedCategory, setSelectedCategory] = useState('popular');
    const [tvShows, setTVShows] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const navigation = useNavigation();

    useEffect(() => {
        loadTVShows();
    }, [selectedCategory]);

    const loadTVShows = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await fetchTVShows(selectedCategory);
            setTVShows(data);
        } catch (err) {
            setError('Failed to load TV shows. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleCategoryChange = (category) => {
        console.log('Category changed to:', category);
        setSelectedCategory(category);
    };

    const handleTVShowPress = (tvId) => {
        navigation.navigate('Details', { id: tvId, type: 'tv' });
    };

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#00BCD4" />
                <Text style={styles.loadingText}>Loading TV shows...</Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.centerContainer}>
                <Text style={styles.errorText}>{error}</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Dropdown
                selectedValue={selectedCategory}
                onValueChange={handleCategoryChange}
                items={TV_CATEGORIES}
            />
            <FlatList
                data={tvShows}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <MediaCard
                        item={item}
                        onPress={() => handleTVShowPress(item.id)}
                        mediaType="tv"
                    />
                )}
                contentContainerStyle={styles.listContent}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
    },
    loadingText: {
        marginTop: 10,
        fontSize: 16,
        color: '#666',
    },
    errorText: {
        fontSize: 16,
        color: 'red',
        textAlign: 'center',
        padding: 20,
    },
    listContent: {
        paddingBottom: 20,
    },
});

export default TVShowsScreen;