package com.vision.infra.security;

import com.vision.iam.repository.UserRepository;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class SecurityFilter extends OncePerRequestFilter {

    @Autowired
    TokenService tokenService;

    @Autowired
    UserRepository userRepository;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {
        var token = this.recoverToken(request);
        if (token != null) {
            System.out.println(
                    "SecurityFilter: Token found: " + token.substring(0, Math.min(token.length(), 10)) + "...");
            var login = tokenService.validateToken(token);

            if (login != null && !login.isEmpty()) {
                System.out.println("SecurityFilter: Token valid for user: " + login);
                var userOptional = userRepository.findByEmail(login);

                if (userOptional.isPresent()) {
                    UserDetails user = userOptional.get();
                    System.out.println("SecurityFilter: User found in DB. Authorities: " + user.getAuthorities());
                    var authentication = new UsernamePasswordAuthenticationToken(user, null, user.getAuthorities());
                    SecurityContextHolder.getContext().setAuthentication(authentication);
                } else {
                    System.out.println("SecurityFilter: User not found in DB for login: " + login);
                }
            } else {
                System.out.println("SecurityFilter: Token validation failed (login is null or empty)");
            }
        } else {
            System.out.println("SecurityFilter: No token found in request headers");
        }
        filterChain.doFilter(request, response);
    }

    private String recoverToken(HttpServletRequest request) {
        var authHeader = request.getHeader("Authorization");
        if (authHeader == null)
            return null;
        return authHeader.replace("Bearer ", "");
    }
}
