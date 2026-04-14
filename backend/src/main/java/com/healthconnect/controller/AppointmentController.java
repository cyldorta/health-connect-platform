package com.healthconnect.controller;

import com.healthconnect.entity.Appointment;
import com.healthconnect.service.AppointmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/appointments")
@RequiredArgsConstructor
@CrossOrigin
public class AppointmentController {

    private final AppointmentService appointmentService;

    @PostMapping
    public ResponseEntity<Appointment> create(@RequestBody Map<String, Object> request) {
        Long professionalId = Long.valueOf(request.get("professionalId").toString());
        Long patientId = Long.valueOf(request.get("patientId").toString());
        String scheduledAt = request.get("scheduledAt").toString();

        Appointment appointment = appointmentService.createAppointment(
                professionalId, patientId, java.time.LocalDateTime.parse(scheduledAt));
        return ResponseEntity.ok(appointment);
    }

    @GetMapping("/patient/{patientId}")
    public List<Appointment> findByPatient(@PathVariable Long patientId) {
        return appointmentService.findByPatient(patientId);
    }

    @GetMapping("/professional/{professionalId}")
    public List<Appointment> findByProfessional(@PathVariable Long professionalId) {
        return appointmentService.findByProfessional(professionalId);
    }

    @PutMapping("/{id}/cancel")
    public Appointment cancel(@PathVariable Long id) {
        return appointmentService.cancelAppointment(id);
    }
}
