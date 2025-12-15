import React, { useEffect, useState } from "react";
const Booking = () => {

const [book,setBook] = useState([]);
const handleBooking = (event) => {
  console.log(event.target.value);
}
return (
<button type="button" class="btn btn-success btn-sm booking-btn " onClick={handleBooking}>Book Now!</button>
)
}
export default Booking;