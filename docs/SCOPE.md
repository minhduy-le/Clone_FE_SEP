### **6. Project Scope & Limitations (Phạm vi & Giới hạn của Dự án)**

**Project Scope (Phạm vi Dự án):**

Dự án "Tấm Tắc" là một hệ thống quản lý và đặt món ăn trực tuyến toàn diện, được thiết kế cho chuỗi nhà hàng Cơm Tấm hiện đại. Mục tiêu chính của dự án là số hóa và tối ưu hóa quy trình vận hành, từ việc khách hàng đặt món đến quản lý nội bộ, nhằm nâng cao trải nghiệm khách hàng và hiệu quả kinh doanh.

Hệ thống bao gồm ba thành phần chính:
1.  **Cổng thông tin cho Khách hàng (Customer Portal):** Giao diện web cho phép người dùng cuối xem thực đơn, đặt hàng, thanh toán và theo dõi đơn hàng của mình.
2.  **Hệ thống Quản lý Nội bộ (Internal Management System):** Một bộ công cụ dành cho các cấp quản lý và nhân viên để xử lý đơn hàng, quản lý sản phẩm, nhân sự và theo dõi hoạt động kinh doanh của chi nhánh.
3.  **Bảng điều khiển Quản trị Cấp cao (Admin Dashboard):** Giao diện quản trị trung tâm cho phép quản trị viên hệ thống giám sát toàn bộ hoạt động, quản lý người dùng, cấu hình hệ thống và truy xuất các báo cáo phân tích chi tiết.

**Limitations (Giới hạn của Dự án):**

*   **Mục đích giáo dục:** Dự án được phát triển chủ yếu cho mục đích học tập và nghiên cứu, do đó có thể chưa được tối ưu hóa hoàn toàn về hiệu suất và khả năng mở rộng cho một môi trường thương mại quy mô lớn.
*   **Tích hợp thanh toán:** Hệ thống chỉ tích hợp cổng thanh toán giả lập hoặc ở chế độ sandbox. Các giao dịch tài chính thực tế không được xử lý.
*   **Hệ thống giao vận (Logistics):** Dự án tập trung vào quy trình đặt hàng và quản lý tại nhà hàng, không bao gồm module quản lý đội ngũ giao hàng hoặc tích hợp với các đơn vị vận chuyển bên thứ ba. Việc theo dõi đơn hàng chỉ giới hạn trong các trạng thái nội bộ (ví dụ: đang chuẩn bị, sẵn sàng giao).
*   **Dữ liệu mẫu:** Hệ thống có thể hoạt động dựa trên dữ liệu mẫu (mock data) cho mục đích phát triển và thử nghiệm, cần được thay thế bằng dữ liệu thực tế khi triển khai.

---

### **6.1. Major Features (Các tính năng chính)**

Các tính năng của hệ thống được phân chia theo vai trò người dùng để đảm bảo quyền truy cập và chức năng phù hợp.

**1. For Customers (Dành cho Khách hàng):**
*   **User Authentication:** Đăng ký, đăng nhập, quản lý hồ sơ cá nhân và quên mật khẩu.
*   **Menu Browsing:** Xem thực đơn đa dạng với hình ảnh, mô tả chi tiết, giá cả và đánh giá từ người dùng khác.
*   **Ordering System:**
    *   Thêm/xóa sản phẩm vào giỏ hàng.
    *   Tùy chỉnh món ăn (nếu có).
    *   Áp dụng mã giảm giá.
*   **Checkout & Payment:** Quy trình thanh toán an toàn, hỗ trợ nhiều phương thức (giả lập).
*   **Order Tracking:** Theo dõi trạng thái đơn hàng theo thời gian thực (ví dụ: Đã xác nhận, Đang chuẩn bị, Đang giao).
*   **Order History:** Xem lại lịch sử các đơn hàng đã đặt.

**2. For Branch Managers (Dành cho Quản lý Chi nhánh):**
*   **Dashboard:** Bảng điều khiển tổng quan về doanh thu, số lượng đơn hàng, và các chỉ số hoạt động chính của chi nhánh trong ngày/tuần/tháng.
*   **Order Management:**
    *   Nhận và xác nhận đơn hàng mới.
    *   Cập nhật trạng thái đơn hàng.
    *   Xem chi tiết và lịch sử đơn hàng của chi nhánh.
*   **Product & Menu Management:** Quản lý các sản phẩm, danh mục, cập nhật giá và tình trạng còn/hết hàng.
*   **Staff Management:** Quản lý thông tin nhân viên trong chi nhánh, phân công vai trò.
*   **Reporting:** Xem các báo cáo cơ bản về doanh thu và sản phẩm bán chạy của chi nhánh.

**3. For System Administrators (Dành cho Quản trị viên Hệ thống):**
*   **Centralized Dashboard:** Bảng điều khiển cấp cao với các số liệu thống kê từ tất cả các chi nhánh.
*   **User Management:** Quản lý tất cả tài khoản người dùng trong hệ thống (khách hàng, quản lý, nhân viên), phân quyền truy cập.
*   **Branch Management:** Thêm, sửa, xóa thông tin các chi nhánh trong chuỗi.
*   **System-wide Menu Management:** Quản lý danh mục sản phẩm chung áp dụng cho toàn hệ thống.
*   **Advanced Reporting & Analytics:** Truy xuất các báo cáo tài chính, phân tích hiệu suất kinh doanh chi tiết và xuất dữ liệu.
*   **System Configuration:** Cấu hình các thiết lập chung của ứng dụng.

**4. For Other Staff Roles (Chef, Staff - Dành cho các vai trò nhân viên khác):**
*   **Order Processing View:** Giao diện chuyên biệt để xem các đơn hàng cần chuẩn bị (cho đầu bếp) hoặc đóng gói (cho nhân viên).
*   **Training Module:** Truy cập vào các khóa đào tạo, xem video và tài liệu hướng dẫn nghiệp vụ.
*   **Progress Tracking:** Theo dõi tiến độ hoàn thành các khóa đào tạo được giao.
