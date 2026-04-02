package com.yliu.meetingroom.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.yliu.meetingroom.entity.domain.AppUser;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface AppUserMapper extends BaseMapper<AppUser> {
}
