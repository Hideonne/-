package com.yliu.meetingroom.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.yliu.meetingroom.entity.domain.Booking;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Mapper
public interface BookingMapper extends BaseMapper<Booking> {

    List<Booking> selectOverlapping(@Param("roomId") Long roomId,
                                    @Param("bookingDate") LocalDate bookingDate,
                                    @Param("startTime") LocalTime startTime,
                                    @Param("endTime") LocalTime endTime,
                                    @Param("excludeId") Long excludeId);
}
