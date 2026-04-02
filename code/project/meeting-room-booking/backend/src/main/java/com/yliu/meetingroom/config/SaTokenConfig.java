package com.yliu.meetingroom.config;

import cn.dev33.satoken.SaManager;
import org.springframework.context.annotation.Configuration;

import jakarta.annotation.PostConstruct;

@Configuration
public class SaTokenConfig {

    @PostConstruct
    public void init() {
        System.out.println("Sa-Token 配置初始化完成： " + SaManager.getConfig());
    }
}
