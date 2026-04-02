package com.yliu.meetingroom.entity.domain;

import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = true)
@TableName("meeting_room")
public class MeetingRoom extends BaseDO {

    private String name;
    private String location;
    private Integer capacity;
    private String equipment;
    private String status;
    private String description;
}
