package com.example.ecommerce.service;
import com.example.ecommerce.repository.*;
import com.example.ecommerce.model.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public void registerUser(User user) {
        userRepository.saveUser(user); // Call repository to save user
    }

    public User findByUsername(String username) {
        return userRepository.findByUsername(username); // Call repository to fetch user by username
    }

    public void updateUser(User user) {
        userRepository.updateUser(user); // Call repository to update user
    }

    public void deleteUser(Long id) {
        userRepository.deleteUser(id); // Call repository to delete user
    }

    public List<User> getAllUsers() {
        return userRepository.getAllUsers(); // Get all users
    }
}