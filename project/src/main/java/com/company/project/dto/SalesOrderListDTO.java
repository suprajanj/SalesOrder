package com.company.project.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SalesOrderListDTO {
    private Integer orderId;
    private String invoiceNo;
    private LocalDate invoiceDate;
    private String customerName;
    private BigDecimal totalIncl;
    private String referenceNo;
}