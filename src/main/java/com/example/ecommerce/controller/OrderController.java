
package com.example.ecommerce.controller;

import com.example.ecommerce.model.CartItem;
import com.example.ecommerce.model.Order;
import com.example.ecommerce.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;


@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:3000")
public class OrderController {

    private final OrderService orderService;

    @Autowired
    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // Get all orders for a specific user
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Order>> getOrdersByUserId(@PathVariable Long userId) {
        List<Order> orders = orderService.getOrdersByUserId(userId);
        if (orders.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(orders);
    }

    // // Get an order by its ID
    // @GetMapping("/{orderId}")
    // public ResponseEntity<Order> getOrderById(@PathVariable Long orderId) {
    //     Optional<Order> order = orderService.getOrderById(orderId);
    //     return order.map(ResponseEntity::ok)
    //             .orElse(ResponseEntity.notFound().build());}
    

    // Create a new order
    @PostMapping("/addO")
    public ResponseEntity<String> createOrder(@RequestBody Order order) {
        System.out.println("Received Order: " + order);
        CartItem cartItem= new CartItem();
 try {
            orderService.createOrder(order);
            return ResponseEntity.ok("Order placed successfully!");
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error placing order: " + e.getMessage());
        }
    }

    // Update the status of an order
    @PutMapping("/update/{orderId}")
    public ResponseEntity<String> updateOrderStatus(@PathVariable Long orderId, @RequestParam String status) {
        int result = orderService.updateOrderStatus(orderId, status);
        if (result > 0) {
            return ResponseEntity.ok("Order status updated successfully!");
        } else {
            return ResponseEntity.badRequest().body("Failed to update order status.");
        }
    }

    // Delete an order by its ID
    @DeleteMapping("/delete/{orderId}")
    public ResponseEntity<String> deleteOrder(@PathVariable Long orderId) {
        int result = orderService.deleteOrder(orderId);
        if (result > 0) {
            return ResponseEntity.ok("Order deleted successfully!");
        } else {
            return ResponseEntity.badRequest().body("Failed to delete order.");
        }
    }
}
