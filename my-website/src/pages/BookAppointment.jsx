function BookAppointment() {
  return (
    <div className="container">
      <h1>Book Appointment</h1>

      <input placeholder="Patient Name" />
      <br /><br />

      <input type="date" />
      <br /><br />

      <textarea placeholder="Symptoms"></textarea>
      <br /><br />

      <button>Book Now</button>
    </div>
  );
}

export default BookAppointment;