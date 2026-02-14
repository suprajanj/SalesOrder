package com.company.project.domain.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "SalesOrder")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class SalesOrder {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "OrderId")
    private Integer orderId;
    
    @Column(name = "InvoiceNo", nullable = false, unique = true, length = 50)
    private String invoiceNo;
    
    @Column(name = "InvoiceDate", nullable = false)
    private LocalDate invoiceDate;
    
    @Column(name = "ReferenceNo", length = 100)
    private String referenceNo;
    
    @Column(name = "ClientId", nullable = false)
    private Integer clientId;
    
    @Column(name = "CustomerName", length = 200)
    private String customerName;
    
    @Column(name = "Address1", length = 200)
    private String address1;
    
    @Column(name = "Address2", length = 200)
    private String address2;
    
    @Column(name = "Address3", length = 200)
    private String address3;
    
    @Column(name = "State", length = 100)
    private String state;
    
    @Column(name = "PostCode", length = 20)
    private String postCode;
    
    @Column(name = "TotalExcl", precision = 18, scale = 2)
    private BigDecimal totalExcl = BigDecimal.ZERO;
    
    @Column(name = "TotalTax", precision = 18, scale = 2)
    private BigDecimal totalTax = BigDecimal.ZERO;
    
    @Column(name = "TotalIncl", precision = 18, scale = 2)
    private BigDecimal totalIncl = BigDecimal.ZERO;
    
    @Column(name = "CreatedDate")
    private LocalDateTime createdDate;
    
    @OneToMany(mappedBy = "salesOrder", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<SalesOrderItem> items = new ArrayList<>();
    
    @PrePersist
    protected void onCreate() {
        createdDate = LocalDateTime.now();
    }
    
    public void addItem(SalesOrderItem item) {
        items.add(item);
        item.setSalesOrder(this);
    }
    
    public void removeItem(SalesOrderItem item) {
        items.remove(item);
        item.setSalesOrder(null);
    }
}