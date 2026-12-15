package main.java.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import main.java.entity.Employee;
import main.java.service.EmployeeService;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class EmployeeController {

	@Autowired
	private EmployeeService employeeService;
	
	
	// create a employee
	@PostMapping("/addEmployee")
	public Employee addEmployee(@RequestBody Employee employee)
	{
		return employeeService.addEmployee(employee);
	}
	
	
	//to read all the employees
	@GetMapping("/getAllEmps")
	public List<Employee> getAllEmployees()
	{
		return employeeService.getAllEmployee();
	}
	
	
	
	//to read single employee
	
	@GetMapping("getEmp/{id}")
	public Optional<Employee> getEmpById(@PathVariable Integer id)
	{
		return employeeService.getEmpById(id);
	}
	
	
	//to update an employee
	@PutMapping("/updateEmp")
	public Employee updateEmployee(@RequestBody Employee employee)
	{
		return employeeService.updateEmployee(employee);
	}
	
	//delete an employee
	
	@DeleteMapping("/deleteEmp/{id}")
	public Boolean deleteEmp(@PathVariable Integer id)
	{
		return employeeService.deleteEmployeeById(id);
	}
	
	
	
	
	
	
	
	
	
	
	
	
	
	
}
