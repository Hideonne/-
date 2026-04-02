-- 会议室预订系统 - 表结构初始化
-- 执行顺序：docker-entrypoint-initdb.d 按文件名排序自动执行

-- 表 1：用户表
CREATE TABLE app_user (
    id          BIGSERIAL PRIMARY KEY,
    username    VARCHAR(50) UNIQUE NOT NULL,
    password    VARCHAR(200) NOT NULL,
    real_name   VARCHAR(100),
    role        VARCHAR(20) DEFAULT 'USER',
    status      VARCHAR(20) DEFAULT 'ACTIVE',
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 表 2：会议室表
CREATE TABLE meeting_room (
    id          BIGSERIAL PRIMARY KEY,
    name        VARCHAR(100) NOT NULL,
    location    VARCHAR(200),
    capacity    INTEGER NOT NULL,
    equipment   TEXT,
    status      VARCHAR(20) DEFAULT 'ACTIVE',
    description TEXT,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 表 3：预订表
CREATE TABLE booking (
    id              BIGSERIAL PRIMARY KEY,
    room_id         BIGINT NOT NULL,
    user_id         BIGINT NOT NULL,
    booking_date    DATE NOT NULL,
    start_time      TIME NOT NULL,
    end_time        TIME NOT NULL,
    title           VARCHAR(200) NOT NULL,
    attendee_count  INTEGER,
    description     TEXT,
    status          VARCHAR(20) DEFAULT 'ACTIVE',
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_booking_room FOREIGN KEY (room_id) REFERENCES meeting_room(id),
    CONSTRAINT fk_booking_user FOREIGN KEY (user_id) REFERENCES app_user(id),
    CONSTRAINT chk_booking_time CHECK (end_time > start_time)
);

-- 索引
CREATE INDEX idx_booking_room_date ON booking(room_id, booking_date);
CREATE INDEX idx_booking_user ON booking(user_id);
CREATE INDEX idx_booking_date ON booking(booking_date);
