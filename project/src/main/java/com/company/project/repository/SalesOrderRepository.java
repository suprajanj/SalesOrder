package com.company.project.repository;

import com.company.project.domain.entity.SalesOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface SalesOrderRepository extends JpaRepository<SalesOrder, Integer> {
    
    @Query("SELECT so FROM SalesOrder so ORDER BY so.createdDate DESC")
    List<SalesOrder> findAllOrderByCreatedDateDesc();
    
    boolean existsByInvoiceNo(String invoiceNo);
}