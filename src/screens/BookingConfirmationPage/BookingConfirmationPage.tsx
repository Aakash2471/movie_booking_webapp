import { useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import styles from "./BookingConfirmationPage.module.css";
import { CurrentUserContext } from "../../App";
import { ShowList } from "../../model/data";
import { BookingRegistry } from "../../model/BookingRegistry";

const BookingConfirmationPage = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { auth } = useContext(CurrentUserContext);


  const {
    cinemaId,
    movieId,
    time,
    showId,
    seats,
    date,
    totalPrice,
  } = state;
  console.log(cinemaId);
  
  const uid = auth.currentUser.id;
  const today = new Date();

  const normalizeDate = (d: Date) =>
    new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

  const tryBooking = () => {
    const id = "bid" + Math.floor(Math.random() * 1000000);

    BookingRegistry.push({
      booking_id: id,
      user_id: uid,
      movie_id: movieId,
      cinema_id: cinemaId,
      show_id: showId,
      time,
      date,
      status:
        normalizeDate(new Date(date)) >= normalizeDate(today)
          ? "upcoming"
          : "over",
      seats: [...seats],
      amount: totalPrice,
    });

    localStorage.setItem(
      "BookingRegistry",
      JSON.stringify(BookingRegistry)
    );

    alert(
      `Payment Successful!\nYour seats ${seats.join(
        ", "
      )} have been booked successfully.`
    );

    navigate("/home");
  };

  return (
    <div className={styles.page}>

      <div className={styles.header}>
        <h1>Booking Confirmation</h1>
      </div>

      <div className={styles.details}>
        <div>
           <p><b>Customer Name:</b> {auth.currentUser.name}</p>
        <p><b>Movie:  </b> {ShowList.movies.find(m => m.id === movieId)?.name}</p>
        <p><b>Cinema:  </b>{
          ShowList.cinemas.find((cinema)=>cinema.id===cinemaId)?.name
        } </p>
        <p>
          <b>Screen:  </b>
          {
            ShowList.cinemas.find((c)=>cinemaId===c.id)?.shows.find((s)=>s.id===showId)?.screen
          }
        </p>
        <p><b>Date:</b> {new Date(date).toDateString()}</p>
        <p><b>Time:</b> {time}</p>
        <p><b>Seats:</b> {seats.join(", ")}</p>
        <p><b>Price:</b> ₹{totalPrice}</p>
        </div>
        <div>
          <img src={ShowList.movies.find((m)=>m.id===movieId)?.poster}/>
        </div>
      </div>

      <button className={styles.confirmBtn} onClick={tryBooking}>
        Buy Tickets
      </button>
    </div>
  );
};

export default BookingConfirmationPage;
