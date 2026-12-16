## 4. Lưu trữ và truy xuất

### 4.1 · Vì sao ghi nối tiếp lại làm việc đọc khó hơn?

Chapter_4.pdf · tr. 1–11

Thử làm một cơ sở dữ liệu bằng cách nối mỗi cặp khóa và giá trị vào cuối tệp. Khi giá thay đổi, bạn chỉ cần ghi thêm một dòng. Nhưng muốn đọc giá hiện tại, bạn phải tìm lần xuất hiện cuối cùng của khóa. Một bảng băm trong RAM trỏ tới vị trí mới nhất giúp tra nhanh, với điều kiện đủ bộ nhớ cho các khóa. Nó cũng không cho biết khóa nào nằm ngay sau khóa đang xét.

Giờ hãy sắp xếp trước khi ghi tệp. Cây LSM gom thay đổi trong cấu trúc có thứ tự gọi là memtable và thường ghi thêm nhật ký phục hồi. Khi bộ đệm đầy, hệ thống chuyển nó thành một SSTable bất biến. Vì các khóa đã xếp thứ tự, chỉ mục thưa chỉ cần đánh dấu đầu mỗi khối. Muốn tìm khóa ở giữa hai mốc, ta nhảy tới khối tương ứng rồi tìm bên trong.

Một khóa có thể nằm trong nhiều tệp. Ta kiểm tra dữ liệu mới trước và phải tôn trọng cả dấu xóa. Bloom filter giúp loại nhanh tệp chắc chắn không có khóa. Nếu bộ lọc báo có thể có, vẫn cần tra cứu thật. Khi gộp tệp, hệ thống đọc các luồng đã sắp xếp song song và chỉ bỏ phiên bản khi không còn lượt đọc nào cần đến nó.

Gộp theo kích thước thường gom các tệp cỡ tương đương. Gộp theo tầng sắp các dải khóa để hạn chế chồng lấn trong từng tầng đã sắp. Giảm số tệp phải đọc có thể làm tăng số byte phải ghi lại. Khi đánh giá hệ thống, hãy chạy đủ lâu để công việc gộp nền xuất hiện trong số đo.

#### Tìm một khóa chưa từng được ghi

RAM → SSTable → Merge

Memtable không có khóa k. Trong sáu SSTable, năm bộ lọc trả âm tính và một bộ lọc trả dương tính. Cần kiểm tra dữ liệu của bao nhiêu tệp nếu không có chỉ mục phụ nào khác?

**Phân tích.** Chỉ một tệp còn là ứng viên. Nếu đọc khối mà vẫn không có k, đó là dương tính giả. Giá trị của bộ lọc nằm ở năm lần tra cứu đã tránh được.

> “A computer does not primarily compute in the sense of doing arithmetic.”

> Công việc chính của máy tính không phải là tính toán theo nghĩa làm số học.

> Richard Feynman · Idiosyncratic Thinking, 1985 · Mở đầu chương, tr. 1

### 4.2 · Một cây chỉ cao vài tầng tìm được khóa 251 bằng cách nào?

Chapter_4.pdf · tr. 11–20

Mỗi trang bên trong cây B chứa nhiều khóa phân cách và con trỏ. Với khóa 251 trong hình 4-5, từ gốc ta chọn nhánh 200–300, rồi nhánh 250–270. Mỗi lần đọc một trang loại được rất nhiều nhánh. Cây thấp vì một trang có thể chứa hàng trăm con trỏ, khác với cây nhị phân chỉ có hai nhánh.

Khi chèn vào trang đã đầy, cây có thể tách trang và thêm mốc vào trang cha. Nếu máy sập giữa chừng, phần dữ liệu và đường dẫn tới nó có thể không khớp. Một cách bảo vệ là ghi nhật ký trước khi ghi đè trang, rồi phát lại khi phục hồi. Khóa ngắn hạn trên cấu trúc trang còn giúp tránh việc một luồng đọc thấy trang đang tách dở.

Cây B thường sửa trang tại chỗ, còn LSM tạo tệp mới rồi gộp. Cả hai đều có thể ghi nhiều byte hơn ứng dụng yêu cầu. Đừng chỉ so tốc độ ghi trung bình. Hãy đo độ trễ đọc ở phân vị cao khi ghi liên tục, lượng ghi xuống SSD và dung lượng trống cần trong lúc gộp.

Chỉ mục ghép (cửa hàng, ngày) gom các ngày của cùng cửa hàng lại gần nhau. Thêm số tiền vào lá có thể tránh đọc dòng gốc để lấy giá trị này, nhưng mỗi lần sửa tiền phải cập nhật thêm bản sao. Giữ dữ liệu trong RAM giảm truy cập đĩa, còn chi phí duy trì chỉ mục và phục hồi sau sự cố vẫn tồn tại.

#### Trang đã đầy thì cập nhật luôn phải tách trang?

Root → 200–300 → 250–270

Cùng một trang lá đầy, thao tác thứ nhất sửa giá trị có cùng độ dài, thao tác thứ hai chèn khóa mới. Giả sử cây ghi đè tại chỗ và không lưu thêm phiên bản. Thao tác nào cần thêm không gian?

**Phân tích.** Chèn khóa mới cần chỗ cho mục mới và có thể gây tách trang. Sửa cùng độ dài có thể dùng lại chỗ cũ. Vì vậy tỷ lệ chèn và cập nhật là thông tin cần có khi so hai bộ máy lưu trữ.

### 4.3 · Vì sao đọc một tỷ dòng đôi khi chỉ cần vài cột?

Chapter_4.pdf · tr. 20–32

Quay lại bảng bán hàng ở chương 3. Thu ngân cần cả dòng của một hóa đơn. Người lập báo cáo chỉ cần ngày, sản phẩm và số tiền nhưng trên rất nhiều dòng. Lưu theo cột cho phép bỏ qua các trường khác. Trong từng nhóm dòng, các cột dùng chung thứ tự để ghép đúng giá trị cùng vị trí.

Trong kho đám mây, danh mục giúp tìm bảng và siêu dữ liệu của nó. Định dạng bảng như Iceberg mô tả tập tệp thuộc một phiên bản. Định dạng tệp như Parquet quy định cách đọc cột bên trong. Bộ máy truy vấn lập kế hoạch và thực thi. Nhờ tách các lớp này, nhiều công cụ có thể đọc cùng dữ liệu nếu cùng hỗ trợ quy ước của bảng.

Nếu một cột lặp lại ít giá trị khác nhau, mỗi giá trị có thể có một dãy bit đánh dấu dòng khớp. Dùng AND để tìm giao và OR để tìm hợp. Sắp xếp thích hợp tạo các đoạn bit giống nhau dễ nén. Khi thực thi, xử lý theo lô giảm chi phí gọi toán tử từng dòng, còn biên dịch truy vấn tạo mã chuyên cho biểu thức đang tính.

Nếu ngày nào cũng tính cùng một tổng, có thể lưu kết quả theo cửa hàng và ngày trong khối dữ liệu. Đánh đổi là chi phí làm mới và mất khả năng trả lời câu hỏi cần chi tiết chưa lưu. Khi dữ liệu đến liên tục, một vùng ghi mới nhỏ có thể được gộp định kỳ vào phần cột đã tối ưu để đọc.

#### Lọc sản phẩm và cửa hàng bằng năm bit

10110 → AND 01110 → 00110

Đọc từ trái sang phải, mỗi vị trí là một dòng. Dãy đầu đánh dấu sản phẩm cần tìm, dãy sau đánh dấu cửa hàng. Dòng nào thỏa cả hai?

**Phân tích.** Chỉ dòng 3 và 4 có bit 1 ở cả hai dãy. Đọc số tiền tại hai vị trí đó rồi cộng. Nếu dùng OR, bạn sẽ lấy cả những dòng chỉ thỏa một điều kiện.

### 4.4 · Tìm đúng từ và tìm gần nghĩa khác nhau ở đâu?

Chapter_4.pdf · tr. 32–38

Tìm khách sạn trong một vùng trên bản đồ cần xét đồng thời kinh độ và vĩ độ. Sắp theo kinh độ trước rồi vĩ độ không biến mọi hình chữ nhật thành một khoảng liên tục. Chỉ mục không gian như R-tree dùng các hình bao để bỏ qua những vùng không giao với vùng cần tìm.

Với văn bản, chỉ mục đảo đi từ từ khóa đến các tài liệu chứa nó. Lưu thêm vị trí giúp kiểm tra cụm từ. Nhưng người tìm “chỗ nghỉ” vẫn có thể quan tâm đến mô tả chỉ ghi “khách sạn”. Mô hình embedding biến truy vấn và tài liệu thành các điểm để so độ gần theo một thước đo đã chọn.

Quét phẳng so truy vấn với mọi vector để lấy mốc chính xác. IVF chia không gian thành cụm rồi chỉ thăm một số cụm. HNSW đi qua đồ thị nhiều tầng, dùng các bước xa ở tầng trên và tìm kỹ hơn ở tầng dưới. Cả hai cách rút ngắn tìm kiếm đều có thể bỏ sót láng giềng thật.

Vector ở đây biểu diễn ý nghĩa của một đối tượng. Vector trong thực thi truy vấn ở bài trước là một lô giá trị được xử lý cùng nhau. Khi thử chỉ mục gần đúng, hãy đo cả độ trễ, bộ nhớ, tỷ lệ tìm lại láng giềng chính xác và đánh giá của người dùng. Mỗi số đo trả lời một câu hỏi riêng.

#### Kết quả gần nhất ở bên kia ranh giới cụm

Query → IVF + HNSW

IVF chỉ tìm trong cụm có tâm gần truy vấn nhất. Một điểm ở cụm bên cạnh có thể gần truy vấn hơn mọi điểm trong cụm đã chọn không?

**Phân tích.** Có. Khoảng cách đến tâm không quyết định thứ tự từng điểm. Thử mở rộng số cụm, đo lại recall@k và thời gian phản hồi trên cùng tập truy vấn trước khi tăng tài nguyên.
