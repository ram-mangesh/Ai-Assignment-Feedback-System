package com.chat.dto;

public class AuthResponse {

    private String token;
    private String role;
    private String name;
    private Long id;

    private String stdYear;    // "STD 5"
    private Long standardId;   // 5

    private String division;
    private String rollNumber;

    public AuthResponse(
            String token,
            String role,
            String name,
            Long id,
            String stdYear,
            Long standardId,
            String division,
            String rollNumber
    ) {
        this.token = token;
        this.role = role;
        this.name = name;
        this.id = id;
        this.stdYear = stdYear;
        this.standardId = standardId;
        this.division = division;
        this.rollNumber = rollNumber;
    }

    // getters only (or setters if you want)
    public String getToken() { return token; }
    public String getRole() { return role; }
    public String getName() { return name; }
    public Long getId() { return id; }
    public String getStdYear() { return stdYear; }
    public Long getStandardId() { return standardId; }
    public String getDivision() { return division; }
    public String getRollNumber() { return rollNumber; }
}