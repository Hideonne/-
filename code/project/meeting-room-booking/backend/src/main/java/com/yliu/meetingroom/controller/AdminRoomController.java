package com.yliu.meetingroom.controller;

import cn.dev33.satoken.annotation.SaCheckRole;
import com.yliu.meetingroom.common.Result;
import com.yliu.meetingroom.entity.dto.MeetingRoomDTO;
import com.yliu.meetingroom.entity.vo.MeetingRoomVO;
import com.yliu.meetingroom.service.MeetingRoomService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/rooms")
@RequiredArgsConstructor
@SaCheckRole("ADMIN")
public class AdminRoomController {

    private final MeetingRoomService meetingRoomService;

    @GetMapping
    public Result<List<MeetingRoomVO>> list() {
        return Result.success(meetingRoomService.listAll());
    }

    @GetMapping("/{id}")
    public Result<MeetingRoomVO> getById(@PathVariable Long id) {
        return Result.success(meetingRoomService.getById(id));
    }

    @PostMapping
    public Result<MeetingRoomVO> create(@RequestBody MeetingRoomDTO dto) {
        return Result.success(meetingRoomService.create(dto));
    }

    @PutMapping("/{id}")
    public Result<MeetingRoomVO> update(@PathVariable Long id, @RequestBody MeetingRoomDTO dto) {
        return Result.success(meetingRoomService.update(id, dto));
    }

    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        meetingRoomService.delete(id);
        return Result.success(null);
    }
}
