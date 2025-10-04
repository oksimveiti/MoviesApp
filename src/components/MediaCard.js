import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { TMDB_IMAGE_BASE_URL } from '../constants/config';

const MediaCard = ({ item, onPress, mediaType }) => {
    const title = item.title || item.name;

    const releaseDate = item.release_date || item.first_air_date || '';

    const imageUrl = item.poster_path
        ? `${TMDB_IMAGE_BASE_URL}${item.poster_path}`
        : '<https://via.placeholder.com/500x750?text=No+Image>';

    return (
        <View style={styles.card}>
            <Image
                source={{ uri: imageUrl }}
                style={styles.image}
                resizeMode="cover"
            />
            <View style={styles.info}>
                <Text style={styles.title} numberOfLines={2}>
                    {title}
                </Text>
                <Text style={styles.detail}>
                    Popularity: {item.popularity ? item.popularity.toFixed(3) : 'N/A'}
                </Text>
                <Text style={styles.detail}>
                    Release Date: {releaseDate || 'N/A'}
                </Text>
                <TouchableOpacity style={styles.button} onPress={onPress}>
                    <Text style={styles.buttonText}>More Details</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 8,
        marginVertical: 8,
        marginHorizontal: 16,
        padding: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    image: {
        width: 100,
        height: 150,
        borderRadius: 5,
    },
    info: {
        flex: 1,
        marginLeft: 10,
        justifyContent: 'space-between',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    detail: {
        fontSize: 14,
        color: '#666',
        marginBottom: 3,
    },
    button: {
        backgroundColor: '#00BCD4',
        padding: 10,
        borderRadius: 5,
        alignItems: 'center',
        marginTop: 5,
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 14,
    },
});

export default MediaCard;
