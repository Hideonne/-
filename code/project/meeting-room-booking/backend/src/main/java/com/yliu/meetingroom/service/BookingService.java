package com.yliu.meetingroom.service;

import cn.dev33.satoken.stp.StpUtil;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.yliu.meetingroom.common.BusinessException;
import com.yliu.meetingroom.entity.domain.AppUser;
import com.yliu.meetingroom.entity.domain.Booking;
import com.yliu.meetingroom.entity.domain.MeetingRoom;
import com.yliu.meetingroom.entity.dto.BookingDTO;
import com.yliu.meetingroom.entity.vo.BookingVO;
import com.yliu.meetingroom.mapper.AppUserMapper;
import com.yliu.meetingroom.mapper.BookingMapper;
import com.yliu.meetingroom.mapper.MeetingRoomMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingMapper bookingMapper;
    private final MeetingRoomMapper meetingRoomMapper;
    private final AppUserMapper appUserMapper;

    public Page<BookingVO> getMyBookings(int page, int size) {
        Long userId = StpUtil.getLoginIdAsLong();
        Page<Booking> p = bookingMapper.selectPage(
                new Page<>(page, size),
                new LambdaQueryWrapper<Booking>()
                        .eq(Booking::getUserId, userId)
                        .eq(Booking::getStatus, "ACTIVE")
                        .orderByDesc(Booking::getBookingDate, Booking::getStartTime)
        );
        return toVOPage(p);
    }

    public BookingVO getById(Long id) {
        Booking b = bookingMapper.selectById(id);
        if (b == null) return null;
        Long userId = StpUtil.getLoginIdAsLong();
        if (!b.getUserId().equals(userId) && !StpUtil.hasRole("ADMIN")) {
            throw new BusinessException("无权查看该预订");
        }
        return toVO(b);
    }

    public BookingVO create(BookingDTO dto) {
        validateDto(dto);
        Long userId = StpUtil.getLoginIdAsLong();

        List<Booking> overlapping = bookingMapper.selectOverlapping(
                dto.getRoomId(), dto.getBookingDate(), dto.getStartTime(), dto.getEndTime(), null);
        if (!overlapping.isEmpty()) {
            throw new BusinessException("该时间段与已有预订冲突，请选择其他时间");
        }

        MeetingRoom room = meetingRoomMapper.selectById(dto.getRoomId());
        if (room == null) throw new BusinessException("会议室不存在");
        if (!"ACTIVE".equals(room.getStatus())) throw new BusinessException("该会议室暂不可用");

        Booking booking = new Booking();
        booking.setRoomId(dto.getRoomId());
        booking.setUserId(userId);
        booking.setBookingDate(dto.getBookingDate());
        booking.setStartTime(dto.getStartTime());
        booking.setEndTime(dto.getEndTime());
        booking.setTitle(dto.getTitle().trim());
        booking.setAttendeeCount(dto.getAttendeeCount());
        booking.setDescription(dto.getDescription() != null ? dto.getDescription().trim() : null);
        booking.setStatus("ACTIVE");
        bookingMapper.insert(booking);
        return toVO(bookingMapper.selectById(booking.getId()));
    }

    public com.yliu.meetingroom.entity.vo.PageResult<BookingVO> getAdminBookings(Long roomId, LocalDate date, String status, int page, int size) {
        LambdaQueryWrapper<Booking> wrapper = new LambdaQueryWrapper<Booking>()
                .orderByDesc(Booking::getBookingDate, Booking::getStartTime);
        if (roomId != null) wrapper.eq(Booking::getRoomId, roomId);
        if (date != null) wrapper.eq(Booking::getBookingDate, date);
        if (status != null && !status.isBlank()) wrapper.eq(Booking::getStatus, status);
        Page<Booking> p = bookingMapper.selectPage(new Page<>(page, size), wrapper);
        List<BookingVO> list = p.getRecords().stream().map(this::toVO).collect(Collectors.toList());
        return new com.yliu.meetingroom.entity.vo.PageResult<>(list, p.getTotal(), p.getSize(), p.getCurrent(), p.getPages());
    }

    public void cancel(Long id) {
        Booking b = bookingMapper.selectById(id);
        if (b == null) throw new BusinessException("预订不存在");
        Long userId = StpUtil.getLoginIdAsLong();
        if (!b.getUserId().equals(userId) && !StpUtil.hasRole("ADMIN")) {
            throw new BusinessException("无权取消该预订");
        }
        if ("CANCELLED".equals(b.getStatus())) {
            throw new BusinessException("该预订已取消");
        }
        b.setStatus("CANCELLED");
        bookingMapper.updateById(b);
    }

    private void validateDto(BookingDTO dto) {
        if (dto == null || dto.getRoomId() == null) throw new BusinessException("请选择会议室");
        if (dto.getBookingDate() == null) throw new BusinessException("请选择预订日期");
        if (dto.getStartTime() == null || dto.getEndTime() == null) throw new BusinessException("请选择时间段");
        if (dto.getEndTime().compareTo(dto.getStartTime()) <= 0) throw new BusinessException("结束时间必须晚于开始时间");
        if (dto.getTitle() == null || dto.getTitle().isBlank()) throw new BusinessException("请输入会议主题");
    }

    private BookingVO toVO(Booking b) {
        if (b == null) return null;
        BookingVO vo = new BookingVO();
        vo.setId(b.getId());
        vo.setRoomId(b.getRoomId());
        vo.setUserId(b.getUserId());
        vo.setBookingDate(b.getBookingDate());
        vo.setStartTime(b.getStartTime());
        vo.setEndTime(b.getEndTime());
        vo.setTitle(b.getTitle());
        vo.setAttendeeCount(b.getAttendeeCount());
        vo.setDescription(b.getDescription());
        vo.setStatus(b.getStatus());
        vo.setCreatedAt(b.getCreatedAt());
        vo.setUpdatedAt(b.getUpdatedAt());
        MeetingRoom room = meetingRoomMapper.selectById(b.getRoomId());
        vo.setRoomName(room != null ? room.getName() : null);
        AppUser user = appUserMapper.selectById(b.getUserId());
        vo.setUserName(user != null ? user.getRealName() != null ? user.getRealName() : user.getUsername() : null);
        return vo;
    }

    private Page<BookingVO> toVOPage(Page<Booking> p) {
        List<BookingVO> list = p.getRecords().stream().map(this::toVO).collect(Collectors.toList());
        Page<BookingVO> voPage = new Page<>(p.getCurrent(), p.getSize(), p.getTotal());
        voPage.setRecords(list);
        return voPage;
    }
}
