package com.klu.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;


import com.klu.model.Laptops;
import com.klu.model.User;

import com.klu.repo.LaptopsRepository;
import com.klu.repo.UserRepository;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private LaptopsRepository laptopsRepository;
    
    
    public void saveUser(User user) {
        userRepository.save(user);
    }

    public boolean authenticateUser(User user) {
        User existingUser = userRepository.findByUsername(user.getUsername());
        return existingUser != null && existingUser.getPassword().equals(user.getPassword());
    }
    
    public List<Laptops> getAllLaptops()
	{
		return laptopsRepository.findAll();	
	}
    
    public void deleteLaptop(Long id) {
        laptopsRepository.deleteById(id);
    }
    
    public Laptops saveLaptop(Laptops laptop) {
        return laptopsRepository.save(laptop);
    }
}
