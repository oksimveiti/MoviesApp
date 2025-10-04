import { TMDB_API_KEY as API_KEY, TMDB_BASE_URL as BASE_URL, TMDB_IMAGE_BASE_URL as IMAGE_BASE_URL } from '@env';

export const TMDB_API_KEY = API_KEY;
export const TMDB_BASE_URL = BASE_URL;
export const TMDB_IMAGE_BASE_URL = IMAGE_BASE_URL;

export const MOVIE_CATEGORIES = [
    { label: 'Now Playing', value: 'now_playing' },
    { label: 'Popular', value: 'popular' },
    { label: 'Top Rated', value: 'top_rated' },
    { label: 'Upcoming', value: 'upcoming' }
];

export const TV_CATEGORIES = [
    { label: 'Airing Today', value: 'airing_today' },
    { label: 'On The Air', value: 'on_the_air' },
    { label: 'Popular', value: 'popular' },
    { label: 'Top Rated', value: 'top_rated' }
];


export const SEARCH_TYPES = [
    { label: 'Movie', value: 'movie' },
    { label: 'Multi', value: 'multi' },
    { label: 'TV', value: 'tv' }
];