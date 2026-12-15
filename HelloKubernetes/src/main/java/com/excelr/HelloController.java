package com.excelr;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloController {

	
	@GetMapping("/hello")
	public String hello()
	{
		return "Hello, World! Welcome to Docker  and kubernetes with Spring boot";
	}
}
