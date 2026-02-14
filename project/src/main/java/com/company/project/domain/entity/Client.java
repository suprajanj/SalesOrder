package com.company.project.domain.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "Client")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Client {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ClientId")
    private Integer clientId;
    
    @Column(name = "CustomerName", nullable = false, length = 200)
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
    
    @Column(name = "CreatedDate")
    private LocalDateTime createdDate;
    
    @PrePersist
    protected void onCreate() {
        createdDate = LocalDateTime.now();
    }
}