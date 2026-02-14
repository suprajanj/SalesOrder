package com.company.project.domain.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;
import java.math.BigDecimal;

@Entity
@Table(name = "SalesOrderItem")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class SalesOrderItem {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "OrderItemId")
    private Integer orderItemId;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "OrderId", nullable = false)
    @ToString.Exclude  // Add this to prevent circular reference in toString()
    private SalesOrder salesOrder;
    
    @Column(name = "ItemId", nullable = false)
    private Integer itemId;
    
    @Column(name = "ItemCode", length = 50)
    private String itemCode;
    
    @Column(name = "Description", length = 300)
    private String description;
    
    @Column(name = "Note", length = 500)
    private String note;
    
    @Column(name = "Quantity", nullable = false, precision = 18, scale = 2)
    private BigDecimal quantity;
    
    @Column(name = "Price", nullable = false, precision = 18, scale = 2)
    private BigDecimal price;
    
    @Column(name = "TaxRate", nullable = false, precision = 5, scale = 2)
    private BigDecimal taxRate;
    
    @Column(name = "ExclAmount", nullable = false, precision = 18, scale = 2)
    private BigDecimal exclAmount;
    
    @Column(name = "TaxAmount", nullable = false, precision = 18, scale = 2)
    private BigDecimal taxAmount;
    
    @Column(name = "InclAmount", nullable = false, precision = 18, scale = 2)
    private BigDecimal inclAmount;
}