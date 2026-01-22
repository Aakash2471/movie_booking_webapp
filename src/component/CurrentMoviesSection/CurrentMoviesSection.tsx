import { Star } from "lucide-react";
import { ShowList } from "../../model/data";
import styles from "./CurrentMoviesSection.module.css";
import { useNavigate } from "react-router-dom";

const CurrentMoviesSection = () => {
  const navigate = useNavigate()
  return (
    <div className={styles.grid}>
      {ShowList.movies.map((movie) => (
        <div className={styles.movieCard} key={movie.id} onClick={() => navigate(`/movie-details/${movie.id}`)}>
          <img src={movie.poster} alt={movie.name} />

          {/* overlay */}
          <div className={styles.overlay}>
            <h3>{movie.name}</h3>
            <p>{movie.language} | {movie.genre}</p>

            <div className={styles.rating}>
              <Star size={20} color="#ffc800ff" />
              <span>{movie.imdb_rating}</span>
            </div>
          </div>
        </div>
      ))}
      
    </div>
  );
};

export default CurrentMoviesSection;
