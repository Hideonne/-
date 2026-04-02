package com.yliu.meetingroom.common;

public class BusinessException extends RuntimeException {

    private RespCode respCode;

    public BusinessException(String message) {
        super(message);
        this.respCode = RespCode.BUSINESS_ERROR;
    }

    public BusinessException(RespCode respCode) {
        super(respCode.getMessage());
        this.respCode = respCode;
    }

    public BusinessException(RespCode respCode, String message) {
        super(message);
        this.respCode = respCode;
    }

    public BusinessException(RespCode respCode, String message, Throwable cause) {
        super(message, cause);
        this.respCode = respCode;
    }

    public RespCode getRespCode() {
        return respCode;
    }
}
