# Lịch sử cập nhật NDT

### Mới trong bản 3.3.1

- **Sửa lỗi nặng của BẢO VỆ CORE ở 132 sơ đồ:** dàn nghỉ vì core đầy thành phẩm hoặc thiếu nguyên liệu, sau đó đủ điều kiện mà không chạy lại, dù bảng hiện "Đang chạy". Nguyên nhân: bộ xử lý tắt ô dỡ nhưng không bật lại. Nay hết lý do nghỉ là bật lại ngay.
- **Chạy lại sớm hơn:** nghỉ khi thành phẩm đạt 97% sức chứa core, chạy lại khi tụt dưới 95% (trước là 90%).
- 3 dàn sưu tầm 22.16, 41.03, 41.15 có mã gốc mắc lỗi cùng kiểu cũng đã sửa.
- **Dàn đã xây:** xóa BỘ XỬ LÝ của bảng bảo vệ core rồi đặt bản mới đè khít lên, game chỉ xây lại phần thiếu.

### Mới trong bản 3.3.0

- **Nốt các trạm còn lại, mỗi trạm chỉ chạm core 1 ô, tốc độ không giảm:** 12.14 (trước 9 ô), 12.18 (3), 12.19 (2), 12.22 (3), 12.24 (5). 12.14 không cần quân bay nữa.
- **42.03 Tàu cấp 4 Sei** (13x16): 5 chiếc trong 5 phút; đổi xưởng sang Retusa thì ra Aegires.
- **42.04 Tàu cấp 5 Omura có vòm** (20x26): 4 chiếc trong 10 phút; đổi xưởng sang Retusa thì ra Navanax.
- Hai dàn tàu đặt trên nước nông, dùng máy bơm quay thay máy chiết nước: dàn cấp 4 còn 2 bơm thay 9 máy chiết, dàn cấp 5 còn 10 thay 31, điện giảm khoảng một nửa so với dàn cấp 5 trên cạn.

### Mới trong bản 3.2.0

**Trạm gửi chỉ chạm core 1 ô.** Mỗi trạm có một kho treo ở góc core; kho chạm core dùng chung hàng với core nên các ô dỡ quây quanh kho, không cần chạm core nữa.

| Số | Ô chạm core, cũ | Mới | Hàng mỗi phút |
|---|---|---|---|
| 12.03 | 2 | 1 | 1.100 |
| 12.04, 12.05 | 3 | 1 | 1.650 |
| 12.12 | 7 | 1 | 1.280 |
| 12.15 | 7 | 1 | 3.260 |
| 12.16 | 8 | 1 | 7.800 |

- **12.12, 12.15, 12.16 không cần quân bay** để đọc core nữa, và báo chữ đỏ khi kho chưa chạm core.
- **12.26 (mới):** bản 12.04 cũ, áp vào mặt ngoài một kho dính core, dùng khi quanh core đã kín kho.
- Số thứ tự và cách nối với số 12.10, 12.13 giữ nguyên.

### Mới trong bản 3.1.0

- **Nhóm 80, Khu liên hợp nối sẵn:** đặt một lần là có cả chuỗi từ nguyên liệu tới bệ phóng, tự làm dầu trên cát, không cần sát core.
  - **80.01 Khối phóng 4 bệ** (13x22): gắn vào sau bất kỳ mỏ hay nhà máy nào, phóng 2.000 hàng/phút.
  - **80.02 Khu khoan nổ và 4 bệ** (16x34): từ quặng ra thẳng bệ phóng, 2.000 hàng/phút.
  - **80.03 Khu silicon trên cát và 4 bệ** (15x47): chỉ cần đưa chì 560/phút, phóng 2.000 silicon/phút.
- **Sửa thiếu điện ở 28.04 và 50.25:** trong 28.04 có 2 máy khoan và 1 máy chiết nước, trong 50.25 có 1 máy vá chưa được nối vào lưới. Dàn đã xây thì bấm nút điện rồi bấm máy chưa nối.
- **11.02 và 11.05:** lò đốt hàng dư nối thẳng vào nút điện lớn, không còn phụ thuộc tấm nhựa cạnh bệ.
- Đã soát lưới điện của cả gói bằng lõi game.

### Mới trong bản 3.0.0

- **Xếp lại và đặt tên lại toàn bộ:** mỗi sơ đồ có số dạng nhóm.thứ tự, ví dụ 20.05; nhỏ đứng trước, xa core đứng sau. Mọi số nhắc trong hướng dẫn và bảng chữ đã đổi theo. Tra số cũ ở `tai-lieu/tra-so-cu.md`. Dàn đã xây trên map không bị ảnh hưởng.
- **Bỏ 104 bản zin** vì gần trùng với bản chính. Cần lại thì lấy ở nhánh `luu-2.73`. Các bản không cần sợi lượng tử vẫn giữ, gom ở nhóm 90.
- **Thêm 13 sơ đồ cho nhóm còn thiếu:** khoan hơi, khoan laser, khoan nổ tự lấy nước, tách phế liệu (nhóm 28); kho chia 9 món (12); lò đốt, 2 lò thori tự chống nổ, khối 8 pin lớn (30); tường titan, tường thori, tường 3 lớp có khiên, 4 Lancer (50); lò tái chế quân (60).
- **Tài liệu mới:** bảng quản lý, cân đối cung cầu, thống kê khối, bản vẽ từng ô.

### Mới trong bản 2.73

- **Rà lại 16 bệ phóng khi đặt xa core:** kho đầy mà hết bào tử hoặc hết dầu đều tự chạy lại được.
- **Phóng 7, 8 đặt xa core** phóng nhanh hơn khoảng 1,5 lần: kho đầu không giữ lại 250 bào tử nữa. Đặt dính core thì như cũ.

### Mới trong bản 2.72

- **Sửa 18M đặt lệch kho làm kẹt băng chuyền.** Bản 2.71 chỉ nhận kho ở đúng một phía của bộ xử lý. Nay chạm kho ở cạnh hay góc nào cũng tự nối, không cần bấm.
- **Chưa nối kho hoặc mất tin thì trạm tự dừng** và hiện chữ đỏ, không gửi bừa làm kẹt nữa.
- **Bệ phóng xa core không còn khóa cứng vì hết bào tử.** Phóng 1, 2, 3, 4, 5, 15, 16 luôn chừa bào tử làm dầu; trạm 18J, 18K, 18L, 18N ưu tiên gửi bào tử khi kho nhận còn dưới 200.
- Cần xây lại: trạm ở core, 18M, và các ô băng chuyền đang kẹt hàng.

### Mới trong bản 2.71

- **Sửa trạm 18J, 18K, 18L ngừng gửi dù kho đã cạn.** Trạm từng giữ tin báo cũ sau khi xây lại hoặc dời 18M. Hãy thay cả trạm lẫn 18M bằng bản này.
- **18M dùng cho nhiều kho:** mỗi kho chọn một kênh ở ô lọc, trạm chọn đúng kênh đó, tới 17 kho. Không sát kho thì bấm bộ xử lý rồi bấm kho, cách tối đa 8 ô.
- **Phóng 18N (5x4):** trạm 3 đường nối thẳng tới kho trong khoảng 22 ô, không cần 18M, không cần quân bay, không cần kênh.
- **Bảo vệ core cho 46 sơ đồ nữa**, gồm số 101 đến 130 và nhóm mini: nguyên liệu trong core còn dưới 10% (cát, than, bào tử, nhiệt thạch 5%) thì tự ngừng lấy. Đặt lệch dọc cạnh core vẫn có tác dụng.
- **10 dàn pháo, điện, quân** có bảng báo hàng trong core, chỉ báo chứ không ngừng.

### Mới trong bản 2.70

- **Sửa lỗi cầu tự nối nhầm khi xây.** Khi máy bay của người chơi xây, game tự nối hai đầu cầu nằm thẳng hàng, làm hàng không ra được và cả dàn đứng. Gặp ở 58 sơ đồ khi thử, như Chất nổ số 40. Đã khóa đầu cầu cho 264 sơ đồ.
- **Dàn đã xây bị lỗi:** bấm đầu cầu phát ra đường nối thừa, bấm tiếp đầu cầu kia để bỏ nối. Hoặc phá rồi xây lại bằng bản này.

### Mới trong bản 2.69

**Lấy hàng từ core bằng băng chuyền nhựa, không kẹt, không đốt bỏ:**

| Cần | Dùng | Cỡ | Hàng mỗi phút |
|---|---|---|---|
| 3 đường | Phóng 18J | 4x4, chỉ 3 ô chạm core | 1.550 |
| 2 đường | Phóng 18K | 3x4, chỉ 2 ô chạm core | 1.050 |
| 1 đường | Phóng 18L | 2x4, chỉ 1 ô chạm core | 530 |
| Báo kho xa đầy | Phóng 18M | 1 ô, dán vào kho xa | |

- Món nào core còn dưới 10% thì trạm bỏ qua, chỉ gửi món đủ hàng.
- Có 18M thì món nào kho xa sắp đầy, trạm tự ngừng gửi món đó. Cần 1 quân bay bất kỳ trên bản đồ. Mỗi bản đồ đặt 1 ô 18M.
- **Bảng báo bảo vệ core:** thêm cho 46 sơ đồ đã có bảo vệ. Pháo và lò điện chỉ báo, không tự ngừng.
- **Sửa 13 bản zin** ghi nhầm là có tự nghỉ.

### Mới trong bản 2.68

**Chọn nhanh bệ phóng theo trường hợp** (đều dùng dầu có sẵn, trừ khi ghi khác):

| Trường hợp | 4 bệ | 8 bệ | 16 bệ |
|---|---|---|---|
| Kho chạm core | Phóng 11 | Phóng 9 | Phóng 10 |
| Chạm core, tự ép dầu từ bào tử | Phóng 1, 2 | Phóng 7 | Phóng 8 |
| Xa core, hàng từ core bằng băng chuyền | **Phóng 22** + trạm 18I | **Phóng 23** + trạm 18D | **Phóng 24** + trạm 18D |
| Xa core, hàng từ core bằng máy phóng khối, tự ép dầu | Phóng 15 | Phóng 14 | Phóng 13 |
| Xa core, hàng thẳng từ mỏ | Phóng 19 | Phóng 20 | Phóng 21 |

**Bệ đã xây rồi, chỉ cần chống kẹt:** hàng từ mỏ dùng cửa 18E, 18F, 18G, 18H; hàng từ core dùng đầu 18 hoặc 18C.

- **Phóng 18I:** trạm gửi 3 đường không vòm, 3.200 hàng mỗi phút, không cần điện.
- **Silicon 150:** gộp 8 đường ra còn 2 băng chuyền nhựa, đo vẫn 3.800 silicon mỗi phút, 3.750 khi cách core 40 ô.
- **Đồng bộ hướng dẫn:** 96 sơ đồ được sắp lại theo cùng các mục Dùng để, Cách đặt, Điện, tác giả; bỏ chỗ nhắc tới sơ đồ cũ không còn trong bộ.

### Mới trong bản 2.67

**Bệ phóng xa core nhận hàng thẳng từ mỏ**, gắn sẵn cửa chống kẹt, 3 băng chuyền nhựa vào ở cạnh dưới, dầu vào ở cạnh trên:

| Số | Bệ | Cỡ | Dầu mỗi giây | Điện mỗi giây |
|---|---|---|---|---|
| Phóng 19 | 4 | 13x15 | 90 | 5.500 |
| Phóng 20 | 8 | 21x15 | 180 | 11.000 |
| Phóng 21 | 16 | 21x27 | 360 | 21.000 |

**Các kiểu cửa kho tự đốt hàng dư**, áp vào kho có sẵn:

| Số | Đường vào | Cỡ | Hàng mỗi phút |
|---|---|---|---|
| 18F | 1 nhựa | 2x2 | 2.100 |
| 18E | 2 nhựa | 3x2 | 4.100 |
| 18G | 3 nhựa sát nhau | 3x3 | 4.200 |
| 18H | 2 titan | 3x2 | 1.300 |

### Mới trong bản 2.66

**Phóng 18E, cửa kho tự đốt hàng dư.** Dùng khi hàng tới thẳng từ mỏ hoặc nhà máy, không lấy từ core. Áp vào kho đặt xa core (ví dụ Phóng 10), 2 băng chuyền nhựa vào; món nào kho đã đầy thì đốt phần dư nên không chặn món khác, không cần đường về core. Đo được 4.100 hàng mỗi phút, 7.400 trong tầm vòm tăng tốc. Điện 30 mỗi giây.

**Sửa 18B và 18D:** lúc mới xây hoặc khi tạm nghỉ, ô dỡ không còn lấy nhầm món.

### Mới trong bản 2.65

**Phóng 18C và 18D, trạm gửi nhanh và đầu chống kẹt 3 đường.** Đo được 7.700 hàng mỗi phút ở cách core tới 40 ô khi đầu kia có vòm như Phóng 10, khoảng 6.000 nếu đầu kia không có vòm. Trạm 18D (10x6) đặt ở core, có vòm, tự ngừng gửi món nào kho xa đã đầy; 18C (7x4) áp vào kho ở xa. Kéo thẳng 4 cột: 3 băng chuyền nhựa đi ra, 1 băng chuyền titan về core. Điện 600 mỗi giây.

### Mới trong bản 2.64

**Phóng 18 và 18B, chống kẹt khi băng chuyền chở nhiều món tới kho đặt xa core** (ví dụ Phóng 10 đặt xa). Phóng 18 (5x3) áp vào kho ở xa: món nào đã đầy thì tự quay về core bằng băng chuyền titan ở giữa, món khác vẫn vào kho. Phóng 18B (7x3) đặt ở core, gửi luân phiên khoảng 1.400 hàng mỗi phút, chọn tối đa 4 món hoặc để trống để gửi đủ 16 món, giữ lại 10% trong core. Cả hai không cần điện.

### Mới trong bản 2.63

**Số 151 và 151B, chất nổ xa core chở bằng băng chuyền.** Đo được 890 mỗi phút ở cách core 15 đến 40 ô. Dàn 151 (29x16) đặt trên cát, trạm 151B (9x4) áp vào kho dính core, kéo thẳng 5 cột băng chuyền giữa hai bên. Mỗi phút cần 1.800 chì, 12 sợi lượng tử, 12 silicon; thiếu sợi hoặc silicon vẫn chạy, còn 540. Điện khoảng 12.200 mỗi giây.

### Mới trong bản 2.62

**Số 150, silicon cực lớn trên cát, xa core, chở bằng băng chuyền.** 25x22, 3.800 silicon mỗi phút trên cát thường hoặc cát đen, tự đào cát, tự làm than, tự chiết nước. Chỉ cần đưa 1.600 chì mỗi phút tới đầu băng chuyền bên phải cạnh dưới. Điện khoảng 9.800 mỗi giây.

### Mới trong bản 2.61
**Tự xóa hết thẻ cũ.** Lần mở game đầu tiên sau khi cập nhật, mod gỡ mọi thẻ ngoài 72 thẻ mới, kể cả thẻ tự tạo và thẻ trên sơ đồ lưu trong máy. Không xóa sơ đồ nào. Việc này chỉ làm một lần, thẻ tạo thêm về sau được giữ.

### Mới trong bản 2.60

**Thẻ xếp lại theo nhóm**, từ 91 còn 72 thẻ. Bấm nhiều thẻ cùng lúc để lọc dần.

| Nhóm | Thẻ |
|---|---|
| Dùng để làm gì | Đi map (58 sơ đồ), Hậu cần (146), Đầu game, Nên dùng |
| Loại | Sản xuất, Điện, Quân, Phòng thủ, Phóng, Đáp, Core phóng, Tiện ích |
| Cách lắp | Mini, Không kho, Ghép góc, Xa core, Wireless, Tự đào |
| Điều kiện | Hải quân, Cỡ lớn, Core 5x5 |
| Phiên bản | Bản zin, Cầu thường |
| Nguồn | Của sếp; Việt hóa, cải tiến; Sưu tầm |
| Hình | Tài nguyên, máy điện, quân, pháo, core |

- Thẻ tự đứng đúng thứ tự ở lần mở đầu tiên. Sau đó tự xếp lại thế nào thì mod giữ thế ấy.
- Gộp: Dễ dùng và Mini dính core thành Mini; Phụ trợ thành Tiện ích; Quân T5 thành hình máy cấp 5. Bỏ: Cỡ nhỡ, Cầu lượng tử, Băng chuyền.

**Số 149, hợp kim 4 lò wireless:** 6x8, đặt đâu cũng được, 180 mỗi phút với 8 Poly ở cách core 40 ô.

### Mới trong bản 2.59
Chất nổ trên nền cát, chỉ cần core cấp chì. Áp giữa cạnh dưới vào mặt kho phẳng đang dính core.

| Số | Cỡ | Phần chạm kho | Chất nổ mỗi phút | Chì mỗi phút | Điện mỗi giây |
|---|---|---|---|---|---|
| 147 | 30x32 | 8 ô | 1.780 | 3.570 | 23.800 |
| 148 | 29x16 | 7 ô | 890 | 1.780 | 12.200 |

Vòm ăn thêm 12 sợi lượng tử và 12 silicon mỗi phút. Thiếu sợi lượng tử vẫn chạy, còn khoảng 60%.

### Mới trong bản 2.58
20 sơ đồ wireless (85W đến 100W và ruộng bào tử 138 đến 141) báo rõ khi core đầy. Khi core đã có từ 95% sức chứa loại hàng đó, quân ngừng chở và bảng ghi "Core đã đầy..., quân chờ, không phải lỗi". Core vơi bớt thì quân tự chở lại.

Dàn đã xây vẫn chạy bình thường, chỉ thiếu dòng báo này. Muốn có thì phá bộ xử lý và bảng chữ của dàn rồi đặt lại sơ đồ đè lên.

### Mới trong bản 2.57
| Số | Sơ đồ | Cỡ | Đo được |
|---|---|---|---|
| 143 | Silicon 6 lò nhỏ, đầu game | 7x10 | 540/phút |
| 144 | Silicon 8 lò nhỏ, đầu game | 7x11 | 660/phút |
| 145 | Than chì 4 máy, không cần điện | 5x5 | 160/phút |
| 146 | Thủy tinh 5 lò, đầu game | 5x8 | 600/phút |
| Quân 28 | Tàu T2 Minke | 10x7 | 12 tàu trong 4 phút |
| Quân 29 | Tàu T3 Bryde có vòm | 9x11 | 15 tàu trong 4 phút |
| Thủ 18 | 4 Cyclone có vòm, quân bay tiếp đạn | 7x9 | nạp đủ 4 pháo |
| Thủ 19 | 5 Swarmer, 1 Tsunami, quân bay tiếp đạn | 7x10 | nạp đủ 6 pháo |
| Thủ 20 | 11 Swarmer, 2 Tsunami, quân bay tiếp đạn | 8x15 | nạp đủ 13 pháo |
| Tiện ích 10 | Trạm sửa quân 4 pháo sửa | 5x5 | 720 máu/giây theo thông số game |

Nhóm đầu game lấy hàng từ băng tải, không lấy từ core. Dùng băng tải titan mới đủ hàng.

Xưởng tàu phải đặt trên nước nông.

**Bỏ máy thừa:** số 22 rẻ hơn 14% (2.409 còn 2.074), số 40C và số 53 rẻ hơn 2 đến 3%, cả bản zin. Sản lượng đo trước và sau như nhau ở 60 và 15 FPS. Số 22 chỉ dùng trên cát, bản trước ghi cả đá phiến là sai.

### Sơ đồ không kho: quanh core kín kho vẫn ghép được
30 sơ đồ sản xuất, số 101 đến 130. Trong sơ đồ không có kho nào, chỉ có máy và ô dỡ, áp mặt phẳng vào kho đang dính core là chạy. Lọc thẻ **Không kho**.

| Làm gì | Cỡ nhỏ, mỗi phút | Cỡ lớn, mỗi phút |
|---|---|---|
| Hợp kim | 101: 320 | 119: 640 |
| Silicon | 104: 2.120 | 121: 3.340 |
| Thủy tinh | 108: 800 | 123: 1.950 |
| Nhựa | 118: 108 | 129: 1.070 |
| Sợi lượng tử | 110: 190 | 125: 395 |
| Nhiệt thạch | 112: 300 | 126: 800 |
| Chất nổ | 114: 300 | 127: 800 |
| Than chì | 116: 270 | 128: 840 |

Số 121, 129, 130 cần core 5x5.

### Ruộng bào tử trên hồ tím
Xây thẳng lên mặt nước nông, máy bơm hút nước tại chỗ.

| Kiểu | Số | Ra mỗi phút |
|---|---|---|
| Áp vào kho dính core | 131, 132, 133, 134, 135 | 900, 2.000, 2.990, 4.850, 6.400 |
| Xa core, băng chuyền nhựa chở về | 136, 137, 142 | 1.140, 2.280, 4.600 |
| Xa core, quân bay chở về | 138, 139, 140, 141 | 1.980, 2.950, 4.320, 5.000 |

Bản băng chuyền chỉ cần điện, không cần core cấp gì. Bản quân bay cần 8, 12, 18 và 28 Poly, số đo ở cách core 40 ô.

### Ruộng bào tử phát điện
Đặt trên hồ tím là tự chạy: không cần core, không cần hàng, không cần điện mồi.

| Số | Cỡ | Điện dư mỗi giây |
|---|---|---|
| Điện 33 | 5x13 | 1.800 |
| Điện 34 | 6x22 | 3.200 |
| Điện 35 | 10x13 | 5.100 |
| Điện 36 | 12x23 | 6.800 |
| Điện 37 | 20x13 | 10.300 |

Việt hóa, cải tiến: Nông Duy Tân. Nguồn: bản đồ Serpulo Schematics Collection V1.8. Cải tiến so với bản gốc: tự khởi động bằng pin mặt trời và thêm máy hơi nước nên phát được nhiều điện hơn.

### Lá chắn tự bật khi có địch
- **Tiện ích 8:** máy chiếu trường lực cỡ 4x3, lúc yên không ăn điện, địch vào tầm khoảng 1,2 giây là mở.
- **Tiện ích 9:** bộ canh 2x2, nối vào các lá chắn đã xây để chúng cũng tự bật, tự tắt.

### Nhà máy đặt xa core trên nền cát
- **Bản máy phóng, số 85 đến 100:** tự đào cát, tự chiết nước, bắn hàng về trạm nhận Đáp 11 ở core. Lọc thẻ **Xa core**.
- **Bản wireless, số 85W đến 100W:** quân bay tự chở hàng hai chiều, không cần máy phóng hay trạm nhận. Cần 2 đến 10 Poly tùy nhà máy; Mega, Mono, Flare cũng được. Lọc thẻ **Wireless**.

### Dễ chọn hơn
- Thẻ **Nên dùng** cho các sơ đồ tốt nhất mỗi loại, xét theo độ gọn, giá xây và sức chạy khi máy giật.
- Sơ đồ nào đã có bản tốt hơn thì ghi rõ số thay thế.
- Đo ở nhiều mức FPS từ 120 xuống 15. Sơ đồ yếu khi máy giật có ghi chú MÁY YẾU.
- Sơ đồ cần Core Nucleus có thẻ **Core 5x5**. Core 4x4 muốn làm silicon cực lớn thì dùng số 32B.

## Đã sửa
- **Quân 11** (Zenith và Mega, đặt xa core): dàn này cần Poly, bản trước ghi nhầm là Flare nên có thể đứng im.
- **Số 93** (thủy tinh nhỡ) bị nối sai dây điện ở bản 2.47. Đã xây thì xóa các nút điện rồi đặt lại sơ đồ đè lên.
- **Phụ 7** (quân đào quặng) nhỏ từ 11x3 còn 7x2, rẻ hơn 60%, sức đào như cũ.

## Các bản trước, từ 2.21
- **Phóng:** dàn đặt xa core 16, 8 và 4 bệ (Phóng 13, 14, 15), nhiều kiểu trạm gửi Phóng 12 cho từng khe trống quanh core, các dàn chỉ chạm core vài ô (Phóng 16, 17, 17B, 9B, 11B).
- **Đáp:** bãi đáp đặt xa core Đáp 9 và Đáp 10, trạm nhận Đáp 11 cỡ 6x4.
- **Bảo vệ core:** 83 sơ đồ tự ngừng khi core sắp cạn. Bản không có bộ bảo vệ có đuôi "zin".
- **Ghép góc:** nhiều sơ đồ sản xuất, quân và điện chỉ cần 1 đến 4 ô ở góc chạm core. Số có chữ B là bản kho thò ra góc.
- **Nhanh hơn:** silicon, than chì, hợp kim, thủy tinh, sợi lượng tử, điện vi sai, nhiều dàn quân và pháo.
- **Cầu thường:** 18 sơ đồ có thêm bản không cần sợi lượng tử cho đường hàng.
- **Vòm đặt đâu cũng được:** Tiện ích 7, quân tự chở hàng tới.

## Cách cập nhật
Mod → nhập từ GitHub → gõ `duytan1102-droid/so-do-mindustry` → cho game khởi động lại.

## Lưu ý
- Máy nào mất điện: xóa các nút điện rồi đặt lại sơ đồ đè lên, game chỉ xây lại nút và nối đủ dây.
- Đã xây Phóng 13 bản 2.21 thì xây lại, vì bản đó thiếu điện.
- Các dàn không kho không tự giữ nguyên liệu cho core. Core sắp cạn thì gỡ dây điện của dàn.
- Số liệu đo trong lõi game v160.9, chưa thử hết trên điện thoại.

Tác giả: Nông Duy Tân. Sơ đồ ghi Sưu tầm là của cộng đồng, do Nông Duy Tân tuyển chọn và Việt hóa.
