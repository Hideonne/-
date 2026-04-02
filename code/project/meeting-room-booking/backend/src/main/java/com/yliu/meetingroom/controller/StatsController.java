package com.yliu.meetingroom.controller;

import com.yliu.meetingroom.common.Result;
import com.yliu.meetingroom.entity.vo.StatsVO;
import com.yliu.meetingroom.service.StatsService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/stats")
@RequiredArgsConstructor
public class StatsController {

    private final StatsService statsService;

    @GetMapping("/usage")
    public Result<List<StatsVO.UsageItem>> usage(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        if (startDate == null) startDate = LocalDate.now().minusMonths(1);
        if (endDate == null) endDate = LocalDate.now();
        return Result.success(statsService.getUsage(startDate, endDate));
    }

    @GetMapping("/trend")
    public Result<List<StatsVO.TrendItem>> trend(@RequestParam(defaultValue = "7") int days) {
        return Result.success(statsService.getTrend(days));
    }

    @GetMapping("/popular")
    public Result<List<StatsVO.PopularItem>> popular(@RequestParam(defaultValue = "10") int limit) {
        return Result.success(statsService.getPopular(limit));
    }
}
