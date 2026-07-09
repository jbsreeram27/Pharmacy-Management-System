package com.pharmacy.repository;

import com.pharmacy.model.Medicine;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface MedicineRepository extends JpaRepository<Medicine, Long> {
    List<Medicine> findByQuantityLessThanEqual(int threshold);
    List<Medicine> findByExpiryDateBefore(LocalDate date);
    long countByQuantityLessThanEqual(int threshold);
    long countByExpiryDateBefore(LocalDate date);
}
