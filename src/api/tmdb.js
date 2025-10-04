import axios from "axios";
import { TMDB_API_KEY, TMDB_BASE_URL} from "../constants/config";

export const fetchMovies = async (category) => {
    try {
        const response = await axios.get(
            `${TMDB_BASE_URL}/movie/${category}`,
            {
                params: {
                    api_key: TMDB_API_KEY,
                    language: "en-US",
                    page: 1,
                }
            }
        );
        return response.data.results;
    } catch (error) {
        console.error('Error fetching movies', error);
        throw error;
    }
};

export const fetchTVShows = async (category) => {
    try {
        const response = await axios.get(
            `${TMDB_BASE_URL}/tv/${category}`,
            {
                params: {
                    api_key: TMDB_API_KEY,
                    language: 'en-US',
                    page: 1
                }
            }
        );
        return response.data.results;
    } catch (error) {
        console.error('Error fetching TV shows:', error);
        throw error;
    }
};

export const searchMedia = async (query, type) => {
    try {
        const response = await axios.get(
            `${TMDB_BASE_URL}/search/${type}`,
            {
                params: {
                    api_key: TMDB_API_KEY,
                    language: 'en-US',
                    query: query,
                    page: 1
                }
            }
        );
        return response.data.results;
    } catch (error) {
        console.error('Error searching media:', error);
        throw error;
    }
};

export const fetchMovieDetails = async (movieId) => {
    try {
        const response = await axios.get(
            `${TMDB_BASE_URL}/movie/${movieId}`,
            {
                params: {
                    api_key: TMDB_API_KEY,
                    language: 'en-US'
                }
            }
        );
        return response.data;
    } catch (error) {
        console.error('Error fetching movie details:', error);
        throw error;
    }
};

export const fetchTVDetails = async (tvId) => {
    try {
        const response = await axios.get(
            `${TMDB_BASE_URL}/tv/${tvId}`,
            {
                params: {
                    api_key: TMDB_API_KEY,
                    language: 'en-US'
                }
            }
        );
        return response.data;
    } catch (error) {
        console.error('Error fetching TV details:', error);
        throw error;
    }
};