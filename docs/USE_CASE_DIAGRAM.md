# Sơ đồ Ca sử dụng (Use Case Diagram)

Đây là Sơ đồ Ca sử dụng UML mô tả các chức năng chính của hệ thống và sự tương tác của các tác nhân (actors) với các chức năng đó. Sơ đồ được viết bằng cú pháp Mermaid.

```mermaid
graph TD
    subgraph "Hệ thống Tấm Tắc"
        direction LR

        uc1("Quản lý Tài khoản")
        uc2("Xem thực đơn")
        uc3("Đặt hàng")
        uc4("Thanh toán")
        uc5("Theo dõi đơn hàng")

        uc6("Quản lý Đơn hàng")
        uc7("Quản lý Thực đơn & Sản phẩm")
        uc8("Xem Báo cáo")

        uc9("Quản lý Nhân viên")
        uc10("Quản lý Chi nhánh")
        uc11("Quản lý Người dùng")

        uc12("Xử lý Đơn hàng (Bếp)")
        uc13("Tham gia Đào tạo")
    end

    actor "Khách hàng" as customer
    actor "Quản lý Chi nhánh" as manager
    actor "Admin" as admin
    actor "Nhân viên" as staff

    customer --|> uc1
    customer --|> uc2
    customer --|> uc3
    customer --|> uc4
    customer --|> uc5

    manager --|> uc6
    manager --|> uc7
    manager --|> uc8
    manager --|> uc9

    admin --|> uc7
    admin --|> uc8
    admin --|> uc10
    admin --|> uc11

    staff --|> uc5
    staff --|> uc12
    staff --|> uc13

```

### Diễn giải Sơ đồ:

Sơ đồ này cho thấy bốn tác nhân chính tương tác với hệ thống:

1.  **Khách hàng (Customer):**
    *   Có thể `Quản lý Tài khoản` của riêng mình (đăng ký, đăng nhập, cập nhật thông tin).
    *   Có thể `Xem thực đơn`, `Đặt hàng`, thực hiện `Thanh toán`, và `Theo dõi đơn hàng` của họ.

2.  **Quản lý Chi nhánh (Branch Manager):**
    *   Chịu trách nhiệm `Quản lý Đơn hàng` tại chi nhánh của mình.
    *   Có quyền `Quản lý Thực đơn & Sản phẩm` trong phạm vi chi nhánh.
    *   Có thể `Xem Báo cáo` doanh thu và hoạt động của chi nhánh.
    *   Thực hiện `Quản lý Nhân viên` thuộc chi nhánh.

3.  **Admin (Quản trị viên hệ thống):**
    *   Có quyền cao nhất, bao gồm `Quản lý Người dùng` trên toàn hệ thống.
    *   Có thể `Quản lý Chi nhánh` (thêm, xóa, sửa).
    *   Có quyền `Quản lý Thực đơn & Sản phẩm` ở cấp độ toàn hệ thống.
    *   Có thể truy cập tất cả các loại `Báo cáo` tổng hợp.

4.  **Nhân viên (Staff - bao gồm cả Đầu bếp):**
    *   Thực hiện `Xử lý Đơn hàng` (ví dụ, chuẩn bị món ăn trong bếp).
    *   Có thể `Theo dõi đơn hàng` để biết công việc cần làm.
    *   Tham gia các chương trình `Đào tạo` trực tuyến do hệ thống cung cấp.
