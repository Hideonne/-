package com.yliu.meetingroom.service;

import cn.dev33.satoken.stp.StpUtil;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.yliu.meetingroom.common.BusinessException;
import com.yliu.meetingroom.entity.domain.AppUser;
import com.yliu.meetingroom.entity.dto.LoginDTO;
import com.yliu.meetingroom.entity.vo.LoginVO;
import com.yliu.meetingroom.entity.vo.UserVO;
import com.yliu.meetingroom.mapper.AppUserMapper;
import com.yliu.meetingroom.util.PasswordUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AppUserMapper appUserMapper;

    public LoginVO login(LoginDTO dto) {
        if (dto == null || dto.getUsername() == null || dto.getPassword() == null) {
            throw new BusinessException("用户名和密码不能为空");
        }

        AppUser user = appUserMapper.selectOne(
                new LambdaQueryWrapper<AppUser>()
                        .eq(AppUser::getUsername, dto.getUsername())
        );

        if (user == null) {
            throw new BusinessException("用户名或密码错误");
        }

        if (!"ACTIVE".equals(user.getStatus())) {
            throw new BusinessException("账号已被禁用");
        }

        if (!PasswordUtil.verifyPassword(dto.getPassword(), user.getPassword())) {
            throw new BusinessException("用户名或密码错误");
        }

        StpUtil.login(user.getId());
        String token = StpUtil.getTokenValue();

        UserVO userVO = UserVO.from(
                user.getId(),
                user.getUsername(),
                user.getRealName(),
                user.getRole()
        );

        return new LoginVO(token, userVO);
    }

    public void logout() {
        StpUtil.logout();
    }

    public UserVO getCurrentUser() {
        if (!StpUtil.isLogin()) {
            return null;
        }
        Long userId = StpUtil.getLoginIdAsLong();
        AppUser user = appUserMapper.selectById(userId);
        if (user == null) {
            return null;
        }
        return UserVO.from(
                user.getId(),
                user.getUsername(),
                user.getRealName(),
                user.getRole()
        );
    }
}
