package com.chat.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.chat.dto.*;
import com.chat.entity.Standard;
import com.chat.entity.User;
import com.chat.repo.StandardRepo;
import com.chat.repo.Userrepo;
import com.chat.security.JwtUtil;

@Service
public class AuthService {

    private final Userrepo userRepo;
    private final PasswordEncoder encoder;
    private final JwtUtil jwtUtil;
    private StandardRepo standardRepo;

    public AuthService(Userrepo userRepo,
                       PasswordEncoder encoder,
                       JwtUtil jwtUtil,
                       StandardRepo standardRepo) {
        this.userRepo = userRepo;
        this.encoder = encoder;
        this.jwtUtil = jwtUtil;
        this.standardRepo= standardRepo;
    }

    //  USER REGISTER
public String register(RegisterRequest req) {

    if (req.getStandardName() == null || req.getStandardName().isBlank()) {
        throw new RuntimeException("Standard is required");
    }

    String normalized = req.getStandardName().trim().toUpperCase();

    Standard standard = standardRepo
        .findByNameIgnoreCase(normalized)
        .orElseGet(() -> {
            Standard s = new Standard();
            s.setName(normalized);
            return standardRepo.save(s);
        });

    User user = new User();
    user.setName(req.getName());
    user.setEmail(req.getEmail());
    user.setPassword(encoder.encode(req.getPassword()));
    user.setPhone(req.getPhone());

    user.setStandard(standard);      // FK
    user.setStdYear(normalized);     // 🔥 THIS LINE FIXES REGISTRATION
    user.setDivision(req.getDivision());
    user.setRollNumber(req.getRollNumber());
    user.setRole("STUDENT");

    userRepo.save(user);
    return "User registered successfully";
}
    // USER + ADMIN LOGIN
   public AuthResponse login(LoginRequest req) {

	    User user = userRepo.findByEmail(req.getEmail())
	            .orElseThrow(() -> new RuntimeException("Invalid credentials"));

	    if (!encoder.matches(req.getPassword(), user.getPassword())) {
	        throw new RuntimeException("Invalid credentials");
	    }

	    String token = jwtUtil.generateToken(
	            user.getEmail(),
	            user.getRole()
	    );
	    return new AuthResponse(
	    	    token,
	    	    user.getRole(),
	    	    user.getName(),
	    	    user.getId(),
	    	    user.getStandard().getName(), // display
	    	    user.getStandard().getId(),   // REAL ID
	    	    user.getDivision(),
	    	    user.getRollNumber()
	    	);
	}

}
