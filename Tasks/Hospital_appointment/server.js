app.post("/appointments", (req, res) => {
    const { patientName, phone, doctor, timeSlot } = req.body;

    // Check whether the same doctor has already booked this slot
    const existing = appointments.find(appointment =>
        appointment.doctor === doctor &&
        appointment.timeSlot === timeSlot
    );

    if (existing) {
        return res.status(409).json({
            message: "Slot not available",
            error: "This time slot is already booked. Pick another slot."
        });
    }

    // Create appointment only if the slot is available
    const appointment = {
        appointmentId: "APT" + (++appointmentCount),
        patientName,
        phone,
        doctor,
        timeSlot
    };

    appointments.push(appointment);

    return res.status(201).json({
        message: "Appointment booked successfully",
        appointment
    });
});