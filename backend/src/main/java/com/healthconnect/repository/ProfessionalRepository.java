package com.healthconnect.repository;

import com.healthconnect.entity.Professional;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProfessionalRepository extends JpaRepository<Professional, Long> {
    List<Professional> findBySpecialtyContainingIgnoreCase(String specialty);
    List<Professional> findByCityIgnoreCase(String city);
}
