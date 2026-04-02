package com.yliu.meetingroom.controller;

import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.yliu.meetingroom.common.Result;
import com.yliu.meetingroom.entity.dto.BookingDTO;
import com.yliu.meetingroom.entity.vo.BookingVO;
import com.yliu.meetingroom.service.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    @GetMapping("/my")
    public Result<Page<BookingVO>> myBookings(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int size) {
        return Result.success(bookingService.getMyBookings(page, size));
    }

    @GetMapping("/{id}")
    public Result<BookingVO> getById(@PathVariable Long id) {
        return Result.success(bookingService.getById(id));
    }

    @PostMapping
    public Result<BookingVO> create(@RequestBody BookingDTO dto) {
        return Result.success(bookingService.create(dto));
    }

    @DeleteMapping("/{id}")
    public Result<Void> cancel(@PathVariable Long id) {
        bookingService.cancel(id);
        return Result.success(null);
    }
}
