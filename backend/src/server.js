const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const TEAM_INFO = {
  groupName: 'Team Fullstack K7',
  description:
    'Xây dựng và triển khai mini web app giới thiệu nhóm thực hành bằng GitHub, Docker, Docker Compose và CI/CD.',
  members: [
    {
      name: 'Tiến',
      role: 'PM – Trưởng nhóm',
      tasks: 'Quản lý GitHub, phân công, review PR và merge code'
    },
    {
      name: 'Kiên',
      role: 'Frontend + Backend Developer',
      tasks: 'Phát triển giao diện website và Node.js/Express API'
    },
    {
      name: 'Toàn',
      role: 'Docker + Deploy',
      tasks: 'Cấu hình Dockerfile, Docker Compose và triển khai ứng dụng'
    }
  ]
};

// Cho phép Frontend gọi API khi chạy tách riêng domain/port
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

const frontendDir = path.join(__dirname, '..', '..', 'frontend');
if (fs.existsSync(frontendDir)) {
  app.use(express.static(frontendDir));
}

// Trang chủ / thông tin API
app.get('/', (req, res) => {
  const indexPath = path.join(frontendDir, 'index.html');
  if (fs.existsSync(indexPath)) {
    return res.sendFile(indexPath);
  }
  return res.json({
    groupName: TEAM_INFO.groupName,
    status: 'running',
    message: 'Team Fullstack K7 Backend API is running'
  });
});

// API thông tin nhóm và thời gian server
app.get('/api/info', (req, res) => {
  res.json({
    groupName: TEAM_INFO.groupName,
    description: TEAM_INFO.description,
    status: 'running',
    serverTime: new Date().toISOString()
  });
});

// API danh sách thành viên
app.get('/api/members', (req, res) => {
  res.json({
    groupName: TEAM_INFO.groupName,
    total: TEAM_INFO.members.length,
    members: TEAM_INFO.members
  });
});

// API health check
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok'
  });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
