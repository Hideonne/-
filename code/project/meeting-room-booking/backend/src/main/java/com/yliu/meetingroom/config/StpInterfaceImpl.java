package com.yliu.meetingroom.config;

import cn.dev33.satoken.stp.StpInterface;
import com.yliu.meetingroom.entity.domain.AppUser;
import com.yliu.meetingroom.mapper.AppUserMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.Collections;
import java.util.List;

@Component
@RequiredArgsConstructor
public class StpInterfaceImpl implements StpInterface {

    private final AppUserMapper appUserMapper;

    @Override
    public List<String> getPermissionList(Object loginId, String loginType) {
        return Collections.emptyList();
    }

    @Override
    public List<String> getRoleList(Object loginId, String loginType) {
        AppUser user = appUserMapper.selectById(Long.valueOf(loginId.toString()));
        if (user == null || user.getRole() == null) {
            return Collections.emptyList();
        }
        return List.of(user.getRole());
    }
}
