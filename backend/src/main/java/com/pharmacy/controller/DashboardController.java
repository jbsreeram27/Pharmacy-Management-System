package com.pharmacy.controller;

import com.pharmacy.dto.DashboardStats;
import com.pharmacy.repository.MedicineRepository;
import com.pharmacy.repository.SaleRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private static final int LOW_STOCK_THRESHOLD = 10;
    private static final int EXPIRY_WINDOW_DAYS = 30;

    private final MedicineRepository medicineRepository;
    private final SaleRepository saleRepository;

    public DashboardController(MedicineRepository medicineRepository, SaleRepository saleRepository) {
        this.medicineRepository = medicineRepository;
        this.saleRepository = saleRepository;
    }

    @GetMapping("/stats")
    public DashboardStats stats() {
        DashboardStats stats = new DashboardStats();
        stats.setTotalMedicines(medicineRepository.count());
        stats.setLowStockCount(medicineRepository.countByQuantityLessThanEqual(LOW_STOCK_THRESHOLD));
        stats.setExpiringSoonCount(
                medicineRepository.countByExpiryDateBefore(LocalDate.now().plusDays(EXPIRY_WINDOW_DAYS)));
        stats.setTotalSales(saleRepository.count());
        stats.setTotalRevenue(saleRepository.sumTotalRevenue());
        return stats;
    }
}
