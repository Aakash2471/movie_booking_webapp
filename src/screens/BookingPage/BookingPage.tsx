import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styles from "./BookingPage.module.css";
import { ShowList } from "../../model/data";
import SeatCountModal from "../../modal/seatCountModal";
import { Pen } from "lucide-react";
import { loadBookings } from "../../utility/loadData";
import { BookingRegistry } from "../../model/BookingRegistry";

const normalizeDate = (d: Date) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

const next5Days = () => {
  const days: Date[] = [];
  const today = new Date();
  for (let i = 0; i < 5; i++) {
    const d = new Date();
    d.setDate(today.getDate() + i);
    days.push(d);
  }
  return days;
};

const generateSeats = (rows: string[], cols: number) => {
  const seats: string[] = [];
  rows.forEach(r => {
    for (let i = 1; i <= cols; i++) {
      seats.push(`${r}${i}`);
    }
  });
  return seats;
};

const BookingPage = () => {
  const { showId } = useParams<{ showId: string }>();
  const navigate = useNavigate();

  const show = useMemo(() => {
    return ShowList.cinemas
      .flatMap(c => c.shows.map(s => ({ ...s, cinema: c })))
      .find(s => s.id == showId);
  }, [showId]);

  if (!show) return <p>Show not found</p>;

  const cinema = show.cinema;

  const timeSlots = cinema.shows.filter(
    s => s.movie === show.movie
  );

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentShow, setCurrentShow] = useState(show.id);
  const [showModal, setShowModal] = useState(false);
  const [seatCount, setSeatCount] = useState(1);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [bookedSeats, setBookedSeats] = useState<string[]>([]);

  useEffect(() => {
  const timeout = setTimeout(() => setShowModal(true), 0);
  return () => clearTimeout(timeout);      
}, []);

  useEffect(() => {
  const fetchBookedSeats = async () => {
    await loadBookings();
    console.log('BookingRegistry:', BookingRegistry);

    const seats = BookingRegistry
      .filter(
        booking =>
          normalizeDate(new Date(booking.date)) === normalizeDate(selectedDate) &&
          booking.show_id === currentShow
      )
      .flatMap(booking => booking.seats);

    console.log('Booked seats for this show/date:', seats);
    setBookedSeats(seats);
  };

  fetchBookedSeats();
}, [currentShow, selectedDate]);

  const normalSeats = generateSeats(
    show.cinema.shows.find( s => s.id===currentShow)!.normal_seats.row,
    show.cinema.shows.find( s => s.id===currentShow)!.normal_seats.column
  );

  const premiumSeats = generateSeats(
    show.cinema.shows.find( s => s.id===currentShow)!.premium_seats.row,
    show.cinema.shows.find( s => s.id===currentShow)!.premium_seats.column
  );

  const resetSelection = () => {
    setSelectedSeats([]);
    setTotalPrice(0);
  };

  const handleSeatClick = (
    seat: string,
    seatPool: string[],
    price: number
  ) => {
    if (bookedSeats.includes(seat)) return;
    if (selectedSeats.includes(seat)){
      if(selectedSeats.length <= seatCount){
        setSelectedSeats([])
      }
    } 

    let current = [...selectedSeats];
    if(current.length>seatCount) current.length=seatCount;
    if (current.length === seatCount) {
      current = [];
      setTotalPrice(0);
    }

    let remaining = seatCount - current.length;
    if (remaining <= 0) return;

    const match = seat.match(/^([A-Z]+)(\d+)$/);
    if (!match) return;

    const row = match[1];
    let num = Number(match[2]);
    const newSeats: string[] = [];

    while (remaining > 0) {
      const checkSeat = `${row}${num}`;
      if (!seatPool.includes(checkSeat)) break;
      if(bookedSeats.includes(checkSeat)) break;
      if (current.includes(checkSeat)) break;

      newSeats.push(checkSeat);
      remaining--;
      num++;
    }

    setSelectedSeats([...current, ...newSeats]);
    setTotalPrice(prev => prev + newSeats.length * price);
  };

  return (
    
    <div className={styles.page}>
      <SeatCountModal
  visible={showModal}
  value={seatCount}
  min={1}
  max={10}
  onChange={setSeatCount}
  onCancel={() => navigate(-1)}
  onConfirm={() => {
    setShowModal(false);
  }}
/>

      <div className={styles.header}>
        <div>
          <h1>{ShowList.movies.find((movie)=>movie.id===show.movie)?.name}</h1>
          <h2>{cinema.name}</h2>
          <h3>Screen {show.cinema.shows.find( s => s.id===currentShow)!.screen}</h3>
          <h3>Available seats: {((show.cinema.shows.find(s => s.id === currentShow)!.normal_seats.column * show.cinema.shows.find(s => s.id === currentShow)!.normal_seats.row.length) + (show.cinema.shows.find(s => s.id === currentShow)!.premium_seats.column * show.cinema.shows.find(s => s.id === currentShow)!.premium_seats.row.length))- bookedSeats.length }</h3>
        </div>
       </div>

      <div className={styles.dates}>
        {next5Days().map(d => (
          <button
            key={d.toDateString()}
            className={
              normalizeDate(d) === normalizeDate(selectedDate)
                ? styles.activeDate
                : ""
            }
            onClick={() => {
              setSelectedDate(d);
              resetSelection();
            }}
          >
            <div>{d.getDate()}</div>
            <small>{d.toLocaleDateString("en-US", { weekday: "short" })}</small>
          </button>
        ))}
      </div>

      <div className={styles.times}>
        {timeSlots.map(s => (
          <button
            key={s.id}
            className={s.id === currentShow ? styles.activeTime : ""}
            onClick={() => {
              setCurrentShow(s.id);
              resetSelection();
            }}
          >
            {s.time}
          </button>
        ))}
      </div>

      <div className={styles.legendContainer}>
        <div className={styles.legend}>
          <div className={styles.unit}>
            <div className={styles.legend_seat}/>
            <p>Available</p>
          </div>
          <div className={styles.unit}>
            <div className={`${styles.legend_seat} ${styles.legend_selected}`}/>
            <p>Selected</p>
          </div>
          <div className={styles.unit}>
            <div className={`${styles.legend_seat} ${styles.legend_booked}`}/>
            <p>Booked</p>
          </div>
        </div>
        <div className={styles.seatCount}>
          Count: {seatCount}
            <Pen color="#00b3ff" strokeWidth={1.75} onClick={() => setShowModal(true)}/>
        </div>
      </div>
      
    <div className={styles.seatZoomWrapper}>
      <div className={styles.seatZoomContent}>
          {show.cinema.shows.find( s => s.id===currentShow)!.premium_seats.row.length !== 0 &&
      (
      <>
      <h3>Premium ₹{show.cinema.shows.find( s => s.id===currentShow)!.premium_seats.price}</h3>
      <div
        className={styles.grid}
        style={{
          gridTemplateColumns: `repeat(${show.cinema.shows.find( s => s.id===currentShow)!.premium_seats.column}, 2.5rem)`
        }}
      >
        {premiumSeats.map(seat => (
          <div
            key={seat}
            className={`${styles.seat} ${
              selectedSeats.includes(seat) ? styles.selected : bookedSeats.includes(seat)?styles.booked:""
            }`}
            onClick={() =>
              handleSeatClick(
                seat,
                premiumSeats,
                show.cinema.shows.find( s => s.id===currentShow)!.premium_seats.price
              )
            }
          >
            {seat}
          </div>
        ))}
      </div>
      </>
      )}
      

      <h3>Normal ₹{show.cinema.shows.find( s => s.id===currentShow)!.normal_seats.price}</h3>
      <div
        className={styles.grid}
        style={{
          gridTemplateColumns: `repeat(${show.cinema.shows.find( s => s.id===currentShow)!.normal_seats.column}, 2.5rem)`
        }}
      >
        {normalSeats.map(seat => (
          <div
            key={seat}
            className={`${styles.seat} ${
              selectedSeats.includes(seat) ? styles.selected : bookedSeats.includes(seat)?styles.booked:""
            }`}
            onClick={() =>
              handleSeatClick(
                seat,
                normalSeats,
                show.cinema.shows.find( s => s.id===currentShow)!.normal_seats.price
              )
            }
          >
            {seat}
          </div>
        ))}
      </div>
      </div>
    </div>
      
      
      {selectedSeats.length === seatCount && (
        <div className={styles.footer}>
          <div>
            Seats: {selectedSeats.join(", ")} <br />
            Total: ₹{totalPrice}
          </div>
          <button className={styles.bookBtn} onClick={() => navigate('/booking-confirmation',{state: {
        cinemaId:cinema.id,
        movieId:show.movie,
        showId: currentShow,
        date: selectedDate,
        time: show.cinema.shows.find( s => s.id===currentShow)!.time,
        seats: selectedSeats,
        totalPrice,
      }})}>BOOK SEATS</button>
        </div>
      )}
    </div>
  );
};

export default BookingPage;
