#!/bin/bash

# 开发环境启动脚本

# 启动后端服务 (端口8000)
echo "启动后端服务..."
cd apps/server
uvicorn main:app --reload --host 0.0.0.0 --port 8000 &

# 启动前端服务 (端口5173)
echo "启动前端服务..."
cd ../web
npm run dev &

echo "开发环境已启动：前端 http://localhost:5173，后端 http://localhost:8000"
