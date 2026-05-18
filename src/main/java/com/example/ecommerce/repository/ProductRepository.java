package com.example.ecommerce.repository;

import java.util.List;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import com.example.ecommerce.model.Product;

@Repository
public class ProductRepository {
  
    private final JdbcTemplate jdbcTemplate;

    public ProductRepository(JdbcTemplate jdbcTemplate)
    {
        this.jdbcTemplate=jdbcTemplate;
    }
    // RowMapper to map query result to Product object
    private final RowMapper<Product> productRowMapper = (rs, rowNum) -> {
        Product product= new Product();
       product.setId(rs.getLong("id"));
        product.setName(rs.getString("name"));
        product.setDescription(rs.getString("description"));
        product.setPrice(rs.getDouble("price"));
        product.setStock(rs.getInt("stock"));
        product.setRating(rs.getDouble("rating"));
        product.setTargetAudience(rs.getString("target_audience"));
        product.setCategory(rs.getString("category"));
        product.setInitialQuantity(rs.getInt("initial_quantity"));
    
            
        
        return product;
    };
      public List<Product> getAllProducts() {
        String sql = "SELECT * FROM product";
         List<Product> products = jdbcTemplate.query(sql, productRowMapper);
        for (Product product : products) {
            loadProductCollections(product);

        }

        return products;

    }
  public Product getProductById(Long id) {
    String sql = "SELECT * FROM product WHERE id = ?";
    return jdbcTemplate.queryForObject(sql, productRowMapper, id);
  }
   public int createProduct(Product product) {
        String sql = "INSERT INTO product (name, description, price, stock, rating, images) VALUES (?, ?, ?, ?, ?, ?)";
        return jdbcTemplate.update(sql,
                product.getName(),
                product.getDescription(),
                product.getPrice(),
                product.getStock(),
                product.getRating()
                // String.join(",", product.getImages())
                );
    }

    public int deleteProduct(Long id) {
        String sql = "DELETE FROM product WHERE id = ?";
        return jdbcTemplate.update(sql, id);
    }
      private void loadProductCollections(Product product) {
        Long productId = product.getId();

        // Load images
        String imageSql = "SELECT image_url FROM product_images WHERE product_id = ?";
        List<String> images = jdbcTemplate.query(imageSql, (rs, rowNum) -> rs.getString("image_url"), productId);
        System.out.println(images.size());
        product.setImages(images);

        // Load features
        String featureSql = "SELECT feature FROM product_features WHERE product_id = ?";
        List<String> features = jdbcTemplate.query(featureSql, (rs, rowNum) -> rs.getString("feature"), productId);
        product.setFeatures(features);

        // Load sizes
        String sizeSql = "SELECT size FROM product_sizes WHERE product_id = ?";
        List<String> sizes = jdbcTemplate.query(sizeSql, (rs, rowNum) -> rs.getString("size"), productId);
        product.setSizes(sizes);
    }
}

