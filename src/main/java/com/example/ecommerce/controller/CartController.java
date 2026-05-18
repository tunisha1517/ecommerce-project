package com.example.ecommerce.controller;

import com.example.ecommerce.model.Cart;
import com.example.ecommerce.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "http://localhost:3000")
public class CartController {

    private final CartService cartService;

    @Autowired
    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    // Add an item to the cart
    @PostMapping("/add")
    public ResponseEntity<String> addToCart(@RequestBody Cart cart) {
        int rowsAffected = cartService.addToCart(cart);
        if (rowsAffected > 0) {
            return ResponseEntity.ok("Item added to cart successfully.");
        }
        return ResponseEntity.badRequest().body("Failed to add item to cart.");
    }

    // Get all cart items for a user
    @GetMapping("/{userId}")
    public ResponseEntity<List<Cart>> getCartItems(@PathVariable Long userId) {
        List<Cart> cartItems = cartService.getCartItems(userId);
        if (cartItems.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(cartItems);
    }

    // Get a specific cart item by its ID
    @GetMapping("/item/{cartId}")
    public ResponseEntity<Cart> getCartItemById(@PathVariable Long cartId) {
        Optional<Cart> cartItem = cartService.getCartItemById(cartId);
        return cartItem.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Update the quantity of a cart item
    @PutMapping("/update/{cartId}")
    public ResponseEntity<String> updateCartItem(@PathVariable Long cartId, @RequestParam int quantity) {
        int rowsAffected = cartService.updateCartItem(cartId, quantity);
        if (rowsAffected > 0) {
            return ResponseEntity.ok("Cart item updated successfully.");
        }
        return ResponseEntity.badRequest().body("Failed to update cart item.");
    }

    // Remove a cart item by its ID
     @PostMapping("/remove")
public ResponseEntity<?> removeFromCart(@RequestBody Map<String, Object> request) {
    try {
        
        Long userId = Long.valueOf(request.get("userId").toString()); // Convert to Long
       System.out.println(userId);
        cartService.removeFromCart(userId);

        return ResponseEntity.ok("Item removed from cart successfully");
    } catch (Exception e) {
        return ResponseEntity.badRequest().body("Invalid request: " + e.getMessage());
    }
}

}