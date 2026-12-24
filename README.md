# Team Fullstack K7

Trang web giới thiệu ba thành viên và vai trò của từng người. Nhấn **Kiểm tra trạng thái hệ thống** để xem trạng thái ứng dụng, giờ máy chủ và số thành viên.

## Chạy với Docker Compose

Cần có Git, Docker và Docker Compose. Đảm bảo cổng `1514` còn trống và mạng `10.88.50.0/28` không trùng với mạng đang dùng.

```bash
git clone https://github.com/tavt-dev/teamwork-thuc-hanh-1.git
cd teamwork-thuc-hanh-1
docker compose up -d --build
docker compose ps
```

Mở [trang chủ](http://127.0.0.1:1514/) trên máy chạy Docker. Nếu truy cập VPS qua PuTTY, chuyển tiếp cổng local `1514` đến `127.0.0.1:1514` trên VPS.

| Đường dẫn | Kết quả mong đợi |
| --- | --- |
| `GET /health` | HTTP 200 và `{"status":"ok"}` |
| `GET /api/info` | Tên nhóm, trạng thái ứng dụng và giờ máy chủ |
| `GET /api/members` | Số lượng, danh sách thành viên và vai trò |

```bash
curl -i http://127.0.0.1:1514/health
docker compose logs --tail=30 frontend backend
```

## Kiến trúc và triển khai

![Trình duyệt truy cập cổng 1514 của VPS. Docker chuyển đến cổng 80 của frontend. Các yêu cầu API đến backend qua cổng 3000.](./so-do-he-thong.png)

[Docker Compose](docker-compose.yml) chạy hai service. `frontend` dùng Nginx trong container để phục vụ giao diện và chuyển tiếp `/api/`, `/health` tới `backend:3000`. Ánh xạ `1514:80` nghĩa là người dùng truy cập **cổng 1514 trên VPS**, còn Nginx lắng nghe ở cổng 80 trong container.

[Workflow CI](.github/workflows/build.yml) build hai image và kiểm tra trang chủ cùng ba API trên máy của GitHub. Xem [kết quả trong Actions](https://github.com/tavt-dev/teamwork-thuc-hanh-1/actions). Nhóm triển khai thủ công trên VPS bằng cách cập nhật nhánh `main` rồi chạy `docker compose up -d --build`.

## Phân công

| Thành viên | Phụ trách |
| --- | --- |
| [Tạ Văn Tiến](https://github.com/tavt-dev) | Quản lý nhóm, review PR, GitHub Actions và nghiệm thu |
| [Phạm Quốc Kiên](https://github.com/DevTayNho) | Giao diện HTML, CSS, JavaScript và API Express |
| [Anh Toàn](https://github.com/AnhToan2003) | Dockerfile, Docker Compose, Nginx và triển khai VPS |

[Báo cáo nhóm và kết quả kiểm tra](teamwork-devops-summary.txt)
