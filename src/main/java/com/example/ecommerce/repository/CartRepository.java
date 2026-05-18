package com.example.ecommerce.repository;

import com.example.ecommerce.model.Cart;
import com.example.ecommerce.model.Product;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

@Repository
public class CartRepository {

    private final JdbcTemplate jdbcTemplate;

    public CartRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    // RowMapper to map query results to Cart objects
    private final RowMapper<Cart> cartRowMapper = new RowMapper<Cart>() {
        @Override
        public Cart mapRow(ResultSet rs, int rowNum) throws SQLException {
            Cart cart = new Cart();
            cart.setId(rs.getLong("id"));
            cart.setUserId(rs.getLong("user_id"));
            cart.setProductId(rs.getLong("product_id"));
            cart.setQuantity(rs.getInt("quantity"));
            cart.setSize(rs.getString("size"));
            
            return cart;
        }
    };

    // Add a new cart item
    public int addToCart(Cart cart) {
        System.out.println("cart :"+cart.toString());
        String sql = "INSERT INTO cart (user_id, product_id, quantity, size) VALUES (?, ?, ?, ?)";
        return jdbcTemplate.update(sql,
                cart.getUserId(),
                cart.getProductId(),
                cart.getQuantity(),
            cart.getSize());
    }

    // Get all cart items for a user
   public List<Cart> getCartItems(Long userId) {
    String sql = "SELECT c.id AS cart_id, c.user_id, c.product_id, c.quantity, c.size, " +
                 "p.id AS product_id, p.name AS product_name, p.price AS product_price, p.description, " + // ✅ Added p.description
                 "GROUP_CONCAT(pi.image_url) AS product_images " +
                 "FROM cart c " +
                 "JOIN product p ON c.product_id = p.id " +
                 "LEFT JOIN product_images pi ON p.id = pi.product_id " +
                 "WHERE c.user_id = ? " +
                 "GROUP BY c.id, c.user_id, c.product_id, c.quantity, c.size, p.id, p.name, p.price, p.description"; // ✅ Added p.description

    return jdbcTemplate.query(sql, (rs, rowNum) -> {
        Cart cart = new Cart();
        Product product = new Product();

        // Map cart fields
        cart.setId(rs.getLong("cart_id"));
        cart.setUserId(rs.getLong("user_id"));
        cart.setProductId(rs.getLong("product_id"));
        cart.setQuantity(rs.getInt("quantity"));
        cart.setSize(rs.getString("size"));

        // Map product fields
        product.setId(rs.getLong("product_id"));
        product.setName(rs.getString("product_name"));
        product.setPrice(rs.getDouble("product_price"));
        product.setDescription(rs.getString("description")); // ✅ Now it won't throw NullPointerException

        // Map product images as a list
        String images = rs.getString("product_images");
        if (images != null) {
            product.setImages(new ArrayList<>(Arrays.asList(images.split(",")))); // ✅ Fixed to allow modifications
        } else {
            product.setImages(new ArrayList<>()); // ✅ Prevents null pointer issues
        }

        // Associate the product with the cart
        cart.setProduct(product);

        return cart;
    }, userId);
}


    // Get a cart item by its ID
    public Optional<Cart> getCartItemById(Long id) {
        String sql = "SELECT * FROM cart WHERE id = ?";
        return jdbcTemplate.query(sql, cartRowMapper, id).stream().findFirst();
    }

    // Update the quantity of a cart item
    public int updateCartItem(Long id, int quantity) {
        String sql = "UPDATE cart SET quantity = ? WHERE id = ?";
        return jdbcTemplate.update(sql, quantity, id);
    }

    // Remove a cart item by its ID
    public int removeFromCart(Long id) {
        String sql = "DELETE FROM cart WHERE id = ?";
        return jdbcTemplate.update(sql, id);
    }
}
