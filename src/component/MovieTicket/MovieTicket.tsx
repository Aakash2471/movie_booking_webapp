import styles from "./MovieTicket.module.css";
import { ShowList } from "../../model/data";
import type { BookingProperties } from "../../model/BookingRegistry";

type Props = {
  bookings: BookingProperties[];
};

const MovieTicket = ({ bookings }: Props) => {
  return (
    <section className={styles.section}>

      {bookings.length === 0 && (
        <p className={styles.empty}>No previous bookings</p>
      )}

      {bookings.map(booking => {
        const movie = ShowList.movies.find(m => m.id === booking.movie_id);
        const cinema = ShowList.cinemas.find(c => c.id === booking.cinema_id);
        const show = cinema?.shows.find(s => s.id === booking.show_id);

        return (
            <div key={booking.booking_id} className={styles.details}>
            <div>
              <p><b>Booking ID:</b> {booking.booking_id}</p>
              <p><b>Movie:</b> {movie?.name}</p>
              <p><b>Cinema:</b> {cinema?.name}</p>
              <p><b>Screen:</b> {show?.screen}</p>
              <p><b>Date:</b> {new Date(booking.date).toDateString()}</p>
              <p><b>Time:</b> {show?.time}</p>
              <p><b>Seats:</b> {booking.seats.join(", ")}</p>
              <p className={styles.price}><b>Price:</b> ₹{booking.amount}</p>
            </div>
            <img src={movie?.poster}/>
          </div>
        );
      }).reverse()}
    </section>
  );
};

export default MovieTicket;
