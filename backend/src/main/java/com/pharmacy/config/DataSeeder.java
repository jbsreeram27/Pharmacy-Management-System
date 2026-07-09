package com.pharmacy.config;

import com.pharmacy.model.Medicine;
import com.pharmacy.model.Supplier;
import com.pharmacy.repository.MedicineRepository;
import com.pharmacy.repository.SupplierRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;

@Component
public class DataSeeder implements CommandLineRunner {

    private final MedicineRepository medicineRepository;
    private final SupplierRepository supplierRepository;

    public DataSeeder(MedicineRepository medicineRepository, SupplierRepository supplierRepository) {
        this.medicineRepository = medicineRepository;
        this.supplierRepository = supplierRepository;
    }

    @Override
    public void run(String... args) {
        if (medicineRepository.count() > 0 || supplierRepository.count() > 0) {
            return; // already seeded
        }

        Supplier s1 = supplier("MediSupply Co.", "Ravi Kumar", "+91-9876543210", "sales@medisupply.com", "Bengaluru");
        Supplier s2 = supplier("PharmaDist Ltd.", "Anita Sharma", "+91-9123456780", "info@pharmadist.com", "Mumbai");
        supplierRepository.save(s1);
        supplierRepository.save(s2);

        medicineRepository.save(medicine("Paracetamol 500mg", "Analgesic", "Cipla", "PARA-2401",
                new BigDecimal("2.50"), 250, LocalDate.now().plusMonths(14), s1));
        medicineRepository.save(medicine("Amoxicillin 250mg", "Antibiotic", "Sun Pharma", "AMOX-2312",
                new BigDecimal("6.75"), 8, LocalDate.now().plusMonths(6), s1));
        medicineRepository.save(medicine("Cetirizine 10mg", "Antihistamine", "Dr. Reddy's", "CETI-2405",
                new BigDecimal("1.20"), 500, LocalDate.now().plusMonths(20), s2));
        medicineRepository.save(medicine("Ibuprofen 400mg", "Anti-inflammatory", "Abbott", "IBUP-2310",
                new BigDecimal("3.10"), 5, LocalDate.now().plusDays(20), s2));
        medicineRepository.save(medicine("Metformin 500mg", "Antidiabetic", "USV", "METF-2402",
                new BigDecimal("4.40"), 120, LocalDate.now().plusMonths(10), s1));
    }

    private Supplier supplier(String name, String contact, String phone, String email, String address) {
        Supplier s = new Supplier();
        s.setName(name);
        s.setContactPerson(contact);
        s.setPhone(phone);
        s.setEmail(email);
        s.setAddress(address);
        return s;
    }

    private Medicine medicine(String name, String category, String manufacturer, String batch,
                              BigDecimal price, int qty, LocalDate expiry, Supplier supplier) {
        Medicine m = new Medicine();
        m.setName(name);
        m.setCategory(category);
        m.setManufacturer(manufacturer);
        m.setBatchNumber(batch);
        m.setPrice(price);
        m.setQuantity(qty);
        m.setExpiryDate(expiry);
        m.setSupplier(supplier);
        return m;
    }
}
