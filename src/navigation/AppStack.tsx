import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from '../screens/HomePage/HomePage';
import AppTab from './AppTab';
import MovieDetailsPage from '../screens/MovieDetailsPage/MovieDetailsPage';
import UpcomingShows from '../component/UpcomingShows/UpcomingShows';
import BookingHistoryPage from '../component/MovieTicket/MovieTicket';
import BookingPage from '../screens/BookingPage/BookingPage';
import BookingConfirmationPage from '../screens/BookingConfirmationPage/BookingConfirmationPage';
import type { MovieProperties, ShowProperties } from '../model/data';

export type AppStackParamList = {
  Tabs: undefined;
  MovieDetails: { movie: MovieProperties };
  UpcomingShows: undefined;
  BookingHistory: undefined;
  BookingPage: { cinemaId: string; time: string; timeSlot: string[]; showList: ShowProperties[] };
  BookingConfirmation: { cinemaId: string; time: string; showId: string; bookingArray: string[]; date: Date; totalPrice: number };
};

const AppStack: React.FC = () => {
  return (
    <Routes>
      {/* Tabs equivalent */}
      <Route path="/" element={<AppTab />} />

      {/* Screens */}
      <Route path="/movie-details" element={<MovieDetailsPage />} />
      <Route path="/upcoming-shows" element={<UpcomingShows />} />
      <Route path="/booking-history" element={<BookingHistoryPage />} />
      <Route path="/booking-page" element={<BookingPage />} />
      <Route path="/booking-confirmation" element={<BookingConfirmationPage />} />

      {/* Redirect unknown routes to home */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default AppStack;
