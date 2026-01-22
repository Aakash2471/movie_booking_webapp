import { useKeenSlider } from "keen-slider/react";
import { ShowList } from "../../model/data";
import "keen-slider/keen-slider.min.css";
import styles from './UpcomingMoviesCarousel.module.css';
import { useNavigate } from "react-router-dom";
import { ThumbsUp } from "lucide-react";


const UpcomingMoviesCarousel = () => {
  const navigate = useNavigate();
  const [sliderRef] = useKeenSlider<HTMLDivElement>({
    loop: true,
    mode: "free",
    slides: { perView: 1, spacing: 5 },
    created: (slider) => {
      const interval = setInterval(() => {
        slider.next();
      }, 3000); 

      slider.on("destroyed", () => clearInterval(interval));
    },
  });

  return (
    <section>
    
    <div className={styles.carouselWrapper}>
    <h3>COMING SOON IN CINEMAS</h3>
      <div ref={sliderRef} className="keen-slider">
        {ShowList.upcoming.map((movie, idx) => (
          <div key={idx} className={`keen-slider__slide ${styles.slide}`} onClick={() => navigate(`/movie-details/${movie.id}`)}>
            <img src={movie.cover} alt={movie.name} className={styles.movieImage} />
            <div className={styles.overlay}>
              <h3>{movie.name}</h3>
              <p>{movie.language} | {movie.genre}</p>
              <div className={styles.rating}><ThumbsUp size={20} color="#ffffff" strokeWidth={1.75} /> {movie.imdb_rating}K</div>
            </div>
          </div>
        ))}
      </div>
    </div>
    </section>
    
  );
};

export default UpcomingMoviesCarousel;
