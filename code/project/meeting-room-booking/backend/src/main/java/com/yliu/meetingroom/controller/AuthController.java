package com.yliu.meetingroom.controller;

import com.yliu.meetingroom.common.Result;
import com.yliu.meetingroom.entity.dto.LoginDTO;
import com.yliu.meetingroom.entity.vo.LoginVO;
import com.yliu.meetingroom.entity.vo.UserVO;
import com.yliu.meetingroom.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    public Result<LoginVO> login(@RequestBody LoginDTO dto) {
        LoginVO vo = authService.login(dto);
        return Result.success(vo);
    }

    @PostMapping("/logout")
    public Result<Void> logout() {
        authService.logout();
        return Result.success(null);
    }

    @GetMapping("/me")
    public Result<UserVO> me() {
        UserVO user = authService.getCurrentUser();
        return Result.success(user);
    }
}
