// com.chat.dto.RegisterRequest
package com.chat.dto;

public class RegisterRequest {

    private String name;
    private String email;
    private String password;
    private String phone;

    // ✅ USER TYPES THIS
    private String standardName;

    private String division;
    private String rollNumber;

    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getPassword() { return password; }
    public String getPhone() { return phone; }
    public String getStandardName() { return standardName; }
    public String getDivision() { return division; }
    public String getRollNumber() { return rollNumber; }

    public void setName(String name) { this.name = name; }
    public void setEmail(String email) { this.email = email; }
    public void setPassword(String password) { this.password = password; }
    public void setPhone(String phone) { this.phone = phone; }
    public void setStandardName(String standardName) { this.standardName = standardName; }
    public void setDivision(String division) { this.division = division; }
    public void setRollNumber(String rollNumber) { this.rollNumber = rollNumber; }
}