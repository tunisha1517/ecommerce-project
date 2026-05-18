package com.example.ecommerce.repository;
import com.example.ecommerce.model.Address;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;

@Repository
public class AddressRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    // Fetch addresses by user ID
    public List<Address> findByUserId(Long userId) {
        String sql = "SELECT * FROM address WHERE user_id = ?";
        return jdbcTemplate.query(sql, new AddressRowMapper(), userId);
    }

    // Fetch a specific address by ID
    public Address findById(Long id) {
        String sql = "SELECT * FROM address WHERE id = ?";
        return jdbcTemplate.queryForObject(sql, new AddressRowMapper(), id);
    }

    // RowMapper to map ResultSet to Address object
    private static class AddressRowMapper implements RowMapper<Address> {
        @Override
        public Address mapRow(ResultSet rs, int rowNum) throws SQLException {
            Address address = new Address();
            address.setId(rs.getInt("id"));
            address.setUserId(rs.getLong("user_id"));
            address.setFullName(rs.getString("full_name"));
            address.setPhoneNumber(rs.getString("phone_number"));
            address.setStreetAddress(rs.getString("street_address"));
            address.setCity(rs.getString("city"));
            address.setState(rs.getString("state"));
            address.setPostalCode(rs.getString("postal_code"));
            address.setCountry(rs.getString("country"));
            address.setDefault(rs.getBoolean("is_default"));
            address.setCreatedAt(rs.getTimestamp("created_at"));
            address.setUpdatedAt(rs.getTimestamp("updated_at"));
            return address;
        }
    }
}

