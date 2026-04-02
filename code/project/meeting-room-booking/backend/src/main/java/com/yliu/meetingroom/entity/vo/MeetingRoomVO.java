package com.yliu.meetingroom.entity.vo;

import com.yliu.meetingroom.entity.domain.MeetingRoom;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class MeetingRoomVO {
    private Long id;
    private String name;
    private String location;
    private Integer capacity;
    private String equipment;
    private String status;
    private String description;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public static MeetingRoomVO from(MeetingRoom room) {
        if (room == null) return null;
        MeetingRoomVO vo = new MeetingRoomVO();
        vo.setId(room.getId());
        vo.setName(room.getName());
        vo.setLocation(room.getLocation());
        vo.setCapacity(room.getCapacity());
        vo.setEquipment(room.getEquipment());
        vo.setStatus(room.getStatus());
        vo.setDescription(room.getDescription());
        vo.setCreatedAt(room.getCreatedAt());
        vo.setUpdatedAt(room.getUpdatedAt());
        return vo;
    }
}
