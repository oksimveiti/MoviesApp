import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    Image,
    ScrollView,
    ActivityIndicator,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { fetchMovieDetails, fetchTVDetails } from '../api/tmdb';
import { TMDB_IMAGE_BASE_URL } from '../constants/config';

const DetailsScreen = () => {
    const [details, setDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    const route = useRoute();
    const navigation = useNavigation();
    const { id, type } = route.params;

    useEffect(() => {
        loadDetails();
    }, []);


    const loadDetails = async () => {
        try {
            setLoading(true);
            setError(null);

            console.log('Loading details for:', type, id);
            const data =
                type === 'movie'
                    ? await fetchMovieDetails(id)
                    : await fetchTVDetails(id);

            setDetails(data);
        } catch (err) {
            setError('Failed to load details. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };


    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#00BCD4" />
                <Text style={styles.loadingText}>Loading details...</Text>
            </View>
        );
    }


    if (error || !details) {
        return (
            <View style={styles.centerContainer}>
                <Text style={styles.errorText}>{error || 'No details found'}</Text>
            </View>
        );
    }


    const title = details.title || details.name;
    const releaseDate = details.release_date || details.first_air_date || 'N/A';
    const imageUrl = details.poster_path
        ? `${TMDB_IMAGE_BASE_URL}${details.poster_path}`
        : '<https://via.placeholder.com/500x750?text=No+Image>';

    return (
        <ScrollView style={styles.container}>
            {/* Back Button */}
            <View style={styles.headerContainer}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Text style={styles.chevron}>‹</Text>
                    <Text style={styles.backButtonText}>Back to List</Text>
                </TouchableOpacity>
            </View>

            {/* Title */}
            <Text style={styles.title}>{title}</Text>

            {/* Poster Image */}
            <Image
                source={{ uri: imageUrl }}
                style={styles.image}
                resizeMode="contain"
            />

            {/* Overview/Description */}
            <Text style={styles.overview}>{details.overview}</Text>

            {/* Additional Info */}
            <Text style={styles.info}>
                Popularity: {details.popularity ? details.popularity.toFixed(3) : 'N/A'}{' '}
                | Release Date: {releaseDate}
            </Text>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 16,
        paddingTop: 50,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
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
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 10,
        paddingBottom: 10,
        borderBottomWidth: 0.5,
        borderBottomColor: '#ddd',
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    chevron: {
        color: '#007AFF',
        fontSize: 34,
        fontWeight: 400,
        marginRight: 2,
        marginTop: -2,
    },
    backButtonText: {
        color: '#007AFF',
        fontSize: 17,
    },
    headerTitle: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#000',
        flex: 1,
        textAlign: 'center',
        paddingHorizontal: 40,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: 10,
    },
    image: {
        width: '100%',
        height: 400,
        marginVertical: 20,
    },
    overview: {
        fontSize: 16,
        lineHeight: 24,
        color: '#333',
        textAlign: 'justify',
        marginBottom: 20,
        paddingHorizontal: 16,
    },
    info: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
    },
});

export default DetailsScreen;
