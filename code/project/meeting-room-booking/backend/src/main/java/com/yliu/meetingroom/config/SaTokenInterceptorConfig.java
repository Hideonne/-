package com.yliu.meetingroom.config;

import cn.dev33.satoken.interceptor.SaInterceptor;
import cn.dev33.satoken.router.SaRouter;
import cn.dev33.satoken.stp.StpUtil;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class SaTokenInterceptorConfig implements WebMvcConfigurer {

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(new SaInterceptor(handle -> {
            SaRouter.match("/api/**").check(r -> StpUtil.checkLogin());
            SaRouter.match("/api/admin/**").check(r -> StpUtil.checkRole("ADMIN"));
            SaRouter.match("/api/stats/**").check(r -> StpUtil.checkRole("ADMIN"));
        }))
                .addPathPatterns("/api/**")
                .excludePathPatterns("/api/auth/login", "/api/auth/logout", "/swagger-ui/**", "/v3/api-docs/**");
    }
}
