export const TMDB_CONFIG ={
    BASE_URL:'https://api.themoviedb.org/3',
    API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
    headers:{
        accept:'application/json',
        Authorization:`Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`
    }
}

export const fetchMovies = async ({query}: {query:string}) => {
    const endpoint =  query
    ?`${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
    :`${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;
    
    const response = await fetch (endpoint,{
        method:'GET',
        headers:TMDB_CONFIG.headers,
    });
    if(!response.ok){
// @ts-ignore
        throw new Error('Failed to fetch movies',response.statusText);
    }
    const data = await response.json();
    return data.results;
}

export const  fetchMovieDetails =async(movieId:string):Promise<MovieDetails> =>
    {
    try{
        const response = await fetch(`${TMDB_CONFIG.BASE_URL}/movie/${movieId}?api_key=${TMDB_CONFIG.API_KEY}`,{
                method:'GET',
                headers: TMDB_CONFIG.headers,

        });
    
    if (!response.ok) throw new Error('Failed to Fetch Movie Details');

    const data = await response.json();
    return data;
}
    catch(error){
        console.log(error);
        throw error;
    }
}
// const url = 'https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc';
// const options = {
//   method: 'GET',
//   headers: {
//     accept: 'application/json',
//     Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4OGU0YzIwZGVlNjFkMGIwOGNjMDU0ZWRjOTI3MzIyYiIsIm5iZiI6MTc1NDI5MTQ1NS41MTksInN1YiI6IjY4OTA1Y2ZmYzc3NDU0ZWI5MTExZTAyZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.2B4DAikVDvatcJswv74A9cq15qWAlq7O4VzAEOz3dUo'
//   }
// };

// fetch(url, options)
//   .then(res => res.json())
//   .then(json => console.log(json))
//   .catch(err => console.error(err));