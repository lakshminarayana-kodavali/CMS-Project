package com.klu.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.klu.model.Laptops;
import com.klu.model.User;
import com.klu.repo.LaptopsRepository;
import com.klu.repo.LaptopsRepository;
import com.klu.service.UserService;

@RestController
//@CrossOrigin("*")
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api")
public class UserController {

    @Autowired
    private UserService userService;
    
    @Autowired
    private LaptopsRepository laptopsRepository;

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody User user) {
    	System.out.println("Received User: " + user.getUsername() + ", " + user.getPassword());
        userService.saveUser(user);
        return ResponseEntity.ok("User registered successfully");
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody User user) {
        boolean isAuthenticated = userService.authenticateUser(user);
        return isAuthenticated ? ResponseEntity.ok("Login successful") : ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
    }
    
    @GetMapping("/viewlaptops")
	public List<Laptops> displayAllLaptops()
	{
		return userService.getAllLaptops();
	}
    
    @DeleteMapping("/deletelaptop/{id}")
    public void deleteLaptop(@PathVariable Long id) {
    	userService.deleteLaptop(id);
    }
    
    @PostMapping("/saveLaptop")
    public Laptops saveLaptop(@RequestBody Laptops laptop) {
    	System.out.println("Received Laptop: " + laptop);
        return userService.saveLaptop(laptop);
    }
    
    @PutMapping("/updateLaptop")
    public ResponseEntity<Laptops> updateLaptop(@RequestBody Laptops laptop) {
        Laptops existingLaptop = laptopsRepository.findById(laptop.getPid())
            .orElseThrow(() -> new RuntimeException("Laptop not found with id: " + laptop.getPid()));

        // Update the fields
        existingLaptop.setPname(laptop.getPname());
        existingLaptop.setPcost(laptop.getPcost());
        existingLaptop.setPqty(laptop.getPqty());
        existingLaptop.setPimage(laptop.getPimage());

        // Save and return the updated entity
        Laptops updatedLaptop = laptopsRepository.save(existingLaptop);
        return ResponseEntity.ok(updatedLaptop);
    }
    
    // Get Laptop by ID
    @GetMapping("/laptop/{id}")
    public ResponseEntity<Laptops> getLaptopById(@PathVariable Long id) {
        Laptops laptop = laptopsRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Laptop not found with ID: " + id));
        return ResponseEntity.ok(laptop);
    }
    
    

}
