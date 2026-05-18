package com.example.ecommerce.repository;
import com.example.ecommerce.model.Product;
import com.example.ecommerce.model.Wishlist;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

@Repository
public class WishlistRepository {

    private final JdbcTemplate jdbcTemplate;

    public WishlistRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    // RowMapper to map query results to Wishlist objects
    private final RowMapper<Wishlist> wishlistRowMapper = new RowMapper<Wishlist>() {
        @Override
        public Wishlist mapRow(ResultSet rs, int rowNum) throws SQLException {
            Wishlist wishlist = new Wishlist();
            wishlist.setUserId(rs.getLong("user_id"));
            wishlist.setProductId(rs.getLong("product_id"));
            wishlist.setAddedAt(rs.getTimestamp("added_at").toLocalDateTime());
            return wishlist;
        }
    };

    // Add an item to the wishlist
    public int addToWishlist(Wishlist wishlist) {
        System.out.println(wishlist.toString());
        String sql = "INSERT INTO wishlist (user_id, product_id, added_at) VALUES (?, ?, ?)";
        return jdbcTemplate.update(sql,
                wishlist.getUserId(),
                wishlist.getProductId(),
                LocalDateTime.now());
    }

    // Get all wishlist items for a user
   public List<Wishlist> getWishlistItems(Long userId) {
    String sql = "SELECT w.id,p.id AS product_id, p.name AS product_name, p.price AS product_price, " +
                 "p.description, GROUP_CONCAT(pi.image_url) AS product_images " +
                 "FROM wishlist w " +
                 "JOIN product p ON p.id = w.product_id " +
                 "LEFT JOIN product_images pi ON p.id = pi.product_id " +
                 "WHERE w.user_id = ? " +
                 "GROUP BY w.id,p.id, p.name, p.price, p.description";

    return jdbcTemplate.query(sql, (rs, rowNum) -> {
        Wishlist wishlist = new Wishlist();
        Product product = new Product();

        // Map product fields
        wishlist.setId(rs.getLong("id"));
        product.setId(rs.getLong("product_id"));
        product.setName(rs.getString("product_name"));
        product.setPrice(rs.getDouble("product_price"));
        product.setDescription(rs.getString("description"));

        // Map product images as a list
        String images = rs.getString("product_images");
        if (images != null) {
            product.setImages(new ArrayList<>(Arrays.asList(images.split(","))));
        } else {
            product.setImages(new ArrayList<>());
        }

        // Associate the product with the wishlist
        wishlist.setProduct(product);

        return wishlist;
    }, userId);
}




    // Get a wishlist item by its ID
    public Optional<Wishlist> getWishlistItemById(Long id) {
        String sql = "SELECT * FROM wishlist WHERE id = ?";
        return jdbcTemplate.query(sql, wishlistRowMapper, id).stream().findFirst();
    }

    // Remove an item from the wishlist by its ID
    public int removeFromWishlist(Long Id) {
        String sql = "DELETE FROM wishlist WHERE id=?";
        return jdbcTemplate.update(sql, Id);
    }
}
