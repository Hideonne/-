package com.yliu.meetingroom.entity.vo;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class StatsVO {
    private List<UsageItem> usage;
    private List<TrendItem> trend;
    private List<PopularItem> popular;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class UsageItem {
        private String roomName;
        private Long count;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class TrendItem {
        private String date;
        private Long count;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class PopularItem {
        private String roomName;
        private Long count;
    }
}
