import { useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./ProfilePage.module.css";
import { CurrentUserContext } from "../../App";
import { BookingRegistry } from "../../model/BookingRegistry";
import { loadBookings } from "../../utility/loadData";
import MovieTicket from "../../component/MovieTicket/MovieTicket";

const ProfilePage = () => {
  const { auth, setAuth } = useContext(CurrentUserContext);
  const navigate = useNavigate();
  const userId = auth.currentUser.id;

  const [bookings, setBookings] = useState<any[]>([]);

  useEffect(() => {
    const fetchBookings = async () => {
      await loadBookings();
      setBookings(
        BookingRegistry.filter(b => b.user_id === userId)
      );
    };
    fetchBookings();
  }, [userId]);

  const today = new Date().getTime();

  const upcomingBookings = useMemo(
    () =>
      bookings.filter(
        b => new Date(b.date).getTime() >= today
      ),
    [bookings, today]
  );

  const bookingHistory = useMemo(
    () => bookings,
    [bookings]
  );

  const logout = () => {
  
  const confirmed = window.confirm("Do you want to log out from the App?");
  if (!confirmed) return;
    localStorage.removeItem("auth");
    setAuth({
      isLoggedIn: false,
      currentUser: {
        id: "",
        name: "",
        email: "",
        password: "",
        bookings: [],
      },
    });
    navigate("/login");
  };

  return (
    <div className={styles.page}>
      
      <div className={styles.innerContainer}>
         <div className={styles.profileContainer}>
          <div>
            <h1>{auth.currentUser.name}</h1>
            <p>@{auth.currentUser.id}</p>
          </div>
          <div>
            <button className={styles.logoutBtn} onClick={logout}>Logout
            </button>
          </div>
        </div>
        <div className={styles.sectionsContainer}>
          <h2>Upcoming Shows</h2>
          <MovieTicket bookings={upcomingBookings} />
        </div>
        <div className={styles.sectionsContainer}>
          <h2>Booking History</h2>
          <MovieTicket bookings={bookingHistory} />
        </div>
      </div>
      
    </div>
  );
};

export default ProfilePage;
