package com.yliu.meetingroom.entity.dto;

import lombok.Data;

@Data
public class MeetingRoomDTO {
    private String name;
    private String location;
    private Integer capacity;
    private String equipment;
    private String status;
    private String description;
}
