# 数据库说明

本项目使用SQLite作为本地数据库。

## 表结构

主要包含以下表：
- `conversations`: 存储会话信息
- `messages`: 存储消息内容
- `memos`: 存储备忘录
- `roles`: 存储角色定义
- `search_logs`: 存储搜索日志

## 开发指南

- 数据库文件位置：`apps/server/jgpdf.db`
- 初始化脚本：`db/migrations/init.sql`
- 使用SQLAlchemy ORM进行数据访问
