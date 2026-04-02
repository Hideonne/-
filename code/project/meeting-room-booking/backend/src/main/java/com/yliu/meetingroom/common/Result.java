package com.yliu.meetingroom.common;

import lombok.Data;

@Data
public class Result<T> {

    private int code = 200;
    private T data;
    private String message;
    private Long timestamp = System.currentTimeMillis();

    public Result() {
    }

    public Result(T data) {
        this.data = data;
    }

    public Result(int code, T data) {
        this.code = code;
        this.data = data;
    }

    public Result(int code, T data, String message) {
        this.code = code;
        this.data = data;
        this.message = message;
    }

    public Result(RespCode respCode, T data) {
        this.code = respCode.getCode();
        this.data = data;
        this.message = respCode.getMessage();
    }

    public Result(RespCode respCode, T data, String message) {
        this.code = respCode.getCode();
        this.data = data;
        this.message = message;
    }

    public static <T> Result<T> success(T data) {
        return new Result<>(data);
    }

    public static <T> Result<T> success(RespCode respCode, T data) {
        return new Result<>(respCode, data);
    }

    public static <T> Result<T> fail(String message) {
        return new Result<>(RespCode.FAIL, null, message);
    }

    public static <T> Result<T> fail(RespCode respCode, String message) {
        return new Result<>(respCode, null, message);
    }

    public static <T> Result<T> fail(RespCode respCode) {
        return new Result<>(respCode, null, respCode.getMessage());
    }
}
