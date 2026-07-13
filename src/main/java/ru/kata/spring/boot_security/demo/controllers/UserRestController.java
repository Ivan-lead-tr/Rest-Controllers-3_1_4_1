package ru.kata.spring.boot_security.demo.controllers;

import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import ru.kata.spring.boot_security.demo.dtos.UserDto;
import ru.kata.spring.boot_security.demo.mappers.UserMapper;
import ru.kata.spring.boot_security.demo.model.User;
import ru.kata.spring.boot_security.demo.service.UserService;

@RestController
@RequestMapping("/api/user")
@AllArgsConstructor
public class UserRestController {

    private final UserMapper userMapper;
    private final UserService userService;

    @PutMapping("/update")
    public ResponseEntity<UserDto> updateUser(@AuthenticationPrincipal User upUser,
                                              @RequestBody UserDto userDto) {

        User user = userService.updateUserProfile(upUser.getId(), userDto);
        return ResponseEntity.ok(userMapper.toDto(user));
    }
}
