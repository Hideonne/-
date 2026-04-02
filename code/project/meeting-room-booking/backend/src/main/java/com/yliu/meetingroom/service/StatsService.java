package com.yliu.meetingroom.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.yliu.meetingroom.entity.domain.Booking;
import com.yliu.meetingroom.entity.vo.StatsVO;
import com.yliu.meetingroom.mapper.BookingMapper;
import com.yliu.meetingroom.mapper.MeetingRoomMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class StatsService {

    private final BookingMapper bookingMapper;
    private final MeetingRoomMapper meetingRoomMapper;

    public List<StatsVO.UsageItem> getUsage(LocalDate startDate, LocalDate endDate) {
        LambdaQueryWrapper<Booking> wrapper = new LambdaQueryWrapper<Booking>()
                .eq(Booking::getStatus, "ACTIVE");
        if (startDate != null) wrapper.ge(Booking::getBookingDate, startDate);
        if (endDate != null) wrapper.le(Booking::getBookingDate, endDate);
        List<Booking> list = bookingMapper.selectList(wrapper);
        Map<Long, Long> roomCount = list.stream()
                .collect(Collectors.groupingBy(Booking::getRoomId, Collectors.counting()));
        List<StatsVO.UsageItem> result = new ArrayList<>();
        roomCount.forEach((roomId, count) -> {
            var room = meetingRoomMapper.selectById(roomId);
            result.add(new StatsVO.UsageItem(room != null ? room.getName() : "未知", count));
        });
        return result;
    }

    public List<StatsVO.TrendItem> getTrend(int days) {
        LocalDate end = LocalDate.now();
        LocalDate start = end.minusDays(Math.max(0, days - 1));
        LambdaQueryWrapper<Booking> wrapper = new LambdaQueryWrapper<Booking>()
                .eq(Booking::getStatus, "ACTIVE")
                .ge(Booking::getBookingDate, start)
                .le(Booking::getBookingDate, end);
        List<Booking> list = bookingMapper.selectList(wrapper);
        Map<LocalDate, Long> dateCount = list.stream()
                .collect(Collectors.groupingBy(Booking::getBookingDate, Collectors.counting()));
        List<StatsVO.TrendItem> result = new ArrayList<>();
        for (LocalDate d = start; !d.isAfter(end); d = d.plusDays(1)) {
            result.add(new StatsVO.TrendItem(d.toString(), dateCount.getOrDefault(d, 0L)));
        }
        return result;
    }

    public List<StatsVO.PopularItem> getPopular(int limit) {
        LambdaQueryWrapper<Booking> wrapper = new LambdaQueryWrapper<Booking>()
                .eq(Booking::getStatus, "ACTIVE");
        List<Booking> list = bookingMapper.selectList(wrapper);
        Map<Long, Long> roomCount = list.stream()
                .collect(Collectors.groupingBy(Booking::getRoomId, Collectors.counting()));
        return roomCount.entrySet().stream()
                .sorted((a, b) -> Long.compare(b.getValue(), a.getValue()))
                .limit(limit > 0 ? limit : 10)
                .map(e -> {
                    var room = meetingRoomMapper.selectById(e.getKey());
                    return new StatsVO.PopularItem(room != null ? room.getName() : "未知", e.getValue());
                })
                .collect(Collectors.toList());
    }
}
