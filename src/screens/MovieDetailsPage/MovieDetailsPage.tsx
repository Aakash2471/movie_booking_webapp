import { useParams, useNavigate } from "react-router-dom";
import styles from "./MovieDetailsPage.module.css";
import { ShowList, type CinemaProperties, type ShowProperties } from "../../model/data";

const MovieDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const allMovies = [...ShowList.movies,...ShowList.upcoming];
  console.log(allMovies);
  
  const movie = allMovies.find(m => m.id === id);
  const cinemas = ShowList.cinemas;
  const getCinemasForMovie = (cinemas: CinemaProperties[], movieId: string) => {
  return cinemas
    .map(cinema => {
      const movieShows = cinema.shows.filter(
        (show:ShowProperties) => show.movie === movieId
      );

      if (movieShows.length === 0) return null;

      return {
        ...cinema,
        shows: movieShows,
      };
    })
    .filter(Boolean);
};

  const cinemasForMovie = getCinemasForMovie(cinemas, id!);

  if (!movie) return <p>Movie not found</p>;

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <div className={styles.left}>
          <div className={styles.profile}>
            <img src={movie.poster} className={styles.poster} />

            <div>
              <h1>{movie.name}</h1>
              <p>{movie.language} | {movie.genre}</p>
              <p className={styles.cert}>{movie.certification}</p>
              <p>{movie.duration_minutes} min</p>
              <p>⭐ {movie.imdb_rating}</p>
            </div>
          </div>

          <section>
            <h2>Synopsis</h2>
            <p>{movie.synopsis}</p>
          </section>

          <section className={styles.section}>
                <h2>Cast</h2>

                <div className={styles.castList}>
                    {movie.cast.map((actor, index) => (
                     <span key={index} className={styles.castItem}>
                            {actor}
                    </span>
                    ))}
                </div>
            </section>
            
            <section className={styles.section}>
                <h2>Crew</h2>
                <p>Director: {movie.director}</p>
                <p>Producer: {movie.producer.join(', ')}</p>
                <p>Music: {movie.music}</p>
            </section>
        </div>


    
        <div className={styles.right}>
        <div
        className={styles.cover}
        style={{ backgroundImage: `url(${movie.cover})` }}/>
        <h2>Available Shows</h2>  
        {
          cinemasForMovie.length===0 ? (<h3>No Shows Available</h3>)
        : 
          
          cinemasForMovie.map(cinema => (
            <div key={cinema!.id} className={styles.cinemaCard}>
              <h3>{cinema!.name}</h3>
              <p className={styles.screen}>Screen {cinema!.shows[0].screen}</p>
              <p className={styles.location}>{cinema!.location}</p>
              
              <div className={styles.showTimes}>
                {cinema!.shows.map(show => (
                  <button
                    key={show.id}
                    onClick={() => navigate(`/booking/${show.id}`)}
                  >
                    {show.time}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieDetailsPage;
