package com.example.ecommerce.service;

import com.example.ecommerce.model.CartItem;
import com.example.ecommerce.model.Order;
import com.example.ecommerce.repository.OrderRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class OrderService {

    private final OrderRepository orderRepository;

    public OrderService(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    // Create a new order
    public void createOrder(Order order) {
        
         orderRepository.createOrder(order,order.getCartItems());
    }

    // Get all orders for a user
    public List<Order> getOrdersByUserId(Long userId) {
        return orderRepository.getOrdersByUserId(userId);
    }

    // Get an order by its ID
    public Optional<Order> getOrderById(Long id) {
        return orderRepository.getOrderById(id);
    }

    // Update an order status
    public int updateOrderStatus(Long id, String status) {
        return orderRepository.updateOrderStatus(id, status);
    }

    // Delete an order by its ID
    public int deleteOrder(Long id) {
        return orderRepository.deleteOrder(id);
    }
}
