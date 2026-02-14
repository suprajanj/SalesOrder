package com.company.project.controller;

import com.company.project.dto.SalesOrderDTO;
import com.company.project.dto.SalesOrderListDTO;
import com.company.project.service.SalesOrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class SalesOrderController {
    
    private final SalesOrderService salesOrderService;
    
    @GetMapping
    public ResponseEntity<List<SalesOrderListDTO>> getAllOrders() {
        return ResponseEntity.ok(salesOrderService.getAllOrders());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<SalesOrderDTO> getOrderById(@PathVariable Integer id) {
        return ResponseEntity.ok(salesOrderService.getOrderById(id));
    }
    
    @PostMapping
    public ResponseEntity<SalesOrderDTO> createOrder(@RequestBody SalesOrderDTO orderDTO) {
        SalesOrderDTO createdOrder = salesOrderService.createOrder(orderDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdOrder);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<SalesOrderDTO> updateOrder(
            @PathVariable Integer id, 
            @RequestBody SalesOrderDTO orderDTO) {
        SalesOrderDTO updatedOrder = salesOrderService.updateOrder(id, orderDTO);
        return ResponseEntity.ok(updatedOrder);
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteOrder(@PathVariable Integer id) {
        salesOrderService.deleteOrder(id);
        return ResponseEntity.noContent().build();
    }
}