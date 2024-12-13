package com.klu.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.klu.model.Laptops;

public interface LaptopsRepository extends JpaRepository<Laptops, Long> {

}
