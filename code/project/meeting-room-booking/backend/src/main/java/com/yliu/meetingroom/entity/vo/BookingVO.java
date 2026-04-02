package com.yliu.meetingroom.entity.vo;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.yliu.meetingroom.entity.domain.Booking;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Data
public class BookingVO {
    private Long id;
    private Long roomId;
    private String roomName;
    private Long userId;
    private String userName;
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate bookingDate;
    @JsonFormat(pattern = "HH:mm:ss")
    private LocalTime startTime;
    @JsonFormat(pattern = "HH:mm:ss")
    private LocalTime endTime;
    private String title;
    private Integer attendeeCount;
    private String description;
    private String status;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
