package com.example.ecommerce.repository;

import com.example.ecommerce.model.CartItem;
import com.example.ecommerce.model.Order;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.List;
import java.util.Optional;

import com.example.ecommerce.model.Address;

@Repository
public class OrderRepository {

    private final JdbcTemplate jdbcTemplate;
    

    public OrderRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    // RowMapper to map query results to Order objects
    private final RowMapper<Order> orderRowMapper = new RowMapper<Order>() {
        @Override
        public Order mapRow(ResultSet rs, int rowNum) throws SQLException {
            Order order = new Order();
            order.setId(rs.getLong("id"));
            order.setUserId(rs.getLong("user_id"));
            order.setTotalAmount(rs.getBigDecimal("total_amount"));
            order.setOrderDate(rs.getTimestamp("order_date").toLocalDateTime());
            order.setStatus(rs.getString("status"));
            return order;
        }
    };
      private final RowMapper<CartItem> cartItemRowMapper = new RowMapper<CartItem>() {
        @Override
        public CartItem mapRow(ResultSet rs, int rowNum) throws SQLException {
            CartItem cartItem = new CartItem();
            cartItem.setProductId(rs.getLong("product_id"));
            cartItem.setQuantity(rs.getInt("quantity"));
            cartItem.setPrice(rs.getBigDecimal("price"));
            return cartItem;
        }
    };
    // Create a new order
    public void createOrder(Order order, List<CartItem> cartItems) {
        String orderSql = "INSERT INTO orders (user_id, total_amount, payment_method,address_id) VALUES (?, ?, ?,?)";
        String orderItemSql = "INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)";
       System.out.println(cartItems);
        try (@SuppressWarnings("null")
        Connection conn = jdbcTemplate.getDataSource().getConnection()) {
            conn.setAutoCommit(false); // Start transaction

            long orderId;
            try (PreparedStatement pstmt = conn.prepareStatement(orderSql, Statement.RETURN_GENERATED_KEYS)) {
                pstmt.setLong(1, order.getUserId());
                pstmt.setBigDecimal(2, order.getTotalAmount());
                pstmt.setString(3, order.getPaymentMethod());
                pstmt.setInt(4, order.getAddress());
                

                pstmt.executeUpdate();
                try (ResultSet rs = pstmt.getGeneratedKeys()) {
                    if (rs.next()) {
                        orderId = rs.getLong(1);
                    } else {
                        throw new SQLException("Failed to retrieve generated order ID.");
                    }
                }
            }

            // Insert order items using batch processing
            try (PreparedStatement itemStmt = conn.prepareStatement(orderItemSql)) {
                for (CartItem item : cartItems) {
                    itemStmt.setLong(1, orderId);
                    itemStmt.setLong(2, item.getProductId());
                    itemStmt.setInt(3, item.getQuantity());
                    itemStmt.setBigDecimal(4, item.getPrice());
                    itemStmt.addBatch();
                }
                itemStmt.executeBatch();
            }

            conn.commit(); // Commit transaction
        } catch (SQLException e) {
            e.printStackTrace();
            try {
                jdbcTemplate.getDataSource().getConnection().rollback();
            } catch (SQLException rollbackEx) {
                rollbackEx.printStackTrace();
            }
        }
    }
 public List<CartItem> getCartItemsForOrder(Long orderId) {
        String sql = "SELECT * FROM order_items WHERE order_id = ?";
        return jdbcTemplate.query(sql, cartItemRowMapper, orderId);
    }

    // Get all orders for a specific user
    public List<Order> getOrdersByUserId(Long userId) {
        String sql = "SELECT * FROM orders WHERE user_id = ?";
        return jdbcTemplate.query(sql, (rs,rowNum) ->{
        
               Order order = new Order();
            

            order.setId(rs.getLong("id"));
            order.setUserId(rs.getLong("user_id"));
            order.setTotalAmount(rs.getBigDecimal("total_amount"));
            order.setOrderDate(rs.getTimestamp("order_date").toLocalDateTime());
            order.setPaymentMethod(rs.getString("payment_method"));
            order.setStatus(rs.getString("status"));
             List<CartItem> cartItems = getCartItemsForOrder(rs.getLong("id"));
             
        order.setCartItems(cartItems);
        return order;
        }, userId);
    }

    // Get an order by its ID
    public Optional<Order> getOrderById(Long id) {
        String sql = "SELECT * FROM orders WHERE id = ?";
        return jdbcTemplate.query(sql, orderRowMapper, id).stream().findFirst();
    }

    // Update the status of an order
    public int updateOrderStatus(Long id, String status) {
        String sql = "UPDATE orders SET status = ? WHERE id = ?";
        return jdbcTemplate.update(sql, status, id);
    }

    // Delete an order by its ID
    public int deleteOrder(Long id) {
        String sql = "DELETE FROM orders WHERE id = ?";
        return jdbcTemplate.update(sql, id);
    }
}
