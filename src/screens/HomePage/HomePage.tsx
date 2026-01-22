import { useContext, useState } from "react";
import styles from "./HomePage.module.css";
import { CurrentUserContext } from "../../App";
import { Search } from "lucide-react";
import CurrentMoviesSection from "../../component/CurrentMoviesSection/CurrentMoviesSection";
import UpcomingMoviesCarousel from "../../component/UpcomingMoviesCarousel/UpcomingMoviesCarousel";
import { ShowList } from "../../model/data";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const { auth } = useContext(CurrentUserContext);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const movies = [...ShowList.movies, ...ShowList.upcoming];
  const cinemas = ShowList.cinemas;

  const handleSearch = () => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return;

    const matchedMovie = movies.find(movie =>
      movie.name.toLowerCase().includes(query)
    );

    if (matchedMovie) {
      setSearchQuery("");
      navigate(`/movie-details/${matchedMovie.id}`);
      return;
    }

    const matchedCinema = cinemas.some(cinema =>
      cinema.name.toLowerCase().includes(query) ||
      cinema.location.toLowerCase().includes(query)
    );

    if (matchedCinema) {
      setSearchQuery("");
      navigate(`/shows?search=${encodeURIComponent(query)}`);
      return;
    }
    alert("No results found");
  };

  return (
    <div className={styles.page}>
      
      <div className={styles.searchBarContainer}>
        <div className={styles.searchBar}>
          <Search strokeWidth={1.25} />
          <input
            type="text"
            placeholder="Search movies, venues or locations"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSearch()}
          />
        </div>
      </div>

      <div className={styles.welcomeContainer}>
        <h1 className={styles.welcomeText}>
          Welcome {auth.currentUser.name.split(".")[0]}
        </h1>
      </div>

      <UpcomingMoviesCarousel />
      <section>
        <h2 className={styles.sectionTitle}>RUNNING IN CINEMAS NOW</h2>
        <CurrentMoviesSection />
      </section>

      
    </div>
  );
};

export default HomePage;
