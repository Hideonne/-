-- 会议室预订系统 - 初始数据
-- 密码均为 123456（BCrypt 加密）

-- 测试用户
INSERT INTO app_user (username, password, real_name, role) VALUES
('user', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVKIUi', '张三', 'USER'),
('admin', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVKIUi', '管理员', 'ADMIN');

-- 测试会议室
INSERT INTO meeting_room (name, location, capacity, equipment) VALUES
('第一会议室', '3楼东区', 10, '投影仪、白板'),
('第二会议室', '3楼西区', 20, '投影仪、音响、白板'),
('培训室', '5楼', 50, '投影仪、音响、麦克风'),
('VIP 接待室', '6楼', 5, '沙发、茶几');
