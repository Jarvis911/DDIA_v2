# DDIA 2e · Ba chương nền tảng

Khi xây bảng tin, bạn sẽ lưu dữ liệu ở đâu, làm sao biết bảng tin đủ nhanh và biểu diễn quan hệ theo dõi như thế nào? Ba chương đầu lần lượt cho ta cách chọn kiến trúc, đo kết quả và mô hình hóa dữ liệu. Số trang bên dưới tính theo từng tệp PDF của chương. Các tình huống và hình minh họa được biên soạn để thực hành.

## 1. Đánh đổi trong kiến trúc hệ thống dữ liệu

### 1.1 · Khi nào dữ liệu trở thành bài toán khó?

Chapter_1.pdf · tr. 1–3

Hãy hình dung một cửa hàng vừa mở. Một cơ sở dữ liệu đủ để lưu đơn và tìm đơn theo mã. Rồi khách muốn tìm sản phẩm bằng vài từ gõ sai, còn kế toán muốn xem doanh thu nhiều năm. Vẫn là cửa hàng ấy, nhưng mỗi câu hỏi đòi hỏi một cách tổ chức và truy cập dữ liệu khác nhau.

Bạn có thể thêm chỉ mục tìm kiếm và kho phân tích. Đổi lại, một lần sửa giá giờ phải đi tới nhiều nơi. Nếu một nơi ngừng hoạt động, nơi nào còn trả lời được và câu trả lời có thể cũ bao lâu? Đó là lúc quản lý dữ liệu trở thành thử thách chính của ứng dụng, dù từng phép tính riêng lẻ rất đơn giản.

#### Một lần ghi, hai nhu cầu đọc

Cửa hàng cần tìm theo từ khóa và tính doanh thu ngày. Khi khách hủy đơn, hệ thống nào quyết định việc hủy đã thành công?

**Phân tích.** Dịch vụ đơn hàng xác nhận hủy sau khi ghi thành công. Tìm kiếm và báo cáo có thể cập nhật sau. Đặt giới hạn độ trễ và cách phát lại thay đổi bị bỏ sót cho từng bên đọc.

> “There are no solutions; there are only trade-offs.”

> Không có giải pháp nào trọn vẹn, chỉ có những đánh đổi.

> Thomas Sowell · Fred Barnes, 2005 · Mở đầu chương, tr. 1

### 1.2 · Vì sao cùng dữ liệu lại cần hai cách đọc?

Chapter_1.pdf · tr. 3–10

Lúc thanh toán, bạn tìm một mặt hàng, kiểm tra tồn kho và cập nhật vài dòng. Đây là tải OLTP. Khi hỏi mặt hàng nào bán chạy nhất từng quý, bạn đọc rất nhiều dòng nhưng chỉ cần vài cột. Đây là tải OLAP. Một báo cáo hoàn toàn đúng vẫn có thể làm khách xếp hàng vì hai việc cùng tranh tài nguyên.

ETL lấy dữ liệu từ các hệ thống vận hành, biến đổi rồi nạp vào kho phân tích. Đổi lại, báo cáo chỉ mới đến lần nạp gần nhất. Hồ dữ liệu giữ được nhiều dạng dữ liệu thô để xử lý sau. Lakehouse bổ sung cách quản lý bảng trên nền lưu trữ ấy. Với phát hiện gian lận cần cả lịch sử lẫn quyết định tức thì, hãy xét cả phương án xử lý hỗn hợp.

#### Báo cáo làm chậm thanh toán

Người mua cần xem một đơn. Kế toán cần doanh số cả năm của mọi cửa hàng. Vì sao thêm chỉ mục tìm đơn vẫn có thể khiến thanh toán chậm lúc chạy báo cáo?

**Phân tích.** Quét cả năm vẫn tranh CPU và đĩa. Chuyển thay đổi sang kho phân tích và hiển thị thời điểm nhập gần nhất. Hỏi kế toán chấp nhận số liệu trễ bao lâu trước khi đặt lịch làm mới.

### 1.3 · Hai bản ghi bất đồng thì tin bản nào?

Chapter_1.pdf · tr. 10–12

Giả sử bạn xóa toàn bộ chỉ mục tìm kiếm. Nếu còn danh mục sản phẩm và quy tắc lập chỉ mục, bạn có thể tạo lại nó. Thử làm ngược lại. Chỉ mục có thể chỉ giữ vài từ đã chuẩn hóa, nên không đủ để khôi phục mô tả gốc. Phép thử này cho biết dữ liệu phụ thuộc vào nhau theo chiều nào.

Hãy xác định nguồn chuẩn cho từng sự kiện nghiệp vụ. Hệ thống đơn hàng có thể quyết định số lượng đã đặt, còn hệ thống thanh toán quyết định số tiền đã thu. Mỗi bản dẫn xuất cần một đường nhận thay đổi và một cách sửa sai nếu bỏ lỡ cập nhật. Dựng lại được cũng chưa chắc dựng lại kịp lúc cần.

#### Giá nào có hiệu lực?

Thanh toán đọc phiên bản 9 từ bảng giá chuẩn. Trang sản phẩm vẫn hiện bản 8. Ghi cache ngược vào cơ sở dữ liệu có giải quyết được không?

**Phân tích.** Làm vậy sẽ ghi đè giá mới. Nạp lại bản cũ từ nguồn chuẩn và xác nhận giá trước khi thu tiền. Thử dựng lại toàn bộ cache từ đầu.

### 1.4 · Thuê dịch vụ thì ai vận hành phần còn lại?

Chapter_1.pdf · tr. 12–19

Thuê máy ảo và thuê cơ sở dữ liệu được quản lý là hai mức giao việc khác nhau. Ở mức thứ hai, nhà cung cấp có thể lo vá lỗi và sao lưu. Đội ứng dụng vẫn phải chọn cấu hình, theo dõi hóa đơn và thử khôi phục để biết có lấy lại dữ liệu đúng hạn không.

Tách lưu trữ khỏi tính toán cho phép tăng số máy chạy báo cáo mà không chuyển cả kho. Nhưng máy mới phải đọc dữ liệu qua mạng. Với tải ngắn và thất thường, co giãn có thể tiết kiệm đáng kể. Với tải ổn định, hãy so cả chi phí truyền dữ liệu, thời gian nhàn rỗi và nhân lực vận hành trước khi kết luận.

#### Snowflake và kho lưu trữ dùng chung

Sách mô tả Snowflake dùng S3. Nếu phòng tài chính thêm cụm tính toán tạm thời, có phải sao chép toàn bộ kho trước không?

**Phân tích.** Hai cụm có thể đọc chung dữ liệu lưu bền. Cụm mới vẫn có thể thiếu cache và tốn chi phí đọc từ xa. So tổng chi phí mỗi báo cáo, gồm cả thời gian nhàn rỗi và truyền dữ liệu.

### 1.5 · Thêm máy giải quyết giới hạn nào?

Chapter_1.pdf · tr. 19–24

Nếu dữ liệu còn vừa một máy, vì sao vẫn cần nhiều máy? Có thể khách hàng ở xa, dịch vụ phải tiếp tục khi một máy hỏng hoặc dữ liệu phải nằm trong một vùng nhất định. Mỗi lý do dẫn tới một thiết kế khác. Thêm bản sao gần người đọc và chia dữ liệu để tăng sức ghi giải quyết hai vấn đề riêng.

Mỗi lần chuyển lời gọi nội bộ thành yêu cầu qua mạng, bạn thêm khả năng một bên đã làm xong nhưng bên kia không nhận được kết quả. Một tác vụ tính toán dài có thể chạy lại từ điểm lưu gần nhất. Một khách hàng đang chờ xác nhận thanh toán lại cần biết có nên thử lần nữa hay không. Cùng một lỗi, hậu quả tùy loại công việc.

#### Thêm vùng cho ai?

Một máy chứa đủ dữ liệu nhưng khách ở xa phải chờ mỗi lượt trao đổi. Nâng cấu hình máy có giải quyết độ trễ đó không?

**Phân tích.** Tách thời gian mạng khỏi thời gian xử lý. Bản sao gần khách giúp đọc nhanh hơn nhưng cần xác định độ trễ đồng bộ chấp nhận được và cách xử lý khi mạng bị chia cắt.

### 1.6 · Giữ một bản ghi có thể tốn gì ngoài tiền lưu trữ?

Chapter_1.pdf · tr. 24–26

Một địa chỉ IP riêng lẻ có vẻ ít tiết lộ. Một chuỗi địa chỉ kèm thời gian có thể cho thấy người dùng đã di chuyển qua những đâu. Khả năng nối nhiều quan sát làm dữ liệu hữu ích cho phân tích, đồng thời khiến việc lộ dữ liệu nguy hiểm hơn.

Trước khi lưu, hãy hỏi quyết định nào thực sự cần đến dữ liệu đó. Nếu chỉ cần thống kê theo vùng, có cần giữ lịch sử chính xác của từng người? Khi phải sửa hoặc xóa, hãy lần theo cả bản sao và dữ liệu dẫn xuất. Nghĩa vụ cụ thể tùy mục đích và luật áp dụng.

#### Khoản vay bị từ chối mà không rõ lý do

Bên cho vay sửa hồ sơ sau khiếu nại nhưng quy trình chấm điểm vẫn dùng dữ liệu hôm qua. Việc sửa đã giúp người bị ảnh hưởng chưa?

**Phân tích.** Theo dấu thay đổi qua đặc trưng, điểm và quyết định cuối. Giao quyền xét lại cho người chịu trách nhiệm. Sửa một dòng dữ liệu chưa làm thay đổi hậu quả của quyết định cũ.

## 2. Xác định yêu cầu phi chức năng

### 2.1 · Vì sao bảng tin nhanh lại làm việc đăng bài nặng hơn?

Chapter_2.pdf · tr. 1–5

Để dựng bảng tin, hệ thống tìm những người bạn theo dõi, lấy bài mới của từng người rồi trộn theo thời gian. Nếu cứ năm giây lại hỏi, phần lớn việc trộn có thể lặp lại ngay cả khi không có bài mới. Sách dùng ví dụ này để biến yêu cầu “bài phải hiện nhanh” thành một bài toán đo được.

Có thể làm trước lúc đăng bằng cách chèn mã bài vào bảng tin của từng người theo dõi. Đọc sẽ nhẹ đi nhưng một tác giả nổi tiếng có thể tạo hàng triệu việc trong chốc lát. Đưa việc vào hàng đợi giúp hấp thụ đỉnh tải, đồng thời làm bài xuất hiện trễ hơn. Vì thế cần đo riêng thời gian mở bảng tin và thời gian bài mới đến được người đọc.

#### X và chi phí cập nhật bảng tin

Sách giả định 2 triệu truy vấn bảng tin mỗi giây, mỗi truy vấn tra 200 tài khoản. Phương án khác có 5.800 bài mỗi giây, mỗi bài đến 200 người. Tải chuyển đi đâu?

**Phân tích.** Đọc định kỳ cần 400 triệu lượt tra tác giả/giây. Tính trước cần khoảng 1,16 triệu lượt chèn/giây. Chi phí mỗi loại thao tác khác nhau. Với người có hàng triệu người theo dõi, ghép bài khi đọc để tránh ghi dồn dập.

> “When was the last time a technology with a scale like that was so error-free?”

> Lần gần nhất một công nghệ ở quy mô ấy ít gặp lỗi đến thế là khi nào?

> Alan Kay · Internet · Dr. Dobb’s Journal, 2012 · Mở đầu chương, tr. 1

### 2.2 · Máy chủ xử lý nhanh, tại sao người dùng vẫn chờ?

Chapter_2.pdf · tr. 5–11

Một yêu cầu mất 20 ms để xử lý nhưng đã chờ 180 ms mới đến lượt. Chưa tính mạng, người dùng đã đợi 200 ms. Khi tải gần công suất, hàng đợi dài ra. Nếu khách hết hạn chờ rồi đồng loạt gửi lại, chính những lần thử lại có thể giữ hệ thống trong tình trạng quá tải.

p99 là ngưỡng mà khoảng 99% lượt đo không vượt quá. Giả sử một trang phải đợi 20 lời gọi độc lập, mỗi lời gọi có 1% khả năng vượt ngưỡng. Xác suất ít nhất một lời gọi chậm là 1 − 0,99²⁰ ≈ 18,2%. Vì vậy hãy đặt mục tiêu SLO cho trải nghiệm đầu cuối, nêu rõ khoảng đo và cách tính các lượt hết hạn. SLA còn nêu cam kết và hệ quả khi vi phạm.

#### Vì sao Amazon theo dõi phần đuôi

Trong ví dụ, Amazon theo dõi p99,9 cho dịch vụ nội bộ. Vì sao quan tâm một yêu cầu chậm nhất trong mỗi nghìn lượt khi trung vị vẫn tốt?

**Phân tích.** Khách có lịch sử mua dài có thể vừa tốn tài nguyên vừa đáng giữ chân. Phân nhóm yêu cầu chậm theo quy mô tài khoản. Sách cũng ghi nhận tối ưu đến p99,99 không còn đáng chi phí với tải này.

### 2.3 · Một máy hỏng có phải là dịch vụ hỏng?

Chapter_2.pdf · tr. 11–17

Một ổ đĩa hỏng là lỗi thành phần (fault). Nếu hệ thống vẫn trả dữ liệu đúng và đúng hạn thì người dùng chưa gặp sự cố dịch vụ (failure). Muốn đánh giá độ tin cậy, trước hết phải nói rõ dịch vụ đã hứa điều gì và cần chịu được những loại lỗi nào.

Hai máy dùng chung nguồn điện có thể cùng tắt. Hai vùng chạy cùng phiên bản lỗi có thể cùng hỏng vì một đầu vào. Đếm bản sao chưa cho biết chúng độc lập đến đâu. Khi điều tra sự cố, hãy tìm cả điều kiện khiến một sai sót lan rộng và lý do công cụ giám sát hay quy trình khôi phục chưa chặn được nó.

#### Hai bản sao, cùng một lỗi

Hai bản sao chạy cùng phiên bản. Một yêu cầu sai định dạng làm cả hai sập. Vì sao dự phòng không giữ được dịch vụ?

**Phân tích.** Hai bản cùng mang một lỗi phần mềm. Kiểm thử đúng loại sự cố mà dự phòng cần chịu được. Triển khai từng phần, cô lập đầu vào lỗi và thử hoàn tác trước khi nâng cấp toàn bộ.

### 2.4 · Tăng gấp đôi cái gì?

Chapter_2.pdf · tr. 17–20

Một triệu tài khoản ít hoạt động có thể tạo ít tải hơn một nhóm nhỏ đăng liên tục. Chọn tham số tải theo công việc đang tốn tài nguyên. Với bảng tin, ngoài số bài mỗi giây còn phải biết phân bố số người theo dõi của những người thực sự đăng bài.

Thử hai thí nghiệm. Giữ nguyên tài nguyên, tăng tải rồi đo độ trễ. Sau đó giữ mục tiêu độ trễ, tăng tải và đo chi phí cần thêm. Nếu mọi máy cùng chờ một khóa hoặc cùng ghi vào một nơi, nhân đôi số máy ứng dụng có thể chỉ làm hàng đợi dài hơn.

#### Cùng số yêu cầu, khác tải

Giả sử số bài mỗi giây giữ nguyên nhưng số người theo dõi mỗi bài tăng gấp đôi rồi gấp bốn. Bảng tin tính trước sẽ ra sao nếu công suất không đổi?

**Phân tích.** Các cột biểu diễn lượng việc phân phối tương đối. Hàng đợi tăng khi lượng việc đến vượt khả năng xử lý. Đo độ trễ khi giữ nguyên tài nguyên, rồi đo lượng tài nguyên cần thêm để đạt lại mục tiêu.

### 2.5 · Đội tiếp theo có dám đổi hệ thống không?

Chapter_2.pdf · tr. 20–25

Một hệ thống chạy tốt hôm nay vẫn có thể rất khó bảo trì. Người trực cần nhìn thấy điều gì đang xảy ra và có công cụ xử lý. Người sửa mã cần hiểu phần việc của mình mà không phải nhớ mọi chi tiết của toàn hệ thống. Người phát triển tính năng cần thay đổi từng phần mà ít ảnh hưởng đến phần còn lại.

Ba nhu cầu ấy tương ứng với khả năng vận hành, tính đơn giản và khả năng tiến hóa. Hãy thử bằng một lần chuyển cơ sở dữ liệu. Nếu phát hiện lỗi sau khi đã ghi vào nơi mới, bạn quay lại bằng cách nào mà không mất những lần ghi đó? Câu trả lời cho biết việc chuyển đổi thực sự có thể đảo ngược đến đâu.

#### Bản phát hành phải quay lui

Sự cố buộc quay lui khi mới nâng cấp nửa số máy. Máy mới đã ghi thêm trường dữ liệu. Phiên bản cũ cần làm được gì?

**Phân tích.** Thử cho bản cũ đọc bản ghi mới và kiểm tra khi sửa có giữ trường lạ không. Tự động hóa quay lui và ghi rõ ai được phép chạy. Một thay đổi dễ vận hành hơn khi đã diễn tập đường lui.

## 3. Mô hình dữ liệu và ngôn ngữ truy vấn

### 3.1 · Một hồ sơ là một dòng hay một cây dữ liệu?

Chapter_3.pdf · tr. 1–8, 16–21

Trong chương trình, hồ sơ có thể là một đối tượng chứa danh sách công việc và trường học. Khi lưu vào nhiều bảng, bạn cần ghép các dòng lại để dựng đối tượng. Công cụ ORM làm hộ một phần việc đó, nhưng cách nó tải dữ liệu vẫn có thể tạo ra nhiều truy vấn nhỏ. Nếu thường đọc toàn bộ hồ sơ, một tài liệu lồng nhau có thể thuận tiện hơn.

Sự thuận tiện đổi chiều khi bạn chỉ cần một trường trong tài liệu lớn hoặc phải sửa cùng một thông tin ở nhiều hồ sơ. Cơ sở dữ liệu cho phép thêm trường tùy ý cũng không làm cấu trúc biến mất. Mã đọc vẫn phải biết cách hiểu bản cũ thiếu trường mới. Đó là khác biệt giữa kiểm tra cấu trúc khi ghi và diễn giải cấu trúc khi đọc.

#### Đọc hồ sơ LinkedIn trong một lần

Hồ sơ có nhiều công việc và trường học. Khi nào nhúng cả hai danh sách trong một tài liệu JSON có lợi?

**Phân tích.** Khi thường đọc cả hồ sơ, một tài liệu giúp dữ liệu liên quan nằm gần nhau. Nếu cần tìm mọi cựu sinh viên của một trường, hãy xét thêm chiều truy vấn ngược và định danh dùng chung.

> “The limits of my language mean the limits of my world.”

> Giới hạn ngôn ngữ của tôi là giới hạn thế giới của tôi.

> Ludwig Wittgenstein · Tractatus Logico-Philosophicus, 1922 · Mở đầu chương, tr. 1

### 3.2 · Vì sao phải nối bảng nếu có thể chép tên vào hồ sơ?

Chapter_3.pdf · tr. 8–14

Nếu mỗi công việc chỉ thuộc một người, nhúng danh sách công việc vào hồ sơ là tự nhiên. Nhưng nhiều người cùng làm cho một công ty, và mỗi người từng làm cho nhiều công ty. Bây giờ công ty có danh tính riêng. Sao chép tên vào mọi hồ sơ khiến một lần đổi tên trở thành hàng nghìn lần cập nhật.

Chuẩn hóa lưu sự kiện dùng chung ở một nơi và tham chiếu bằng mã ổn định. Khi đọc, phép nối khôi phục thông tin cần hiển thị. Bạn vẫn có thể lưu sẵn kết quả nối để đọc nhanh hơn. Khi đó phải quyết định ai cập nhật bản sao, sai lệch được phép tồn tại bao lâu và cách phát hiện cập nhật bị bỏ sót.

#### Ai từng làm tại công ty này?

Một công ty đổi tên. Hàng nghìn hồ sơ nhắc đến công ty. Làm sao trang công ty và hồ sơ cùng nhất quán?

**Phân tích.** Lưu tên hiện tại ở một nơi. Liên kết quá trình công tác bằng ID ổn định của công ty và cá nhân, tạo chỉ mục hai chiều. Lưu riêng tên lịch sử nếu nghiệp vụ yêu cầu.

### 3.3 · Một dòng trong báo cáo thật ra đếm gì?

Chapter_3.pdf · tr. 14–16

Bắt đầu bằng câu hỏi “doanh thu theo nhóm hàng và theo tháng là bao nhiêu?”. Mỗi dòng trong bảng sự kiện ghi một lần bán một sản phẩm cùng số lượng, số tiền và mã tham chiếu. Bảng chiều mô tả sản phẩm, ngày, cửa hàng hoặc khách hàng. Các chiều cho biết cách lọc và nhóm, còn số đo cho biết đại lượng cần tổng hợp.

Khi các chiều nối trực tiếp vào bảng sự kiện, sơ đồ trông như ngôi sao. Nếu tách nhóm hàng thành bảng riêng nối qua sản phẩm, ta có thêm nhánh của mô hình bông tuyết. Tách bảng giảm lặp nhưng tăng số bước nối. Dù chọn cách nào, hãy kiểm tra một dòng bán hàng có bị nhân lên khi nối với nhiều nhãn sản phẩm hay không.

#### Giỏ hàng có ba sản phẩm

Một hóa đơn có ba dòng sản phẩm. Nếu mỗi dòng là một bản ghi sự kiện, đếm dòng có cho biết số khách thanh toán không?

**Phân tích.** Ba dòng có thể cùng một hóa đơn và một khách. Chốt đơn vị của mỗi dòng trước. Cộng tiền từng dòng để tính doanh số, đếm mã hóa đơn riêng biệt để tính số giao dịch. Tránh lặp tổng hóa đơn ở mỗi dòng.

### 3.4 · Khi nào đường đi quan trọng hơn từng bản ghi?

Chapter_3.pdf · tr. 21–30

Một người có thể khai nơi sinh là thành phố, người khác chỉ ghi quốc gia. Muốn tìm người sinh ở Mỹ hiện sống tại châu Âu, bạn không biết trước phải đi qua bao nhiêu cấp địa lý. Viết cố định hai phép nối sẽ ngầm giả định mọi nơi đều có cùng số cấp.

Trong đồ thị thuộc tính, đỉnh biểu diễn người và địa điểm, cạnh có hướng biểu diễn quan hệ. Cypher cho phép mô tả mẫu đường đi cần tìm. SQL đệ quy cũng làm được, bằng cách mở rộng tập địa điểm qua từng vòng rồi lấy giao hai tập người. Cách biểu diễn nào giúp bạn dễ kiểm tra điều kiện đúng hơn? Đó là câu hỏi khác với truy vấn nào chạy nhanh hơn.

#### Từ Hoa Kỳ đến châu Âu

Nơi sinh có thể là thành phố, bang hay quốc gia. Làm sao tìm người sinh tại Mỹ đang sống ở châu Âu nếu số tầng địa lý thay đổi?

**Phân tích.** Theo riêng hai cạnh BORN_IN và LIVES_IN, rồi đi qua từ 0 cạnh WITHIN trở lên ở mỗi nhánh. Cần cho phép 0 khi địa điểm đã là đích. SQL cũng làm được bằng truy vấn đệ quy.

### 3.5 · Từ quan hệ trực tiếp đến kết luận suy ra

Chapter_3.pdf · tr. 30–38

Một bộ ba RDF có thể đọc thành câu ngắn gồm chủ thể, quan hệ và đối tượng. Ví dụ, Idaho thuộc Hoa Kỳ. Dùng định danh thống nhất giúp ghép thông tin từ nhiều nguồn dù tên hiển thị khác nhau. Trong SPARQL, bạn để biến ở vị trí chưa biết rồi tìm những giá trị thỏa đồng thời các mẫu đã nêu.

Datalog cho phép đặt tên cho một quan hệ suy ra bằng quy tắc. Trước hết ghi nhận mọi cặp trực tiếp. Nếu A đã thuộc B và B trực tiếp thuộc C, thêm cặp A thuộc C. Lặp đến khi không còn cặp mới. Với tập địa điểm hữu hạn, chỉ thêm cặp chưa thấy giúp quá trình dừng ngay cả khi dữ liệu có vòng.

#### Hai sự kiện suy ra quan hệ thứ ba

Idaho thuộc Hoa Kỳ, Hoa Kỳ thuộc Bắc Mỹ. Datalog suy ra quan hệ chưa ai nhập trực tiếp bằng cách nào?

**Phân tích.** Khởi tạo quan hệ từ các cặp bao chứa trực tiếp. Nối thêm một cạnh vào đường đã biết đến khi không còn cặp mới. Từ đó suy ra Idaho thuộc Bắc Mỹ. SPARQL có thể truy vấn đường đi bằng property path.

### 3.6 · Màn hình muốn thấy gì, máy chủ phải làm gì?

Chapter_3.pdf · tr. 38–41

Một màn hình chat muốn lấy tên kênh, các tin gần nhất và tên người gửi. Với GraphQL, máy khách nêu những trường cần lấy theo cấu trúc lồng nhau. Phản hồi có thể lặp tên cùng một người ở nhiều tin, dù máy chủ chỉ lưu một hồ sơ và mỗi tin chỉ giữ mã người gửi.

Điểm quan trọng là tách hình dạng dữ liệu truyền qua API khỏi cách lưu bên dưới. Nếu mỗi tin lại gọi một lần để tìm người gửi, một yêu cầu gọn trên mạng có thể gây hàng chục truy vấn bên trong. Hãy đếm số lần truy cập thực tế và xem những mã nào có thể gom chung.

#### Màn hình chat yêu cầu 50 tin

Máy khách yêu cầu cả người gửi và tin đang được trả lời dưới dạng lồng nhau. Một yêu cầu GraphQL có đồng nghĩa một truy vấn cơ sở dữ liệu?

**Phân tích.** Phản hồi có cấu trúc theo yêu cầu. Hàm phân giải vẫn có thể truy vấn từng người gửi riêng. Đo số lần gọi cơ sở dữ liệu và gom các ID lặp trước khi đổi cấu trúc lưu trữ.

### 3.7 · Yêu cầu đặt chỗ khác gì sự kiện đã đặt chỗ?

Chapter_3.pdf · tr. 41–45

“Đặt hai ghế” là một lệnh có thể bị từ chối. Sau khi kiểm tra còn đủ chỗ và chấp nhận, hệ thống mới ghi sự kiện “đã đặt hai ghế”. Nếu khách hủy, ghi thêm lần hủy để giữ lịch sử. Khi nhật ký sự kiện là nguồn chuẩn để dựng lại trạng thái, ta có event sourcing.

Từ cùng lịch sử ấy, ban tổ chức cần số ghế trống còn nhà in cần danh sách in thẻ. Tách cách xử lý lệnh ghi khỏi mô hình phục vụ truy vấn là CQRS. Hai ý tưởng thường đi cùng nhưng có thể dùng riêng. Nếu bảng đọc cập nhật trễ, việc kiểm tra ghế cuối phải diễn ra ở nơi có quyền quyết định và xử lý được hai yêu cầu đồng thời.

#### Hội nghị đổi phòng

Giả sử phòng có 100 ghế, 80 chỗ đã xác nhận, 5 chỗ bị hủy rồi chuyển sang phòng 90 ghế. Còn bao nhiêu ghế nếu không có chỗ giữ trước khác?

**Phân tích.** 90 − (80 − 5) = 15. Phát lại cả thay đổi sức chứa và đặt chỗ. Tạo danh sách in thẻ riêng. Khi xác nhận ghế cuối, không nên chỉ dựa vào số ghế hiển thị có thể đã trễ.

### 3.8 · Vì sao một bảng đánh giá lại biến thành ma trận?

Chapter_3.pdf · tr. 45–48

Mỗi lần chấm phim tạo một dòng gồm người xem, phim và điểm. Cách này thuận tiện khi thêm đánh giá. Để so hai người theo những phim cả hai đã xem, ta có thể xoay bảng bằng DataFrame sao cho mỗi phim chiếm một cột. Cùng một phim giờ nằm ở cùng vị trí trên mọi dòng, thuận tiện cho phép toán trên vector.

Phần lớn người dùng chỉ xem ít phim nên ma trận có nhiều ô thiếu. Cần giữ ý nghĩa của chúng khi chọn cách biểu diễn thưa. Với thể loại, có thể tạo mỗi thể loại một cột 0 hoặc 1 thay vì gán số thứ tự khiến thuật toán hiểu nhầm có khoảng cách giữa hài và kịch. Chọn cách mã hóa cũng là chọn thông tin mà mô hình có thể học.

#### Ô điểm phim bị bỏ trống

Xoay bảng đánh giá thành ma trận với mỗi dòng là người xem, mỗi cột là phim. Một người đã chấm A và C nhưng bỏ qua B. Ô trống nên mang giá trị gì?

**Phân tích.** Giữ trạng thái chưa quan sát. Với thang 1–5, điền 0 cho phim chưa xem là tự gán ý chê. Dùng mặt nạ hoặc biểu diễn thưa để khi huấn luyện vẫn phân biệt được điểm bị thiếu.

## Ghép ba chương vào một quyết định

Một người sửa bài đăng. Tại sao bảng tin của bạn bè vẫn hiện câu cũ? Hãy bắt đầu từ chương 1. Bản gốc đã đổi, nhưng bảng tin là dữ liệu dẫn xuất. Chương 2 buộc ta hỏi thêm việc cập nhật chậm bao lâu thì bị xem là lỗi. Đo tốc độ mở bảng tin sẽ bỏ sót vấn đề này.

Chương 3 gợi ý xem lại thứ được sao chép. Nếu mỗi bảng tin chứa cả nội dung, sửa một bài có thể kéo theo hàng triệu lần cập nhật. Nếu chỉ chứa mã bài, khi đọc ta cần lấy nội dung theo mã. Đổi lại, ta có thể gom nhiều mã để đọc cùng lúc và giảm số nơi cần sửa. Vẫn phải kiểm tra độ mới của cache nội dung. Quyết định cuối cùng phụ thuộc vào tần suất đọc, sửa và giới hạn trễ đã hứa với người dùng.
