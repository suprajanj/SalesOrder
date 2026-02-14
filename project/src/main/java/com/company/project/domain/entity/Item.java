package com.company.project.domain.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "Item")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Item {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ItemId")
    private Integer itemId;
    
    @Column(name = "ItemCode", nullable = false, unique = true, length = 50)
    private String itemCode;
    
    @Column(name = "Description", nullable = false, length = 300)
    private String description;
    
    @Column(name = "Price", nullable = false, precision = 18, scale = 2)
    private BigDecimal price;
    
    @Column(name = "DateCreated")  // Changed from "CreatedDate"
    private LocalDateTime createdDate;
    
    @PrePersist
    protected void onCreate() {
        createdDate = LocalDateTime.now();
    }
}