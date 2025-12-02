# Sơ đồ hoạt động luồng đặt hàng

Đây là sơ đồ hoạt động mô tả quy trình từ khi khách hàng đặt hàng cho đến khi đơn hàng được giao thành công. Sơ đồ được viết bằng cú pháp Mermaid.

```mermaid
graph TD
    subgraph Customer
        A[Bắt đầu] --> B{Đăng nhập / Đăng ký};
        B --> C[Xem thực đơn];
        C --> D[Thêm món vào giỏ hàng];
        D --> E[Tiến hành thanh toán];
        E --> F{Xác nhận đơn hàng};
        F -- Thanh toán thành công --> G[Theo dõi trạng thái đơn hàng];
        F -- Thanh toán thất bại --> E;
        G -- Đơn hàng hoàn tất --> H[Kết thúc];
    end

    subgraph System
        F -- Gửi thông báo --> I[Nhận đơn hàng mới];
        I --> J[Thông báo cho Quản lý];
        K[Cập nhật trạng thái "Đang chuẩn bị"] -- Gửi thông báo --> G;
        M[Cập nhật trạng thái "Sẵn sàng giao"] -- Gửi thông báo --> G;
        P[Cập nhật trạng thái "Đang giao"] -- Gửi thông báo --> G;
        R[Cập nhật trạng thái "Hoàn thành"] -- Gửi thông báo --> G;
    end

    subgraph Branch Manager
        J --> L{Xác nhận đơn hàng?};
        L -- Chấp nhận --> K[Gửi yêu cầu cho Bếp];
        L -- Từ chối --> S[Hủy đơn hàng và thông báo KH];
    end

    subgraph Chef
        K --> N[Chuẩn bị món ăn];
        N --> M[Hoàn thành chuẩn bị];
    end

    subgraph Staff
        M --> O[Đóng gói đơn hàng];
        O --> P[Giao cho bộ phận vận chuyển];
    end

    subgraph Shipper
        P --> Q[Giao hàng cho khách];
        Q --> R[Xác nhận giao hàng thành công];
    end

    S -- Gửi thông báo --> G;

```

### Diễn giải các bước:

1.  **Khách hàng (Customer):**
    *   Bắt đầu bằng việc đăng nhập hoặc đăng ký tài khoản.
    *   Duyệt xem thực đơn và chọn các món ăn mong muốn vào giỏ hàng.
    *   Tiến hành thanh toán. Nếu thanh toán thành công, họ sẽ chuyển sang màn hình theo dõi đơn hàng. Nếu thất bại, họ có thể thử lại.
    *   Quá trình kết thúc khi khách hàng nhận được hàng và đơn hàng được đánh dấu là hoàn tất.

2.  **Hệ thống (System):**
    *   Khi khách hàng xác nhận đơn hàng, hệ thống sẽ tiếp nhận và tạo một đơn hàng mới.
    *   Hệ thống tự động thông báo cho Quản lý chi nhánh tương ứng.
    *   Trong suốt quá trình, hệ thống liên tục cập nhật trạng thái đơn hàng (ví dụ: "Đang chuẩn bị", "Sẵn sàng giao", "Hoàn thành") và gửi thông báo đến khách hàng.

3.  **Quản lý Chi nhánh (Branch Manager):**
    *   Nhận thông báo về đơn hàng mới.
    *   Quyết định xác nhận hoặc từ chối đơn hàng.
    *   Nếu chấp nhận, yêu cầu sẽ được chuyển đến bộ phận bếp.
    *   Nếu từ chối (ví dụ: hết món), đơn hàng sẽ bị hủy và khách hàng được thông báo.

4.  **Đầu bếp (Chef):**
    *   Nhận yêu cầu chuẩn bị món ăn từ quản lý.
    *   Sau khi nấu xong, đầu bếp sẽ cập nhật trạng thái là đã hoàn thành việc chuẩn bị.

5.  **Nhân viên (Staff):**
    *   Nhận món ăn đã chuẩn bị từ bếp.
    *   Thực hiện đóng gói và bàn giao cho người giao hàng.

6.  **Người giao hàng (Shipper):**
    *   Nhận đơn hàng đã đóng gói và đi giao cho khách.
    *   Sau khi giao thành công, xác nhận lại trên hệ thống.
