package com.company.project.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SalesOrderDTO {
    private Integer orderId;
    private String invoiceNo;
    private LocalDate invoiceDate;
    private String referenceNo;
    private Integer clientId;
    private String customerName;
    private String address1;
    private String address2;
    private String address3;
    private String state;
    private String postCode;
    private BigDecimal totalExcl;
    private BigDecimal totalTax;
    private BigDecimal totalIncl;
    private List<SalesOrderItemDTO> items = new ArrayList<>();
}