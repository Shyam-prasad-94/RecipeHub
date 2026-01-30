package com.example.backend.controller;

import com.example.backend.entity.User;
import com.example.backend.service.UserService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // REGISTER USER
    @PostMapping("/register")
    public String register(@RequestBody User user) {
        if (userService.exists(user.getUsername())) {
            return "username_exists";
        }

        // Default role USER
        if (user.getRole() == null) {
            user.setRole("USER");
        }

        userService.register(user);
        return "registered";
    }

    // LOGIN USER
    @PostMapping("/login")
    public User login(@RequestBody User loginInfo) {
        User user = userService.login(loginInfo.getUsername(), loginInfo.getPassword());
        return user;  // returns null if invalid
    }

    // GET USER BY USERNAME
    @GetMapping("/{username}")
    public User getUser(@PathVariable String username) {
        return userService.getUser(username);
    }
}
