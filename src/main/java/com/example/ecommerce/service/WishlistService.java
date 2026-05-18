package com.example.ecommerce.service;

import com.example.ecommerce.model.Wishlist;
import com.example.ecommerce.repository.WishlistRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class WishlistService {

    private final WishlistRepository wishlistRepository;

    public WishlistService(WishlistRepository wishlistRepository) {
        this.wishlistRepository = wishlistRepository;
    }

    // Add an item to the wishlist
    public int addToWishlist(Wishlist wishlist) {
        return wishlistRepository.addToWishlist(wishlist);
    }

    // Get all wishlist items for a user
    public List<Wishlist> getWishlistItems(Long userId) {
        return wishlistRepository.getWishlistItems(userId);
    }

    // Get a wishlist item by its ID
    public Optional<Wishlist> getWishlistItemById(Long id) {
        return wishlistRepository.getWishlistItemById(id);
    }

    // Remove an item from the wishlist by its ID
    public int removeFromWishlist(Long id) {
        return wishlistRepository.removeFromWishlist(id);
    }
}
