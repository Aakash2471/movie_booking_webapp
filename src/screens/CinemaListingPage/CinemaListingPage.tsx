import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import styles from "./CinemaListingPage.module.css";
import { ShowList } from "../../model/data";
import { Search } from "lucide-react";

type ScreenGroup = {
  screenNumber: number;
  shows: any[];
};

type CinemaGroup = {
  cinemaId: string;
  cinemaName: string;
  location: string;
  screens: ScreenGroup[];
};

const CinemaListingPage = () => {
  const { movieId } = useParams<{ movieId?: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");

 
  useEffect(() => {
    const query = searchParams.get("search");
    if (query) {
      setSearchQuery(query);
    }
  }, [searchParams]);

 
  const moviesWithCinemas = useMemo(() => {
    return ShowList.movies.map(movie => {
      const cinemasPlaying = ShowList.cinemas
        .map(cinema => {
          const showsForMovie = cinema.shows.filter(
            show => show.movie.toString() === movie.id.toString()
          );

          if (!showsForMovie.length) return null;

          const screens = Array.from(
            new Set(showsForMovie.map(s => s.screen))
          ).map(screenNumber => ({
            screenNumber,
            shows: showsForMovie.filter(s => s.screen === screenNumber),
          }));

          return {
            cinemaId: cinema.id,
            cinemaName: cinema.name,
            location: cinema.location,
            screens,
          };
        })
        .filter(Boolean) as CinemaGroup[];

      return { ...movie, cinemas: cinemasPlaying };
    });
  }, []);

  const filteredMovies = moviesWithCinemas
    .map(movie => {
      const query = searchQuery.toLowerCase();

      const matchingCinemas = movie.cinemas.filter(cinema =>
        cinema.cinemaName.toLowerCase().includes(query) ||
        cinema.location.toLowerCase().includes(query)
      );

      const movieMatch = movie.name.toLowerCase().includes(query);

      if (movieMatch || matchingCinemas.length > 0) {
        return {
          ...movie,
          cinemas: movieMatch ? movie.cinemas : matchingCinemas,
        };
      }

      return null;
    })
    .filter(Boolean)
    .filter(m => !movieId || m!.id.toString() === movieId);

  return (
    <div className={styles.page}>

      <div className={styles.search}>
          <Search strokeWidth={1.25} />
          <input
            type="text"
            placeholder="Search movies, venues or locations"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
      {filteredMovies.map(movie => (
        <div key={movie!.id} className={styles.movieBlock}>
          <div className={styles.movieHeader}>
            <div>
              <h2>{movie!.name}</h2>
              <span className={styles.cert}>{movie!.certification}</span>
             </div>
            <p className={styles.meta}>
            {movie!.language} | {movie!.genre}
              </p>
          </div>

          

          {movie!.cinemas.map(cinema => (
            <div key={cinema.cinemaId} className={styles.cinemaCard}>
              <h3>{cinema.cinemaName}</h3>
              <p className={styles.location}>{cinema.location}</p>

              {cinema.screens.map(screen => (
                <div key={screen.screenNumber} className={styles.screenBlock}>
                  <p>Screen {screen.screenNumber}</p>

                  <div className={styles.showTimes}>
                    {screen.shows.map(show => (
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
          ))}
        </div>
      ))}
    </div>
  );
};

export default CinemaListingPage;
