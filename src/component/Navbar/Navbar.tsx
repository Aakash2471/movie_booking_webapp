import { NavLink, useNavigate } from "react-router-dom";
import styles from './Navbar.module.css'
import { ChevronLeft, CircleUser, Clapperboard, House } from "lucide-react";
const Navbar = () => {
  const navigate = useNavigate();
  return (
      <nav className={styles.navigator}>
      <div className={styles.backBtn} onClick={() => navigate(-1)}>
          <ChevronLeft size={40} color="#ffffff" strokeWidth={2.75} />
      </div>
        <div className={styles.nav_buttons_container}>
            <NavLink to="/home" className={styles.nav_buttons}><House color="#ffffff" strokeWidth={1.75} /><p>Home</p></NavLink>
            <NavLink to="/shows" className={styles.nav_buttons}><Clapperboard color="#ffffff" strokeWidth={1.75} /><p>Shows</p></NavLink>
            <NavLink to="/profile" className={styles.nav_buttons}><CircleUser color="#ffffff" strokeWidth={1.75} /><p>Profile</p></NavLink>
        </div>
    </nav>
    );
};

export default Navbar;
