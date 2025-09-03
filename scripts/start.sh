#!/bin/bash

# 生产环境启动脚本

# 启动后端服务
echo "启动后端服务..."
cd apps/server
uvicorn main:app --host 0.0.0.0 --port 8000 &

# 启动前端服务 (可以使用nginx或其他服务器)
echo "启动前端服务..."
cd ../web
npm run preview &

echo "生产环境已启动：前端 http://localhost:4173，后端 http://localhost:8000"
