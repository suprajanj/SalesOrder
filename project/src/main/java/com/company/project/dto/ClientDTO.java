package com.company.project.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ClientDTO {
    private Integer clientId;
    private String customerName;
    private String address1;
    private String address2;
    private String address3;
    private String state;
    private String postCode;
}