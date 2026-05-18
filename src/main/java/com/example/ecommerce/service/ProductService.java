package com.example.ecommerce.service;

import com.example.ecommerce.model.Product;
import com.example.ecommerce.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    // Get all products
    public List<Product> getAllProducts() {
        return productRepository.getAllProducts();
    }

    // Get a product by its ID
    public Product getProductById(Long id) {
        return productRepository.getProductById(id);
    }

    // Create a new product
    public int createProduct(Product product) {
        return productRepository.createProduct(product);
    }

    // Delete a product by its ID
    public int deleteProduct(Long id) {
        return productRepository.deleteProduct(id);
    }
}
