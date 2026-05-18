package com.example.ecommerce.service;

import com.example.ecommerce.model.Cart;
import org.springframework.stereotype.Service;
import com.example.ecommerce.repository.*;
import java.util.List;
import java.util.Optional;

@Service
public class CartService {

    private final CartRepository cartRepository;

    public CartService(CartRepository cartRepository) {
        this.cartRepository = cartRepository;
    }

    // Add a new item to the cart
    public int addToCart(Cart cart) {
        return cartRepository.addToCart(cart);
    }

    // Get all cart items for a user
    public List<Cart> getCartItems(Long userId) {
        return cartRepository.getCartItems(userId);
    }

    // Get a cart item by its ID
    public Optional<Cart> getCartItemById(Long id) {
        return cartRepository.getCartItemById(id);
    }

    // Update the quantity of a cart item
    public int updateCartItem(Long id, int quantity) {
        return cartRepository.updateCartItem(id, quantity);
    }

    // Remove a cart item by its ID
    public int removeFromCart(Long id) {
        return cartRepository.removeFromCart(id);
    }
}

