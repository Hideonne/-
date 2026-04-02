package com.yliu.meetingroom.entity.domain;

import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = true)
@TableName("app_user")
public class AppUser extends BaseDO {

    private String username;
    private String password;
    private String realName;
    private String role;
    private String status;
}
