package com.healthconnect.service;

import com.healthconnect.entity.Appointment;
import com.healthconnect.entity.Professional;
import com.healthconnect.entity.User;
import com.healthconnect.repository.AppointmentRepository;
import com.healthconnect.repository.ProfessionalRepository;
import com.healthconnect.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final ProfessionalRepository professionalRepository;
    private final UserRepository userRepository;

    public Appointment createAppointment(Long professionalId, Long patientId, LocalDateTime scheduledAt) {
        Professional professional = professionalRepository.findById(professionalId)
                .orElseThrow(() -> new RuntimeException("Profissional nao encontrado"));
        User patient = userRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Paciente nao encontrado"));

        Appointment appointment = Appointment.builder()
                .professional(professional)
                .patient(patient)
                .scheduledAt(scheduledAt)
                .status("SCHEDULED")
                .build();

        return appointmentRepository.save(appointment);
    }

    public List<Appointment> findByPatient(Long patientId) {
        return appointmentRepository.findByPatientId(patientId);
    }

    public List<Appointment> findByProfessional(Long professionalId) {
        return appointmentRepository.findByProfessionalId(professionalId);
    }

    public Appointment cancelAppointment(Long id) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Agendamento nao encontrado"));
        appointment.setStatus("CANCELLED");
        return appointmentRepository.save(appointment);
    }
}
