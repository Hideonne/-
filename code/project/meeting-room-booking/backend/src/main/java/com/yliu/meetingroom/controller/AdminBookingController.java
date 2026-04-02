package com.yliu.meetingroom.controller;

import com.yliu.meetingroom.common.Result;
import com.yliu.meetingroom.entity.vo.BookingVO;
import com.yliu.meetingroom.entity.vo.PageResult;
import com.yliu.meetingroom.service.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@RestController
@RequestMapping("/api/admin/bookings")
@RequiredArgsConstructor
public class AdminBookingController {

    private final BookingService bookingService;

    @GetMapping
    public Result<PageResult<BookingVO>> list(
            @RequestParam(required = false) Long roomId,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam(required = false) String status,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int size) {
        return Result.success(bookingService.getAdminBookings(roomId, date, status, page, size));
    }

    @GetMapping("/{id}")
    public Result<BookingVO> getById(@PathVariable Long id) {
        return Result.success(bookingService.getById(id));
    }

    @DeleteMapping("/{id}")
    public Result<Void> cancel(@PathVariable Long id) {
        bookingService.cancel(id);
        return Result.success(null);
    }
}
