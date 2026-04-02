package com.yliu.meetingroom.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.yliu.meetingroom.common.BusinessException;
import com.yliu.meetingroom.entity.domain.MeetingRoom;
import com.yliu.meetingroom.entity.dto.MeetingRoomDTO;
import com.yliu.meetingroom.entity.vo.MeetingRoomVO;
import com.yliu.meetingroom.mapper.MeetingRoomMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MeetingRoomService {

    private final MeetingRoomMapper meetingRoomMapper;

    public List<MeetingRoomVO> listAll() {
        List<MeetingRoom> list = meetingRoomMapper.selectList(
                new LambdaQueryWrapper<MeetingRoom>().orderByDesc(MeetingRoom::getCreatedAt)
        );
        return list.stream().map(MeetingRoomVO::from).collect(Collectors.toList());
    }

    public MeetingRoomVO getById(Long id) {
        MeetingRoom room = meetingRoomMapper.selectById(id);
        return MeetingRoomVO.from(room);
    }

    public MeetingRoomVO create(MeetingRoomDTO dto) {
        validateDto(dto);
        MeetingRoom room = toEntity(dto);
        room.setStatus(room.getStatus() != null ? room.getStatus() : "ACTIVE");
        meetingRoomMapper.insert(room);
        return MeetingRoomVO.from(room);
    }

    public MeetingRoomVO update(Long id, MeetingRoomDTO dto) {
        validateDto(dto);
        MeetingRoom existing = meetingRoomMapper.selectById(id);
        if (existing == null) {
            throw new BusinessException("会议室不存在");
        }
        MeetingRoom room = toEntity(dto);
        room.setId(id);
        meetingRoomMapper.updateById(room);
        return MeetingRoomVO.from(meetingRoomMapper.selectById(id));
    }

    public void delete(Long id) {
        MeetingRoom existing = meetingRoomMapper.selectById(id);
        if (existing == null) {
            throw new BusinessException("会议室不存在");
        }
        meetingRoomMapper.deleteById(id);
    }

    private void validateDto(MeetingRoomDTO dto) {
        if (dto == null || dto.getName() == null || dto.getName().isBlank()) {
            throw new BusinessException("会议室名称不能为空");
        }
        if (dto.getCapacity() == null || dto.getCapacity() < 1) {
            throw new BusinessException("容纳人数必须大于0");
        }
    }

    private MeetingRoom toEntity(MeetingRoomDTO dto) {
        MeetingRoom room = new MeetingRoom();
        room.setName(dto.getName().trim());
        room.setLocation(dto.getLocation() != null ? dto.getLocation().trim() : null);
        room.setCapacity(dto.getCapacity());
        room.setEquipment(dto.getEquipment() != null ? dto.getEquipment().trim() : null);
        room.setStatus(dto.getStatus() != null ? dto.getStatus() : "ACTIVE");
        room.setDescription(dto.getDescription() != null ? dto.getDescription().trim() : null);
        return room;
    }
}
