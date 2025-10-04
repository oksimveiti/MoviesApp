import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { searchMedia } from '../api/tmdb';
import { SEARCH_TYPES } from '../constants/config';
import MediaCard from '../components/MediaCard';
import Dropdown from '../components/Dropdown';

const SearchScreen = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [searchType, setSearchType] = useState('movie');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [hasSearched, setHasSearched] = useState(false);

    const navigation = useNavigation();


    const handleSearch = async () => {

        if (searchQuery.trim() === '') {
            setError('Movie/TV show name is required');
            return;
        }

        try {
            setLoading(true);
            setError('');
            setHasSearched(true);
            console.log('Searching for:', searchQuery, 'Type:', searchType);
            const data = await searchMedia(searchQuery, searchType);
            console.log('Results:', data.length);
            setResults(data);
        } catch (err) {
            setError('Search failed. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };


    const handleInputChange = (text) => {
        setSearchQuery(text);
        if (error) setError('');
    };


    const handleItemPress = (id, type) => {

        navigation.navigate('Details', { id, type });
    };


    const renderPrompt = () => {
        if (!hasSearched) {
            return (
                <View style={styles.promptContainer}>
                    <Text style={styles.promptText}>Please initiate a search</Text>
                </View>
            );
        }
        return null;
    };

    return (
        <View style={styles.container}>
            {/* Search Form */}
            <View style={styles.formContainer}>
                <Text style={styles.label}>
                    Search Movie/TV Show Name<Text style={styles.required}>*</Text>
                </Text>
                <TextInput
                    style={[styles.input, error ? styles.inputError : null]}
                    placeholder="i.e. James Bond, CSI"
                    value={searchQuery}
                    onChangeText={handleInputChange}
                    onSubmitEditing={handleSearch}
                />

                <Text style={styles.label}>
                    Choose Search Type<Text style={styles.required}>*</Text>
                </Text>

                {/* Row container for dropdown and search button */}
                <View style={styles.searchRow}>
                    <View style={styles.dropdownContainer}>
                        <Dropdown
                            selectedValue={searchType}
                            onValueChange={setSearchType}
                            items={SEARCH_TYPES}
                        />
                    </View>
                    <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
                        <Text style={styles.searchButtonText}>🔍 Search</Text>
                    </TouchableOpacity>
                </View>

                {error ? <Text style={styles.errorText}>{error}</Text> : null}
            </View>

            {/* Loading State */}
            {loading && (
                <View style={styles.centerContainer}>
                    <ActivityIndicator size="large" color="#00BCD4" />
                </View>
            )}

            {/* Search Results */}
            {!loading && hasSearched && (
                <FlatList
                    data={results}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <MediaCard
                            item={item}
                            onPress={() =>
                                handleItemPress(item.id, item.media_type || searchType)
                            }
                            mediaType={item.media_type || searchType}
                        />
                    )}
                    ListEmptyComponent={
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyText}>No results found</Text>
                        </View>
                    }
                    contentContainerStyle={styles.listContent}
                />
            )}

            {/* Prompt Message */}
            {renderPrompt()}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    formContainer: {
        backgroundColor: '#fff',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
    },
    label: {
        fontSize: 16,
        marginBottom: 5,
        color: '#333',
    },
    required: {
        color: 'red',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        padding: 12,
        fontSize: 16,
        backgroundColor: '#f9f9f9',
        marginBottom: 10,
    },
    inputError: {
        borderColor: 'red',
    },
    errorText: {
        color: 'red',
        fontSize: 14,
        marginTop: 10,
    },
    searchRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginTop: 10,
    },
    dropdownContainer: {
        flex: 1,
    },
    searchButton: {
        backgroundColor: '#00BCD4',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 5,
        alignItems: 'center',
        justifyContent: 'center',
    },
    searchButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    promptContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    promptText: {
        fontSize: 18,
        color: '#666',
    },
    emptyContainer: {
        padding: 20,
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 16,
        color: '#666',
    },
    listContent: {
        paddingBottom: 20,
    },
});

export default SearchScreen;