package com.pharmacy.service;

import com.pharmacy.dto.SaleRequest;
import com.pharmacy.exception.BusinessException;
import com.pharmacy.exception.ResourceNotFoundException;
import com.pharmacy.model.Medicine;
import com.pharmacy.model.Sale;
import com.pharmacy.model.SaleItem;
import com.pharmacy.repository.MedicineRepository;
import com.pharmacy.repository.SaleRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Service
public class SaleService {

    private final SaleRepository saleRepository;
    private final MedicineRepository medicineRepository;

    public SaleService(SaleRepository saleRepository, MedicineRepository medicineRepository) {
        this.saleRepository = saleRepository;
        this.medicineRepository = medicineRepository;
    }

    @Transactional
    public Sale createSale(SaleRequest request) {
        if (request.getItems() == null || request.getItems().isEmpty()) {
            throw new BusinessException("A sale must contain at least one item.");
        }

        Sale sale = new Sale();
        sale.setCustomerName(request.getCustomerName());
        BigDecimal total = BigDecimal.ZERO;

        for (SaleRequest.Item reqItem : request.getItems()) {
            if (reqItem.getQuantity() == null || reqItem.getQuantity() <= 0) {
                throw new BusinessException("Quantity must be greater than zero.");
            }

            Medicine medicine = medicineRepository.findById(reqItem.getMedicineId())
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "Medicine not found: " + reqItem.getMedicineId()));

            if (medicine.getQuantity() < reqItem.getQuantity()) {
                throw new BusinessException("Insufficient stock for '" + medicine.getName()
                        + "'. Available: " + medicine.getQuantity()
                        + ", requested: " + reqItem.getQuantity());
            }

            medicine.setQuantity(medicine.getQuantity() - reqItem.getQuantity());

            SaleItem item = new SaleItem();
            item.setMedicine(medicine);
            item.setMedicineName(medicine.getName());
            item.setQuantity(reqItem.getQuantity());
            item.setUnitPrice(medicine.getPrice());
            BigDecimal lineTotal = medicine.getPrice()
                    .multiply(BigDecimal.valueOf(reqItem.getQuantity()));
            item.setLineTotal(lineTotal);

            sale.addItem(item);
            total = total.add(lineTotal);
        }

        sale.setTotalAmount(total);
        return saleRepository.save(sale);
    }
}
