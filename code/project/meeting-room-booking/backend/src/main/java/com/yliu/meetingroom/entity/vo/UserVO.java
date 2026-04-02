package com.yliu.meetingroom.entity.vo;

import lombok.Data;

@Data
public class UserVO {
    private Long id;
    private String username;
    private String realName;
    private String role;

    public static UserVO from(Long id, String username, String realName, String role) {
        UserVO vo = new UserVO();
        vo.setId(id);
        vo.setUsername(username);
        vo.setRealName(realName);
        vo.setRole(role);
        return vo;
    }
}
