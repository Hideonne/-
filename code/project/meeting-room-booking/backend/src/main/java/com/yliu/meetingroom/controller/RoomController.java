package com.yliu.meetingroom.controller;

import com.yliu.meetingroom.common.Result;
import com.yliu.meetingroom.entity.vo.MeetingRoomVO;
import com.yliu.meetingroom.service.MeetingRoomService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/rooms")
@RequiredArgsConstructor
public class RoomController {

    private final MeetingRoomService meetingRoomService;

    @GetMapping
    public Result<List<MeetingRoomVO>> listAvailable() {
        List<MeetingRoomVO> all = meetingRoomService.listAll();
        List<MeetingRoomVO> available = all.stream()
                .filter(r -> "ACTIVE".equals(r.getStatus()))
                .collect(Collectors.toList());
        return Result.success(available);
    }
}
