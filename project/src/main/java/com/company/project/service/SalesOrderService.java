package com.company.project.service;

import com.company.project.dto.SalesOrderDTO;
import com.company.project.dto.SalesOrderListDTO;
import java.util.List;

public interface SalesOrderService {
    SalesOrderDTO createOrder(SalesOrderDTO orderDTO);
    SalesOrderDTO updateOrder(Integer orderId, SalesOrderDTO orderDTO);
    SalesOrderDTO getOrderById(Integer orderId);
    List<SalesOrderListDTO> getAllOrders();
    void deleteOrder(Integer orderId);
}