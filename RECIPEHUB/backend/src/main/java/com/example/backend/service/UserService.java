package com.example.backend.service;

import com.example.backend.entity.User;
import com.example.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepo;

    public UserService(UserRepository userRepo) {
        this.userRepo = userRepo;
    }

    public User register(User user) {
        return userRepo.save(user);
    }

    public User login(String username, String password) {
        User user = userRepo.findByUsername(username);
        if (user == null) return null;

        // Plain password check (no hashing because you did not add encryption dependency)
        if (user.getPassword().equals(password)) {
            return user;
        }
        return null;
    }

    public boolean exists(String username) {
        return userRepo.existsByUsername(username);
    }

    public User getUser(String username) {
        return userRepo.findByUsername(username);
    }
}
