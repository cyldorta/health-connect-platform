package com.healthconnect.controller;

import com.healthconnect.entity.Professional;
import com.healthconnect.repository.ProfessionalRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/professionals")
@RequiredArgsConstructor
@CrossOrigin
public class ProfessionalController {

    private final ProfessionalRepository professionalRepository;

    @GetMapping
    public List<Professional> findAll() {
        return professionalRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Professional> findById(@PathVariable Long id) {
        return professionalRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/search")
    public List<Professional> searchBySpecialty(@RequestParam String specialty) {
        return professionalRepository.findBySpecialtyContainingIgnoreCase(specialty);
    }

    @PostMapping
    public ResponseEntity<Professional> create(@RequestBody Professional professional) {
        return ResponseEntity.ok(professionalRepository.save(professional));
    }
}
