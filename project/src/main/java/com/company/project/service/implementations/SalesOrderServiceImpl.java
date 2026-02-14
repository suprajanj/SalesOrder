package com.company.project.service.implementations;

import com.company.project.domain.entity.SalesOrder;
import com.company.project.domain.entity.SalesOrderItem;
import com.company.project.dto.SalesOrderDTO;
import com.company.project.dto.SalesOrderItemDTO;
import com.company.project.dto.SalesOrderListDTO;
import com.company.project.repository.SalesOrderRepository;
import com.company.project.service.SalesOrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class SalesOrderServiceImpl implements SalesOrderService {
    
    private final SalesOrderRepository salesOrderRepository;
    
    @Override
    public SalesOrderDTO createOrder(SalesOrderDTO orderDTO) {
        // Validate invoice number uniqueness
        if (salesOrderRepository.existsByInvoiceNo(orderDTO.getInvoiceNo())) {
            throw new RuntimeException("Invoice number already exists: " + orderDTO.getInvoiceNo());
        }
        
        SalesOrder order = convertToEntity(orderDTO);
        calculateTotals(order);
        
        SalesOrder savedOrder = salesOrderRepository.save(order);
        return convertToDTO(savedOrder);
    }
    
    @Override
    public SalesOrderDTO updateOrder(Integer orderId, SalesOrderDTO orderDTO) {
        SalesOrder existingOrder = salesOrderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + orderId));
        
        // Update order details
        existingOrder.setInvoiceNo(orderDTO.getInvoiceNo());
        existingOrder.setInvoiceDate(orderDTO.getInvoiceDate());
        existingOrder.setReferenceNo(orderDTO.getReferenceNo());
        existingOrder.setClientId(orderDTO.getClientId());
        existingOrder.setCustomerName(orderDTO.getCustomerName());
        existingOrder.setAddress1(orderDTO.getAddress1());
        existingOrder.setAddress2(orderDTO.getAddress2());
        existingOrder.setAddress3(orderDTO.getAddress3());
        existingOrder.setState(orderDTO.getState());
        existingOrder.setPostCode(orderDTO.getPostCode());
        
        // Clear existing items and add new ones
        existingOrder.getItems().clear();
        
        for (SalesOrderItemDTO itemDTO : orderDTO.getItems()) {
            SalesOrderItem item = convertItemToEntity(itemDTO);
            existingOrder.addItem(item);
        }
        
        calculateTotals(existingOrder);
        
        SalesOrder updatedOrder = salesOrderRepository.save(existingOrder);
        return convertToDTO(updatedOrder);
    }
    
    @Override
    public SalesOrderDTO getOrderById(Integer orderId) {
        SalesOrder order = salesOrderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + orderId));
        return convertToDTO(order);
    }
    
    @Override
    public List<SalesOrderListDTO> getAllOrders() {
        return salesOrderRepository.findAllOrderByCreatedDateDesc().stream()
                .map(this::convertToListDTO)
                .collect(Collectors.toList());
    }
    
    @Override
    public void deleteOrder(Integer orderId) {
        if (!salesOrderRepository.existsById(orderId)) {
            throw new RuntimeException("Order not found with id: " + orderId);
        }
        salesOrderRepository.deleteById(orderId);
    }
    
    private void calculateTotals(SalesOrder order) {
        BigDecimal totalExcl = BigDecimal.ZERO;
        BigDecimal totalTax = BigDecimal.ZERO;
        BigDecimal totalIncl = BigDecimal.ZERO;
        
        for (SalesOrderItem item : order.getItems()) {
            totalExcl = totalExcl.add(item.getExclAmount());
            totalTax = totalTax.add(item.getTaxAmount());
            totalIncl = totalIncl.add(item.getInclAmount());
        }
        
        order.setTotalExcl(totalExcl);
        order.setTotalTax(totalTax);
        order.setTotalIncl(totalIncl);
    }
    
    private SalesOrder convertToEntity(SalesOrderDTO dto) {
        SalesOrder order = new SalesOrder();
        order.setInvoiceNo(dto.getInvoiceNo());
        order.setInvoiceDate(dto.getInvoiceDate());
        order.setReferenceNo(dto.getReferenceNo());
        order.setClientId(dto.getClientId());
        order.setCustomerName(dto.getCustomerName());
        order.setAddress1(dto.getAddress1());
        order.setAddress2(dto.getAddress2());
        order.setAddress3(dto.getAddress3());
        order.setState(dto.getState());
        order.setPostCode(dto.getPostCode());
        
        for (SalesOrderItemDTO itemDTO : dto.getItems()) {
            SalesOrderItem item = convertItemToEntity(itemDTO);
            order.addItem(item);
        }
        
        return order;
    }
    
    private SalesOrderItem convertItemToEntity(SalesOrderItemDTO dto) {
        SalesOrderItem item = new SalesOrderItem();
        item.setItemId(dto.getItemId());
        item.setItemCode(dto.getItemCode());
        item.setDescription(dto.getDescription());
        item.setNote(dto.getNote());
        item.setQuantity(dto.getQuantity());
        item.setPrice(dto.getPrice());
        item.setTaxRate(dto.getTaxRate());
        item.setExclAmount(dto.getExclAmount());
        item.setTaxAmount(dto.getTaxAmount());
        item.setInclAmount(dto.getInclAmount());
        return item;
    }
    
    private SalesOrderDTO convertToDTO(SalesOrder order) {
        SalesOrderDTO dto = new SalesOrderDTO();
        dto.setOrderId(order.getOrderId());
        dto.setInvoiceNo(order.getInvoiceNo());
        dto.setInvoiceDate(order.getInvoiceDate());
        dto.setReferenceNo(order.getReferenceNo());
        dto.setClientId(order.getClientId());
        dto.setCustomerName(order.getCustomerName());
        dto.setAddress1(order.getAddress1());
        dto.setAddress2(order.getAddress2());
        dto.setAddress3(order.getAddress3());
        dto.setState(order.getState());
        dto.setPostCode(order.getPostCode());
        dto.setTotalExcl(order.getTotalExcl());
        dto.setTotalTax(order.getTotalTax());
        dto.setTotalIncl(order.getTotalIncl());
        
        List<SalesOrderItemDTO> itemDTOs = order.getItems().stream()
                .map(this::convertItemToDTO)
                .collect(Collectors.toList());
        dto.setItems(itemDTOs);
        
        return dto;
    }
    
    private SalesOrderItemDTO convertItemToDTO(SalesOrderItem item) {
        SalesOrderItemDTO dto = new SalesOrderItemDTO();
        dto.setOrderItemId(item.getOrderItemId());
        dto.setItemId(item.getItemId());
        dto.setItemCode(item.getItemCode());
        dto.setDescription(item.getDescription());
        dto.setNote(item.getNote());
        dto.setQuantity(item.getQuantity());
        dto.setPrice(item.getPrice());
        dto.setTaxRate(item.getTaxRate());
        dto.setExclAmount(item.getExclAmount());
        dto.setTaxAmount(item.getTaxAmount());
        dto.setInclAmount(item.getInclAmount());
        return dto;
    }
    
    private SalesOrderListDTO convertToListDTO(SalesOrder order) {
        SalesOrderListDTO dto = new SalesOrderListDTO();
        dto.setOrderId(order.getOrderId());
        dto.setInvoiceNo(order.getInvoiceNo());
        dto.setInvoiceDate(order.getInvoiceDate());
        dto.setCustomerName(order.getCustomerName());
        dto.setTotalIncl(order.getTotalIncl());
        dto.setReferenceNo(order.getReferenceNo());
        return dto;
    }
}