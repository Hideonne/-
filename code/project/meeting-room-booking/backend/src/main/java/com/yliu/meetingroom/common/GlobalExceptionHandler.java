package com.yliu.meetingroom.common;

import cn.dev33.satoken.exception.NotLoginException;
import cn.dev33.satoken.exception.NotPermissionException;
import cn.dev33.satoken.exception.NotRoleException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(BusinessException.class)
    public Result<Void> handleBusinessException(BusinessException e) {
        log.warn("业务异常: ", e);
        return Result.fail(e.getRespCode(), e.getMessage());
    }

    @ExceptionHandler(IllegalArgumentException.class)
    public Result<Void> handleIllegalArgumentException(IllegalArgumentException e) {
        log.warn("参数异常: ", e);
        return Result.fail(RespCode.PARAM_ERROR, e.getMessage());
    }

    @ExceptionHandler(NotLoginException.class)
    public ResponseEntity<Result<Void>> handleNotLoginException(NotLoginException e) {
        log.warn("未登录异常: ", e);
        String message = switch (e.getType()) {
            case NotLoginException.NOT_TOKEN -> NotLoginException.NOT_TOKEN_MESSAGE;
            case NotLoginException.INVALID_TOKEN -> NotLoginException.INVALID_TOKEN_MESSAGE;
            case NotLoginException.TOKEN_TIMEOUT -> NotLoginException.TOKEN_TIMEOUT_MESSAGE;
            case NotLoginException.BE_REPLACED -> NotLoginException.BE_REPLACED_MESSAGE;
            case NotLoginException.KICK_OUT -> NotLoginException.KICK_OUT_MESSAGE;
            case NotLoginException.TOKEN_FREEZE -> NotLoginException.TOKEN_FREEZE_MESSAGE;
            case NotLoginException.NO_PREFIX -> NotLoginException.NO_PREFIX_MESSAGE;
            default -> NotLoginException.DEFAULT_MESSAGE;
        };
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Result.fail(RespCode.UNAUTHORIZED, message));
    }

    @ExceptionHandler(NotPermissionException.class)
    public ResponseEntity<Result<Void>> handleNotPermissionException(NotPermissionException e) {
        log.warn("缺少权限: ", e);
        return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Result.fail(RespCode.FORBIDDEN, "缺少权限：" + e.getPermission()));
    }

    @ExceptionHandler(NotRoleException.class)
    public ResponseEntity<Result<Void>> handleNotRoleException(NotRoleException e) {
        log.warn("缺少角色: ", e);
        return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Result.fail(RespCode.FORBIDDEN, "缺少角色：" + e.getRole()));
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<Result<Void>> handleException(Exception e) {
        log.error("系统异常: ", e);
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Result.fail(RespCode.INTERNAL_SERVER_ERROR));
    }
}
