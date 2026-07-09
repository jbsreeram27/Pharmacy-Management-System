package com.pharmacy.controller;

import com.pharmacy.dto.SaleRequest;
import com.pharmacy.exception.ResourceNotFoundException;
import com.pharmacy.model.Sale;
import com.pharmacy.repository.SaleRepository;
import com.pharmacy.service.SaleService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sales")
public class SaleController {

    private final SaleService saleService;
    private final SaleRepository saleRepository;

    public SaleController(SaleService saleService, SaleRepository saleRepository) {
        this.saleService = saleService;
        this.saleRepository = saleRepository;
    }

    @GetMapping
    public List<Sale> getAll() {
        return saleRepository.findAllByOrderBySaleDateDesc();
    }

    @GetMapping("/{id}")
    public Sale getOne(@PathVariable Long id) {
        return saleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Sale not found: " + id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Sale create(@RequestBody SaleRequest request) {
        return saleService.createSale(request);
    }
}
