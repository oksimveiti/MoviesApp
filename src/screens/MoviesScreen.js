import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    ActivityIndicator,
    StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { fetchMovies } from '../api/tmdb';
import { MOVIE_CATEGORIES } from '../constants/config';
import MediaCard from '../components/MediaCard';
import Dropdown from '../components/Dropdown';

const MoviesScreen = () => {
    const [selectedCategory, setSelectedCategory] = useState('now_playing');
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const navigation = useNavigation();

    useEffect(() => {
        loadMovies();
    }, [selectedCategory]);

    const loadMovies = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await fetchMovies(selectedCategory);
            console.log('Movies loaded:', data.length);
            setMovies(data);
        } catch (err) {
            setError('Failed to load movies. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleCategoryChange = (category) => {
        setSelectedCategory(category);
    };

    const handleMoviePress = (movieId) => {
        navigation.navigate('Details', { id: movieId, type: 'movie' });
    };

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#00BCD4" />
                <Text style={styles.loadingText}>Loading movies...</Text>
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
                items={MOVIE_CATEGORIES}
            />
            <FlatList
                data={movies}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <MediaCard
                        item={item}
                        onPress={() => handleMoviePress(item.id)}
                        mediaType="movie"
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

export default MoviesScreen;