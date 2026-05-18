package com.example.ecommerce.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.ecommerce.model.Wishlist;
import com.example.ecommerce.service.WishlistService;

@RestController
@RequestMapping("/api")
public class WishlistController {

    private final WishlistService wishlistService;

    @Autowired
    public WishlistController(WishlistService wishlistService) {
        this.wishlistService = wishlistService;
    }

    // Add an item to the wishlist
    @PostMapping("/wishlist")
    public ResponseEntity<String> addToWishlist(@RequestBody Wishlist wishlist) {
        System.out.println(wishlist);
        int result = wishlistService.addToWishlist(wishlist);
        if (result > 0) {
            return ResponseEntity.ok("Item added to wishlist successfully!");
        } else {
            return ResponseEntity.ok("Failed to add item to wishlist.");
        }
    }

    // Get all wishlist items for a user
    @GetMapping("/user/{userId}")
    public List<Wishlist> getWishlistItems(@PathVariable Long userId) {
        return wishlistService.getWishlistItems(userId);
    }

    // Get a wishlist item by its ID
    @GetMapping("/usewishlist/{id}")
    public Optional<Wishlist> getWishlistItemById(@PathVariable Long id) {
        return wishlistService.getWishlistItemById(id);
    }

    // Remove an item from the wishlist by its ID
    @DeleteMapping("/userwishlist/{id}")
    public String removeFromWishlist(@PathVariable Long id) {
        System.out.println("delete :"+id);
        int result = wishlistService.removeFromWishlist(id);
        if (result > 0) {
            return "Item removed from wishlist successfully!";
        } else {
            return "Failed to remove item from wishlist.";
        }
    }
}
