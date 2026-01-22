import { UserRegistry } from "../model/UserRegistry";
import { BookingRegistry } from "../model/BookingRegistry";

// Load users from localStorage
export function loadUsers() {
  try {
    const jsonValue = localStorage.getItem("UserRegistry");
    if (jsonValue != null) {
      const users = JSON.parse(jsonValue);
      // Replace the contents of UserRegistry
      UserRegistry.splice(0, UserRegistry.length, ...users);
      console.log("UserRegistry:", UserRegistry);
    }
  } catch (error) {
    console.error("Failed to load users:", error);
  }
}

// Load bookings from localStorage
export function loadBookings() {
  try {
    const jsonValue = localStorage.getItem("BookingRegistry");
    if (jsonValue != null) {
      const bookings = JSON.parse(jsonValue);

      BookingRegistry.length = 0;
      bookings.forEach((b: any) => {
        const bookingDate = new Date(b.date);
        BookingRegistry.push({
          ...b,
          date: bookingDate,
          status: new Date().getTime() > bookingDate.getTime() ? "over" : "upcoming",
        });
      });

      console.log("BookingRegistry:", BookingRegistry);
    }
  } catch (error) {
    console.error("Failed to load bookings:", error);
  }
}
