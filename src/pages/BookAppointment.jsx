import React, { useState } from "react";
import { bookAppointment } from "../services/appointmentService";
import PatientNavbar from "./PatientNavbar";
import Page from "../components/Layout/Page";
import Card from "../components/UI/Card";
import Button from "../components/UI/Button";
import Input from "../components/UI/Input";
import Select from "../components/UI/Select";

function BookAppointment() {

  const [appointmentDate, setAppointmentDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");

  // generate 15-min slots from 08:00 to 19:00
  const generateTimeSlots = () => {
    let slots = [];
    for (let hour = 8; hour < 19; hour++) {
      for (let min = 0; min < 60; min += 15) {
        const startH = hour.toString().padStart(2, "0");
        const startM = min.toString().padStart(2, "0");

        let endHour = hour;
        let endMin = min + 15;
        if (endMin === 60) {
          endHour += 1;
          endMin = 0;
        }

        const endH = endHour.toString().padStart(2, "0");
        const endM = endMin.toString().padStart(2, "0");

        slots.push(`${startH}:${startM}-${endH}:${endM}`);
      }
    }
    return slots;
  };

  const handleBook = async () => {
    if (!appointmentDate || !timeSlot) {
      alert("Please fill all fields!");
      return;
    }

    try {
      await bookAppointment({
        appointmentDate,  // appointment date
        timeSlot          // appointment time
      });

      alert("Appointment booked successfully ");
      setAppointmentDate("");
      setTimeSlot("");

    } catch (error) {
      console.log(error.response?.data || error);
      alert("Booking failed ");
    }
  };

  return (
    <div className="ui-page">
      <PatientNavbar />
      <Page title="Book Appointment" subtitle="Choose a date and a time slot.">
        <Card paddedLg style={{ maxWidth: 520 }}>
          <div className="ui-stack">
            <Input
              label="Appointment date"
              type="date"
              value={appointmentDate}
              onChange={(e) => setAppointmentDate(e.target.value)}
            />

            <Select label="Time slot" value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)}>
              <option value="">Select Time Slot</option>
              {generateTimeSlots().map((slot, index) => (
                <option key={index} value={slot}>{slot}</option>
              ))}
            </Select>

            <Button variant="primary" onClick={handleBook} disabled={!appointmentDate || !timeSlot}>
              Book Appointment
            </Button>
          </div>
        </Card>
      </Page>
    </div>
  );
}

export default BookAppointment;