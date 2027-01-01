# NDT

489 sơ đồ cho chiến dịch Serpulo, hướng dẫn tiếng Việt nằm trong từng sơ đồ. Bản 2.73.

- **Phóng 7, 8 đặt xa core phóng nhanh hơn (2.73):** kho đầu chuyển bào tử cho máy ép sớm hơn, không giữ lại 250.
- **Sửa bệ phóng đặt xa core hết bào tử là đứng (2.72):** Phóng 1, 2, 3, 4, 5, 15, 16 luôn chừa bào tử trong kho làm dầu, không đem phóng hết. Trạm 18J, 18K, 18L, 18N tự ưu tiên gửi bào tử khi kho nhận còn dưới 200.
- **Sửa 18M đặt lệch kho làm kẹt băng chuyền (2.72):** chạm kho ở cạnh hay góc nào cũng tự nối. Chưa nối hoặc mất tin thì trạm 18J, 18K, 18L tự dừng và hiện chữ đỏ, không gửi bừa.
- **Sửa trạm 18J, 18K, 18L ngừng gửi dù kho đã cạn:** trạm từng giữ tin báo cũ khi xây lại 18M. Cần thay cả trạm lẫn 18M bằng bản này.
- **18M dùng cho nhiều kho:** chọn kênh bằng ô lọc, tới 17 kho; không bắt buộc đặt sát kho, nối tay cách 8 ô.
- **Phóng 18N:** trạm 3 đường nối thẳng tới kho trong 22 ô, không cần 18M, không cần quân.
- **Bảo vệ core cho 46 sơ đồ nữa**, gồm số 101 đến 130 và nhóm mini; 10 dàn pháo, điện, quân có bảng báo hàng trong core.
- **Sửa lỗi cầu tự nối nhầm khi xây:** game tự nối hai đầu cầu thẳng hàng làm dàn kẹt hẳn, như Chất nổ số 40. Đã khóa đầu cầu cho 264 sơ đồ, xây lại là hết.
- **Đầu ra core chỉ chọn món đủ hàng (Phóng 18J, 18K, 18L):** 3, 2 hoặc 1 đường băng chuyền nhựa, chỉ các ô dỡ chạm core, món nào thiếu thì tự bỏ qua.
- **Ô báo kho xa đầy (Phóng 18M):** đúng 1 ô dán vào kho xa; món nào sắp đầy thì trạm ở core tự ngừng gửi, không kẹt, không đốt bỏ, không cần đường về.
- **Bảng báo bảo vệ core:** thêm cho 46 sơ đồ. Bệ phóng báo món đang được giữ lại; dàn sản xuất báo lý do tạm nghỉ; pháo và lò điện chỉ báo hàng còn trong core.
- **Sửa 13 bản zin:** hướng dẫn ghi nhầm là có tự nghỉ và có công tắc.
## Có gì mới trong bản 2.68

- **Bệ phóng xa core lấy hàng từ core (Phóng 22, 23, 24):** 4, 8, 16 bệ, nối với trạm ở core bằng 4 băng chuyền thẳng, không kẹt.
- **Trạm gửi 3 đường không vòm (Phóng 18I):** 3.200 hàng mỗi phút, không cần điện.
- **Silicon 150:** gộp 8 đường ra còn 2, sản lượng như cũ.
- **Đồng bộ hướng dẫn:** 96 sơ đồ được sắp lại theo cùng các mục Dùng để, Cách đặt, Điện.
- **Bệ phóng xa core nhận hàng thẳng từ mỏ (Phóng 19, 20, 21):** 4, 8, 16 bệ, gắn sẵn cửa chống kẹt, dán một lần là xong.
- **Thêm 3 kiểu cửa kho tự đốt hàng dư (Phóng 18F, 18G, 18H):** 1 đường nhựa, 3 đường nhựa, 2 đường titan.
- **Cửa kho tự đốt hàng dư (Phóng 18E):** 3x2, cho kho xa core nhận hàng thẳng từ mỏ. Món nào đầy thì đốt phần dư, không chặn món khác.
- **Sửa Phóng 18B và 18D:** lúc mới xây hoặc khi tạm nghỉ không còn lấy nhầm món.
- **Trạm gửi nhanh bằng băng chuyền (Phóng 18C và 18D):** 7.700 hàng mỗi phút, chống kẹt, đủ nuôi Phóng 10 đặt xa core.
- **Chống kẹt băng chuyền chở nhiều món (Phóng 18 và 18B):** món nào kho ở xa đã đầy thì tự quay về core, các món khác vẫn vào kho.
- **Chất nổ xa core, chở bằng băng chuyền (151 và trạm 151B):** 890 mỗi phút ở cách core 15 đến 40 ô, chỉ cần chì, có vòm, tự nghỉ khi core đầy.
- **Silicon cực lớn trên cát, xa core, băng chuyền (150):** 25x22, 3.800 silicon mỗi phút, chỉ cần đưa chì tới.
- **Tự xóa hết thẻ cũ:** lần mở game đầu tiên sau khi cập nhật, mod gỡ mọi thẻ ngoài 72 thẻ mới. Không xóa sơ đồ nào.
- **Xếp lại thẻ:** từ 91 còn 72 thẻ, chia nhóm rõ ràng và tự đứng đúng thứ tự.
- **Hai thẻ mới:** **Đi map** (nhẹ, dựng nhanh ở khu mới) và **Hậu cần** (dựng khu chuyên sản xuất và phóng hàng). Thêm thẻ **Tự đào**.
- **Hợp kim wireless đặt đâu cũng được (149):** 6x8, 180 mỗi phút với 8 Poly.
- **Chất nổ cỡ lớn trên cát, chỉ cần chì (147, 148):** 1.780 và 890 mỗi phút, áp thẳng vào kho đang dính core, có vòm, tự nghỉ khi core đầy.
- **Wireless báo core đầy (85W đến 100W, 138 đến 141):** khi core đã có từ 95% sức chứa, quân ngừng chở và bảng ghi "Core đã đầy..., quân chờ, không phải lỗi".
- **Đầu game (143 đến 146):** silicon, than chì, thủy tinh giá rẻ, core 3x3 vẫn dùng được.
- **Hải quân, lần đầu có (Quân 28, 29):** tàu T2 Minke 12 chiếc và tàu T3 Bryde 15 chiếc trong 4 phút.
- **Chốt pháo xa core, quân bay tiếp đạn (Thủ 18, 19, 20):** 4 Cyclone, 5 Swarmer, 11 Swarmer.
- **Trạm sửa quân:** Tiện ích 10.
- **Rẻ hơn:** số 22, 40C, 53 bỏ máy thừa không bao giờ chạy, sản lượng như cũ.
- **Không kho (101 đến 130):** quanh core kín kho vẫn ghép được, áp thẳng vào kho đang dính core. Hợp kim, silicon, thủy tinh, nhựa, sợi lượng tử, nhiệt thạch, chất nổ, than chì.
- **Ruộng bào tử trên hồ tím (131 đến 142):** 5 cỡ áp vào kho, tới 6.400 bào tử mỗi phút; bản đặt xa core chở về bằng băng chuyền hoặc quân bay.
- **Ruộng bào tử phát điện (Điện 33 đến 37):** đặt trên hồ tím là tự chạy, không cần core, không cần điện mồi, dư từ 1.800 đến 10.300 điện mỗi giây.
- **Lá chắn tự bật khi có địch:** Tiện ích 8, và Tiện ích 9 cho lá chắn đã xây.
- **Nhà máy đặt xa core trên nền cát (85 đến 100):** có bản máy phóng và bản wireless do quân bay chở hàng.
- **Thẻ "Nên dùng":** sơ đồ tốt nhất mỗi loại.
- **Sửa Quân 11:** dàn này cần Poly, bản trước ghi nhầm là Flare.

Xem đầy đủ ở [CAP-NHAT.md](CAP-NHAT.md).

## Cài và cập nhật

1. Ở màn hình chính, mở mục Mod, chọn nhập mod, rồi nhập từ GitHub.
2. Gõ `duytan1102-droid/so-do-mindustry`.
3. Cho game khởi động lại.

Muốn cập nhật thì nhập lại như trên.

## Tìm sơ đồ

Bấm nhiều thẻ cùng lúc để lọc dần, ví dụ **Hậu cần** + **Tự đào** + hình silicon.

| Nhóm thẻ | Các thẻ |
|---|---|
| Dùng để làm gì | **Đi map**: nhẹ, dựng nhanh ở khu mới. **Hậu cần**: dựng khu chuyên sản xuất và phóng hàng. **Đầu game**, **Nên dùng** |
| Loại | Sản xuất, Điện, Quân, Phòng thủ, Phóng, Đáp, Core phóng, Tiện ích |
| Cách lắp | Mini, Không kho, Ghép góc, Xa core, Wireless (quân bay chở hàng), Tự đào (tự khoan nguyên liệu) |
| Điều kiện | Hải quân, Cỡ lớn, Core 5x5 |
| Phiên bản | Bản zin (không có bộ bảo vệ tài nguyên), Cầu thường (không dùng cầu lượng tử) |
| Nguồn | Của sếp; Việt hóa, cải tiến; Sưu tầm |
| Hình | Thứ sơ đồ làm ra hoặc máy chính: silicon, hợp kim, Poly, Zenith, lò động lực... |

Mod không đổi luật chơi, chỉ chứa sơ đồ và một đoạn nhỏ xếp thứ tự thẻ. Đã thử trong lõi game v160.9, chưa thử hết trên điện thoại.

## Danh sách

Sơ đồ ghi Sưu tầm là của cộng đồng, do Nông Duy Tân tuyển chọn và Việt hóa; hướng dẫn đã viết lại bằng tiếng Việt, một số có chỉnh sửa.

### 01 Bệ phóng

| Sơ đồ | Cỡ | Ghi chú |
|---|---|---|
| 01 Phóng 1 - 4 bệ có vòm, kho nhô cạnh dưới | 13x14 | Tác giả: Nông Duy Tân |
| 01 Phóng 2 - 4 bệ có vòm, kho ở góc | 13x13 | Tác giả: Nông Duy Tân |
| 01 Phóng 2 - 4 bệ có vòm, kho ở góc - cầu thường | 13x15 | Tác giả: Nông Duy Tân |
| 01 Phóng 3 - 4 bệ không vòm | 13x11 | Tác giả: Nông Duy Tân |
| 01 Phóng 3 - 4 bệ không vòm - cầu thường | 13x13 | Tác giả: Nông Duy Tân |
| 01 Phóng 4 - 2 bệ dính core | 10x7 | Tác giả: Nông Duy Tân |
| 01 Phóng 5 - 1 bệ dính core | 6x7 | Tác giả: Nông Duy Tân |
| 01 Phóng 6 - Trạm trung chuyển 6 bệ | 16x10 | Sưu tầm |
| 01 Phóng 7 - 8 bệ có vòm, 1 kho chạm core | 27x12 | Tác giả: Nông Duy Tân |
| 01 Phóng 7 - 8 bệ có vòm, 1 kho chạm core - cầu thường | 27x12 | Tác giả: Nông Duy Tân |
| 01 Phóng 8 - 16 bệ có vòm, 1 kho chạm core | 29x23 | Tác giả: Nông Duy Tân |
| 01 Phóng 8 - 16 bệ có vòm, 1 kho chạm core - cầu thường | 29x23 | Tác giả: Nông Duy Tân |
| 01 Phóng 9 - 8 bệ dùng dầu sẵn | 21x12 | Tác giả: Nông Duy Tân |
| 01 Phóng 9 - 8 bệ dùng dầu sẵn - cầu thường | 23x12 | Tác giả: Nông Duy Tân |
| 01 Phóng 9B - 8 bệ dùng dầu sẵn, chân 5 ô ở góc | 21x21 | Tác giả: Nông Duy Tân |
| 01 Phóng 10 - 16 bệ dùng dầu sẵn | 21x24 | Tác giả: Nông Duy Tân |
| 01 Phóng 11 - 4 bệ dùng dầu sẵn | 13x12 | Tác giả: Nông Duy Tân |
| 01 Phóng 11 - 4 bệ dùng dầu sẵn - cầu thường | 14x12 | Tác giả: Nông Duy Tân |
| 01 Phóng 11B - 4 bệ dùng dầu sẵn, chân 3 ô ở góc | 13x22 | Tác giả: Nông Duy Tân |
| 01 Phóng 12 - Trạm gửi lớn, kho ở góc | 7x10 | Tác giả: Nông Duy Tân |
| 01 Phóng 12B - Trạm gửi ghép góc core đã kín kho | 11x10 | Tác giả: Nông Duy Tân |
| 01 Phóng 12C - Trạm gửi chân 2 ô ở góc | 7x8 | Tác giả: Nông Duy Tân |
| 01 Phóng 12D - Trạm gửi chân 1 ô ở góc | 7x9 | Tác giả: Nông Duy Tân |
| 01 Phóng 12E - Trạm gửi chân 5 ô ở góc, đứng cách core | 8x14 | Tác giả: Nông Duy Tân |
| 01 Phóng 12F - Trạm gửi dọc, rộng 3 ô | 3x11 | Tác giả: Nông Duy Tân |
| 01 Phóng 12G - Trạm gửi chân 3 ô ở góc, đứng cách core | 5x14 | Tác giả: Nông Duy Tân |
| 01 Phóng 13 - 16 bệ có vòm, đặt xa core | 29x29 | Tác giả: Nông Duy Tân |
| 01 Phóng 14 - 8 bệ có vòm, đặt xa core | 27x15 | Tác giả: Nông Duy Tân |
| 01 Phóng 15 - 4 bệ có vòm, đặt xa core | 11x12 | Tác giả: Nông Duy Tân |
| 01 Phóng 16 - 4 bệ có vòm, chỉ chạm core 3 ô | 11x20 | Tác giả: Nông Duy Tân |
| 01 Phóng 17 - 8 bệ có vòm, chỉ chạm core 5 ô | 27x22 | Tác giả: Nông Duy Tân |
| 01 Phóng 17B - 8 bệ có vòm, chân 5 ô ở góc | 27x22 | Tác giả: Nông Duy Tân |
| 01 Phóng 18 - Đầu chống kẹt băng chuyền, cho kho xa core | 5x3 | Tác giả: Nông Duy Tân |
| 01 Phóng 18B - Trạm gửi nhiều món bằng băng chuyền | 7x3 | Tác giả: Nông Duy Tân |
| 01 Phóng 18C - Đầu chống kẹt 3 đường, cho kho xa core | 7x4 | Tác giả: Nông Duy Tân |
| 01 Phóng 18D - Trạm gửi nhanh có vòm, 3 băng chuyền | 10x6 | Tác giả: Nông Duy Tân |
| 01 Phóng 18E - Cửa kho tự đốt hàng dư, hàng từ mỏ tới | 3x2 | Tác giả: Nông Duy Tân |
| 01 Phóng 18F - Cửa kho tự đốt hàng dư, 1 đường nhựa | 2x2 | Tác giả: Nông Duy Tân |
| 01 Phóng 18G - Cửa kho tự đốt hàng dư, 3 đường nhựa | 3x3 | Tác giả: Nông Duy Tân |
| 01 Phóng 18H - Cửa kho tự đốt hàng dư, 2 đường titan | 3x2 | Tác giả: Nông Duy Tân |
| 01 Phóng 18I - Trạm gửi 3 đường, không vòm, không điện | 8x6 | Tác giả: Nông Duy Tân |
| 01 Phóng 18J - Đầu ra core 3 đường, chỉ chọn món đủ hàng | 4x5 | Tác giả: Nông Duy Tân |
| 01 Phóng 18K - Đầu ra core 2 đường, chỉ chọn món đủ hàng | 3x5 | Tác giả: Nông Duy Tân |
| 01 Phóng 18L - Đầu ra core 1 đường, chỉ chọn món đủ hàng | 2x5 | Tác giả: Nông Duy Tân |
| 01 Phóng 18M - Ô báo kho xa đầy, có chọn kênh | 1x2 | Tác giả: Nông Duy Tân |
| 01 Phóng 18N - Đầu ra core 3 đường, nối thẳng kho | 5x4 | Tác giả: Nông Duy Tân |
| 01 Phóng 19 - 4 bệ dùng dầu sẵn, xa core, hàng từ mỏ tới | 13x15 | Tác giả: Nông Duy Tân |
| 01 Phóng 20 - 8 bệ dùng dầu sẵn, xa core, hàng từ mỏ tới | 21x15 | Tác giả: Nông Duy Tân |
| 01 Phóng 21 - 16 bệ dùng dầu sẵn, xa core, hàng từ mỏ tới | 21x27 | Tác giả: Nông Duy Tân |
| 01 Phóng 22 - 4 bệ dùng dầu sẵn, xa core, hàng từ core | 14x16 | Tác giả: Nông Duy Tân |
| 01 Phóng 23 - 8 bệ dùng dầu sẵn, xa core, hàng từ core | 21x16 | Tác giả: Nông Duy Tân |
| 01 Phóng 24 - 16 bệ dùng dầu sẵn, xa core, hàng từ core | 21x28 | Tác giả: Nông Duy Tân |

### 02 Bãi đáp

| Sơ đồ | Cỡ | Ghi chú |
|---|---|---|
| 02 Đáp 1 - 4 bãi tự gọi hàng, kho ở góc | 10x13 | Tác giả: Nông Duy Tân |
| 02 Đáp 1 - 4 bãi tự gọi hàng, kho ở góc - cầu thường | 11x13 | Tác giả: Nông Duy Tân |
| 02 Đáp 2 - 4 bãi tự gọi hàng, kho nhô ra | 10x13 | Tác giả: Nông Duy Tân |
| 02 Đáp 2 - 4 bãi tự gọi hàng, kho nhô ra - cầu thường | 11x14 | Tác giả: Nông Duy Tân |
| 02 Đáp 3 - 4 bãi chung 1 ô lọc | 11x9 | Tác giả: Nông Duy Tân |
| 02 Đáp 4 - 4 bãi chung 1 ô lọc, kho nhô ra | 9x12 | Tác giả: Nông Duy Tân |
| 02 Đáp 5 - 2 bãi dính core | 8x7 | Tác giả: Nông Duy Tân |
| 02 Đáp 6 - 1 bãi dính core | 5x6 | Tác giả: Nông Duy Tân |
| 02 Đáp 7 - 15 bãi đi chiến dịch, tự chiết nước | 28x19 | Cải tiến: Nông Duy Tân |
| 02 Đáp 8 - 4 bãi kèm điện vi sai và nước | 19x12 | Tác giả: Nông Duy Tân |
| 02 Đáp 9 - 2 bãi đặt xa core, bắn hàng về core | 8x7 | Tác giả: Nông Duy Tân |
| 02 Đáp 10 - 4 bãi đặt xa core, bắn hàng về core | 8x11 | Tác giả: Nông Duy Tân |
| 02 Đáp 11 - Trạm nhận ở core, kho ở góc | 6x4 | Tác giả: Nông Duy Tân |

### 03 Điện

| Sơ đồ | Cỡ | Ghi chú |
|---|---|---|
| 03 Điện 1 - 8 máy phát vi sai dính core | 11x19 | Tác giả: Nông Duy Tân |
| 03 Điện 1 - 8 máy phát vi sai dính core - cầu thường | 12x21 | Tác giả: Nông Duy Tân |
| 03 Điện 5 - Chống nổ lò thori | 3x2 | Tác giả: Nông Duy Tân |
| 03 Điện 11 - 8 máy phát vi sai, quân chở hàng (có tường) | 15x18 | Tác giả: Nông Duy Tân |
| 03 Điện 11 - 8 máy phát vi sai, quân chở hàng (có tường) - cầu thường | 15x18 | Tác giả: Nông Duy Tân |
| 03 Điện 18 - 2 máy vi sai gọn, ghép bãi Đáp 4 | 10x9 | Tác giả: Nông Duy Tân |
| 03 Điện 19 - Ắc quy vi sai, không hòa lưới | 12x11 | Tác giả: Nông Duy Tân |
| 03 Điện 20 - Ắc quy vi sai, quân chở hàng, đặt xa core | 12x12 | Tác giả: Nông Duy Tân |
| 03 Điện 21 - Ắc quy vi sai nhỏ 1.000 điện, quân chở hàng | 11x8 | Tác giả: Nông Duy Tân |
| 03 Điện 22 - Ắc quy vi sai 3.000 điện, quân chở hàng | 16x12 | Tác giả: Nông Duy Tân |
| 03 Điện 23 - 2 máy phát vi sai, đặt xa core | 8x6 | Sưu tầm |
| 03 Điện 24 - Bộ hòa lưới 3 nguồn, có công tắc | 7x16 | Tác giả: Nông Duy Tân |
| 03 Điện 25 - Bộ hòa lưới 1 dàn, có công tắc | 7x8 | Tác giả: Nông Duy Tân |
| 03 Điện 26 - 15 lò có vòm, bảng ngoài, có hòa lưới | 36x26 | Tác giả: Nông Duy Tân |
| 03 Điện 27 - 10 lò có vòm, bản gọn, có hòa lưới | 26x24 | Tác giả: Nông Duy Tân |
| 03 Điện 28 - 3 lò có vòm, bản gọn, có hòa lưới | 18x15 | Tác giả: Nông Duy Tân |
| 03 Điện 29 - 1 lò có vòm, bản gọn, có hòa lưới | 14x11 | Tác giả: Nông Duy Tân |
| 03 Điện 30 - 3 lò có vòm, dính core, có hòa lưới | 17x25 | Tác giả: Nông Duy Tân |
| 03 Điện 31 - 1 lò có vòm, dính core, có hòa lưới | 14x16 | Tác giả: Nông Duy Tân |
| 03 Điện 32 - 1 lò có vòm, 1 bãi đáp, có hòa lưới | 17x17 | Tác giả: Nông Duy Tân |
| 03 Điện 33 - Ruộng bào tử phát điện, rất nhỏ | 5x13 | Sưu tầm |
| 03 Điện 34 - Ruộng bào tử phát điện, dải hẹp | 6x22 | Sưu tầm |
| 03 Điện 35 - Ruộng bào tử phát điện, vừa | 10x13 | Sưu tầm |
| 03 Điện 36 - Ruộng bào tử phát điện, lớn | 12x23 | Sưu tầm |
| 03 Điện 37 - Ruộng bào tử phát điện, siêu lớn | 20x13 | Sưu tầm |

### 04 Lính cấp 5

| Sơ đồ | Cỡ | Ghi chú |
|---|---|---|
| 04 Lính 1 - T5 bộ binh trọn bộ | 27x22 | Tác giả: Nông Duy Tân |
| 04 Lính 1 - T5 bộ binh trọn bộ - cầu thường | 27x22 | Tác giả: Nông Duy Tân |
| 04 Lính 2 - T5 máy bay trọn bộ | 27x22 | Tác giả: Nông Duy Tân |
| 04 Lính 2 - T5 máy bay trọn bộ - cầu thường | 27x22 | Tác giả: Nông Duy Tân |

### 05 Phụ trợ

| Sơ đồ | Cỡ | Ghi chú |
|---|---|---|
| 05 Phụ 1 - Trại bào tử 16 mỗi giây | 25x9 | Tác giả: Nông Duy Tân |
| 05 Phụ 2 - Ép dầu 36 mỗi giây | 5x3 | Tác giả: Nông Duy Tân |
| 05 Phụ 3 - Ép dầu 144 mỗi giây | 9x9 | Tác giả: Nông Duy Tân |
| 05 Phụ 3 - Ép dầu 144 mỗi giây - cầu thường | 11x9 | Tác giả: Nông Duy Tân |
| 05 Phụ 4 - Chất làm lạnh 250 mỗi giây | 9x18 | Tác giả: Nông Duy Tân |
| 05 Phụ 4 - Chất làm lạnh 250 mỗi giây - cầu thường | 9x18 | Tác giả: Nông Duy Tân |
| 05 Phụ 5 - Vòm tăng tốc dính core | 3x6 | Tác giả: Nông Duy Tân |
| 05 Phụ 6 - Kho lớn, đơn vị bay chở hàng | 6x4 | Tác giả: Nông Duy Tân |
| 05 Phụ 7 - Quân đào titan, than, chì | 7x2 | Tác giả: Nông Duy Tân |
| 05 Phụ 8 - Dầu nhỏ trên nền cát | 9x6 | Tác giả: Nông Duy Tân |
| 05 Phụ 9 - Dầu nhỏ, nền nào cũng được | 10x10 | Tác giả: Nông Duy Tân |
| 05 Phụ 10 - 4 máy khoan laser, quân chở về core | 8x8 | Tác giả: Nông Duy Tân |

### 06 Sản xuất

| Sơ đồ | Cỡ | Ghi chú |
|---|---|---|
| 06 01 Than chì, không cần điện | 7x5 | Tác giả: Nông Duy Tân |
| 06 01 Than chì, không cần điện - zin | 7x5 | Tác giả: Nông Duy Tân |
| 06 01B Than chì 3 máy nhỏ, không điện, kho ở góc | 6x6 | Tác giả: Nông Duy Tân |
| 06 01B Than chì 3 máy nhỏ, không điện, kho ở góc - zin | 6x6 | Tác giả: Nông Duy Tân |
| 06 02 Silicon nhỏ | 7x5 | Tác giả: Nông Duy Tân |
| 06 02 Silicon nhỏ - zin | 7x5 | Tác giả: Nông Duy Tân |
| 06 02B Silicon 3 lò nhỏ, kho ở góc | 6x6 | Tác giả: Nông Duy Tân |
| 06 02B Silicon 3 lò nhỏ, kho ở góc - zin | 6x6 | Tác giả: Nông Duy Tân |
| 06 03 Thủy tinh nhỏ | 7x5 | Tác giả: Nông Duy Tân |
| 06 03 Thủy tinh nhỏ - zin | 7x5 | Tác giả: Nông Duy Tân |
| 06 03B Thủy tinh 3 lò, kho ở góc | 6x6 | Tác giả: Nông Duy Tân |
| 06 03B Thủy tinh 3 lò, kho ở góc - zin | 6x6 | Tác giả: Nông Duy Tân |
| 06 04 Nhiệt thạch | 7x5 | Tác giả: Nông Duy Tân |
| 06 04 Nhiệt thạch - zin | 7x5 | Tác giả: Nông Duy Tân |
| 06 04B Nhiệt thạch 3 máy, kho ở góc | 6x6 | Tác giả: Nông Duy Tân |
| 06 04B Nhiệt thạch 3 máy, kho ở góc - zin | 6x6 | Tác giả: Nông Duy Tân |
| 06 05 Chất nổ | 7x5 | Tác giả: Nông Duy Tân |
| 06 05 Chất nổ - zin | 7x5 | Tác giả: Nông Duy Tân |
| 06 05B Chất nổ 3 máy, kho ở góc | 7x6 | Tác giả: Nông Duy Tân |
| 06 05B Chất nổ 3 máy, kho ở góc - zin | 7x6 | Tác giả: Nông Duy Tân |
| 06 06 Nhựa | 7x5 | Tác giả: Nông Duy Tân |
| 06 06 Nhựa - zin | 7x5 | Tác giả: Nông Duy Tân |
| 06 07 Than từ bào tử | 7x5 | Tác giả: Nông Duy Tân |
| 06 07 Than từ bào tử - zin | 7x5 | Tác giả: Nông Duy Tân |
| 06 08 Cát từ phế liệu | 5x5 | Tác giả: Nông Duy Tân |
| 06 08 Cát từ phế liệu - zin | 5x5 | Tác giả: Nông Duy Tân |
| 06 09 Silicon 3 máy lớn | 9x7 | Tác giả: Nông Duy Tân |
| 06 09 Silicon 3 máy lớn - zin | 9x7 | Tác giả: Nông Duy Tân |
| 06 09B Silicon 2 máy lớn, kho ở góc | 6x7 | Tác giả: Nông Duy Tân |
| 06 09B Silicon 2 máy lớn, kho ở góc - zin | 6x7 | Tác giả: Nông Duy Tân |
| 06 10 Than chì 3 máy lớn | 9x8 | Tác giả: Nông Duy Tân |
| 06 10 Than chì 3 máy lớn - zin | 9x8 | Tác giả: Nông Duy Tân |
| 06 10B Than chì 1 máy ép lớn, nhỏ gọn, kho ở góc | 6x6 | Tác giả: Nông Duy Tân |
| 06 10B Than chì 1 máy ép lớn, nhỏ gọn, kho ở góc - zin | 6x6 | Tác giả: Nông Duy Tân |
| 06 11 Hợp kim 3 lò | 9x7 | Tác giả: Nông Duy Tân |
| 06 11 Hợp kim 3 lò - zin | 9x7 | Tác giả: Nông Duy Tân |
| 06 11B Hợp kim 2 lò, kho ở góc | 6x7 | Tác giả: Nông Duy Tân |
| 06 11B Hợp kim 2 lò, kho ở góc - zin | 6x7 | Tác giả: Nông Duy Tân |
| 06 12 Sợi lượng tử 4 máy | 7x7 | Tác giả: Nông Duy Tân |
| 06 12 Sợi lượng tử 4 máy - zin | 7x5 | Tác giả: Nông Duy Tân |
| 06 12B Sợi lượng tử 3 máy, kho ở góc | 8x6 | Tác giả: Nông Duy Tân |
| 06 12B Sợi lượng tử 3 máy, kho ở góc - zin | 8x6 | Tác giả: Nông Duy Tân |
| 06 13 Silicon 7 lò lớn | 13x13 | Sưu tầm |
| 06 13 Silicon 7 lò lớn - zin | 13x11 | Sưu tầm |
| 06 14 Silicon 12 lò nhỏ | 10x11 | Sưu tầm |
| 06 14 Silicon 12 lò nhỏ - zin | 8x11 | Sưu tầm |
| 06 15 Thủy tinh 28 lò | 10x24 | Sưu tầm |
| 06 15 Thủy tinh 28 lò - zin | 9x24 | Sưu tầm |
| 06 16 Hợp kim 6 lò | 9x11 | Sưu tầm |
| 06 16 Hợp kim 6 lò - zin | 9x11 | Sưu tầm |
| 06 17 Hợp kim và sợi lượng tử | 10x9 | Sưu tầm |
| 06 17 Hợp kim và sợi lượng tử - zin | 9x8 | Sưu tầm |
| 06 18 Sợi lượng tử 5 máy | 5x10 | Sưu tầm |
| 06 18 Sợi lượng tử 5 máy - zin | 5x8 | Sưu tầm |
| 06 19 Silicon 3 máy lớn, có tăng tốc | 8x10 | Sưu tầm |
| 06 19 Silicon 3 máy lớn, có tăng tốc - zin | 7x10 | Sưu tầm |
| 06 20 Silicon 7 máy lớn dính core | 13x13 | Sưu tầm |
| 06 20 Silicon 7 máy lớn dính core - zin | 11x13 | Sưu tầm |
| 06 21 Than chì mini 7x9 | 7x9 | Sưu tầm |
| 06 22 Nhựa mini 8x6, tự khoan dầu | 8x6 | Sưu tầm |
| 06 23 Hợp kim 3 lò, sợi lượng tử 3 máy | 9x10 | Sưu tầm |
| 06 23 Hợp kim 3 lò, sợi lượng tử 3 máy - zin | 8x9 | Sưu tầm |
| 06 24 Sợi lượng tử 9 máy | 10x11 | Sưu tầm |
| 06 24 Sợi lượng tử 9 máy - cầu thường | 11x11 | Sưu tầm |
| 06 24 Sợi lượng tử 9 máy - zin | 10x9 | Sưu tầm |
| 06 25 Chất nổ từ than và bào tử | 9x6 | Tác giả: Nông Duy Tân |
| 06 25 Chất nổ từ than và bào tử - zin | 9x6 | Tác giả: Nông Duy Tân |
| 06 26 Chất nổ cỡ lớn 900 mỗi phút | 25x9 | Tác giả: Nông Duy Tân |
| 06 26 Chất nổ cỡ lớn 900 mỗi phút - zin | 25x9 | Tác giả: Nông Duy Tân |
| 06 27 Chất nổ tự túc trên cát thường | 13x16 | Sưu tầm |
| 06 28 Hợp kim 5 lò, có tăng tốc | 11x7 | Sưu tầm |
| 06 28 Hợp kim 5 lò, có tăng tốc - zin | 11x7 | Sưu tầm |
| 06 29 Hợp kim 14 lò có vòm | 15x16 | Sưu tầm |
| 06 29 Hợp kim 14 lò có vòm - zin | 15x16 | Sưu tầm |
| 06 30 Hợp kim 25 lò có vòm | 25x20 | Sưu tầm |
| 06 30 Hợp kim 25 lò có vòm - zin | 25x20 | Sưu tầm |
| 06 31 Silicon 5 lò lớn, tự ngừng | 8x15 | Sưu tầm |
| 06 31 Silicon 5 lò lớn, tự ngừng - zin | 7x15 | Sưu tầm |
| 06 32 Silicon 18 lò lớn có vòm | 31x15 | Sưu tầm |
| 06 32 Silicon 18 lò lớn có vòm - zin | 31x13 | Sưu tầm |
| 06 32B Silicon 18 lò lớn cho core 4x4 | 31x15 | Sưu tầm |
| 06 32B Silicon 18 lò lớn cho core 4x4 - zin | 31x13 | Sưu tầm |
| 06 33 Silicon 3 lò lớn kèm sợi lượng tử | 9x10 | Sưu tầm |
| 06 33 Silicon 3 lò lớn kèm sợi lượng tử - zin | 8x10 | Sưu tầm |
| 06 34 Sợi lượng tử 18 máy có vòm | 13x17 | Sưu tầm |
| 06 34 Sợi lượng tử 18 máy có vòm - zin | 11x17 | Sưu tầm |
| 06 35 Thủy tinh 14 lò | 10x13 | Sưu tầm |
| 06 35 Thủy tinh 14 lò - zin | 8x13 | Sưu tầm |
| 06 36 Thủy tinh nhỏ gọn 7x5 - zin | 7x5 | Sưu tầm |
| 06 36 Thủy tinh nhỏ gọn 8x5 | 8x5 | Sưu tầm |
| 06 37 Than chì 5 máy ép lớn | 12x10 | Sưu tầm |
| 06 37 Than chì 5 máy ép lớn - zin | 12x9 | Sưu tầm |
| 06 37B Than chì 2 máy ép lớn có tăng tốc, kho ở góc | 6x9 | Tác giả: Nông Duy Tân |
| 06 37B Than chì 2 máy ép lớn có tăng tốc, kho ở góc - zin | 6x9 | Tác giả: Nông Duy Tân |
| 06 38 Than chì 18 máy ép lớn | 18x22 | Sưu tầm |
| 06 38 Than chì 18 máy ép lớn - zin | 16x22 | Sưu tầm |
| 06 39 Nhiệt thạch 36 máy | 15x20 | Sưu tầm |
| 06 39 Nhiệt thạch 36 máy - zin | 13x20 | Sưu tầm |
| 06 40 Chất nổ 16 máy, tự trồng bào tử, đặt giữa core | 29x20 | Cải tiến: Nông Duy Tân |
| 06 40 Chất nổ 16 máy, tự trồng bào tử, đặt giữa core - zin | 29x20 | Cải tiến: Nông Duy Tân |
| 06 40B Chất nổ 8 máy, bản nhỏ bằng nửa | 16x20 | Cải tiến: Nông Duy Tân |
| 06 40B Chất nổ 8 máy, bản nhỏ bằng nửa - zin | 14x20 | Cải tiến: Nông Duy Tân |
| 06 40C Chất nổ cỡ nhỏ nhất 14x14 | 14x14 | Cải tiến: Nông Duy Tân |
| 06 40C Chất nổ cỡ nhỏ nhất 14x14 - zin | 14x14 | Cải tiến: Nông Duy Tân |
| 06 41 Cát từ phế liệu 19 máy | 8x10 | Sưu tầm |
| 06 41 Cát từ phế liệu 19 máy - zin | 8x10 | Sưu tầm |
| 06 42 3 trong 1: hợp kim, thủy tinh, sợi | 11x10 | Sưu tầm |
| 06 42 3 trong 1: hợp kim, thủy tinh, sợi - zin | 11x9 | Sưu tầm |
| 06 43 Silicon 7 lò nhỏ, ít điện | 8x9 | Sưu tầm |
| 06 43 Silicon 7 lò nhỏ, ít điện - zin | 8x9 | Sưu tầm |
| 06 44 Silicon lớn trên cát đen | 12x22 | Sưu tầm |
| 06 44 Silicon lớn trên cát đen - cầu thường | 13x22 | Sưu tầm |
| 06 44 Silicon lớn trên cát đen - zin | 13x22 | Sưu tầm |
| 06 45 Silicon cực lớn trên cát đen, 4 cụm quanh core | 49x49 | Sưu tầm |
| 06 45 Silicon cực lớn trên cát đen, 4 cụm quanh core - zin | 49x49 | Sưu tầm |
| 06 46 Silicon 8 lò lớn, tự làm nhiệt thạch | 21x9 | Tác giả: Nông Duy Tân |
| 06 46 Silicon 8 lò lớn, tự làm nhiệt thạch - zin | 21x9 | Tác giả: Nông Duy Tân |
| 06 47 Silicon 6 lò nhỏ trên cát đen, không cần core cấp | 12x12 | Sưu tầm |
| 06 48 Than 11 máy trên cát đen | 13x11 | Sưu tầm |
| 06 49 Than 8 máy trên cát đen, gọn 10x10 | 10x10 | Sưu tầm |
| 06 50 Than chì trên cát đen | 18x12 | Sưu tầm |
| 06 51 Thủy tinh tự đào cát, 6 lò | 12x17 | Sưu tầm |
| 06 51 Thủy tinh tự đào cát, 6 lò - zin | 12x17 | Sưu tầm |
| 06 52 Nhựa nhỏ gọn trên cát đen | 12x12 | Sưu tầm |
| 06 52 Nhựa nhỏ gọn trên cát đen - zin | 12x10 | Sưu tầm |
| 06 53 Nhựa có vòm, tự ép dầu | 21x19 | Sưu tầm |
| 06 53 Nhựa có vòm, tự ép dầu - zin | 19x19 | Sưu tầm |
| 06 54 Nhựa cực lớn trên cát đen | 29x35 | Sưu tầm |
| 06 54 Nhựa cực lớn trên cát đen - zin | 29x35 | Sưu tầm |
| 06 55 Silicon 3 lò lớn, siêu gọn 7x10 | 7x10 | Sưu tầm |
| 06 55 Silicon 3 lò lớn, siêu gọn 7x10 - zin | 7x10 | Sưu tầm |
| 06 56 Silicon 13 lò nhỏ, ít điện | 11x11 | Sưu tầm |
| 06 56 Silicon 13 lò nhỏ, ít điện - zin | 11x10 | Sưu tầm |
| 06 57 Than chì 9 máy ép lớn, 4.400 mỗi phút | 14x14 | Sưu tầm |
| 06 57 Than chì 9 máy ép lớn, 4.400 mỗi phút - zin | 14x12 | Sưu tầm |
| 06 58 Thủy tinh 10 lò, tự đào cát | 10x13 | Sưu tầm |
| 06 58 Thủy tinh 10 lò, tự đào cát - zin | 10x13 | Sưu tầm |
| 06 59 Thủy tinh 38 lò, cực lớn | 19x19 | Sưu tầm |
| 06 59 Thủy tinh 38 lò, cực lớn - zin | 17x19 | Sưu tầm |
| 06 60 Sợi lượng tử 9 máy, tự đào cát | 14x13 | Sưu tầm |
| 06 60 Sợi lượng tử 9 máy, tự đào cát - zin | 14x13 | Sưu tầm |
| 06 61 Sợi lượng tử 4 máy, siêu gọn 7x5 | 7x5 | Sưu tầm |
| 06 61 Sợi lượng tử 4 máy, siêu gọn 7x5 - zin | 7x5 | Sưu tầm |
| 06 62 Hợp kim, tự nấu silicon trên cát đen | 11x13 | Sưu tầm |
| 06 62 Hợp kim, tự nấu silicon trên cát đen - zin | 11x13 | Sưu tầm |
| 06 63 Hợp kim gọn 7x11 - zin | 7x11 | Sưu tầm |
| 06 63 Hợp kim gọn 8x11 | 8x11 | Sưu tầm |
| 06 64 Nhiệt thạch 9 máy, gọn 7x8 - zin | 7x8 | Sưu tầm |
| 06 64 Nhiệt thạch 9 máy, gọn 7x10 | 7x10 | Sưu tầm |
| 06 65 Nhiệt thạch có tăng tốc, 1.300 mỗi phút | 13x8 | Sưu tầm |
| 06 65 Nhiệt thạch có tăng tốc, 1.300 mỗi phút - zin | 13x8 | Sưu tầm |
| 06 66 Than cực lớn trên cát đen, 4.000 mỗi phút | 20x17 | Sưu tầm |
| 06 67 Nhựa 6 máy trên cát đen | 16x9 | Sưu tầm |
| 06 67 Nhựa 6 máy trên cát đen - zin | 16x9 | Sưu tầm |
| 06 68 Phân rã phế liệu ra titan, thori | 10x19 | Sưu tầm |
| 06 68 Phân rã phế liệu ra titan, thori - zin | 9x19 | Sưu tầm |
| 06 69 Khoan cát 15 máy có vòm | 19x18 | Sưu tầm |
| 06 70 Khoan cát 2.300 mỗi phút, 9x10 | 9x10 | Sưu tầm |
| 06 71 Silicon lớn trên cát thường, dễ ghép | 23x15 | Sưu tầm |
| 06 71B Silicon lớn trên cát thường, đặt rời, xếp chồng | 23x13 | Sưu tầm |
| 06 72 Nhiệt thạch tự túc trên cát thường | 11x11 | Sưu tầm |
| 06 73 Chất nổ mini, dải mỏng 15x5 | 15x5 | Sưu tầm |
| 06 74 Silicon mini 7x8 | 7x8 | Sưu tầm |
| 06 75 Silicon mini 13x9, 2.400 mỗi phút | 13x9 | Sưu tầm |
| 06 76 Thủy tinh mini 3x3 | 3x3 | Sưu tầm |
| 06 77 Thủy tinh mini 6x5 | 6x5 | Sưu tầm |
| 06 78 Thủy tinh mini 6x7 | 6x7 | Sưu tầm |
| 06 79 Hợp kim mini 3x4, 1 lò | 3x4 | Sưu tầm |
| 06 80 Hợp kim mini 7x8 | 7x8 | Sưu tầm |
| 06 81 Sợi lượng tử mini 7x6 | 7x6 | Sưu tầm |
| 06 82 Sợi lượng tử 8x7, có tăng tốc | 8x7 | Sưu tầm |
| 06 83 Nhiệt thạch mini 7x8 | 7x8 | Sưu tầm |
| 06 84 Cát từ phế liệu, dải mỏng 2x10 | 2x10 | Sưu tầm |
| 06 85 Than chì lớn trên cát, xa core | 18x27 | Sưu tầm |
| 06 85W Than chì lớn trên cát, wireless | 18x27 | Sưu tầm |
| 06 86 Thủy tinh lớn trên cát, xa core | 15x16 | Sưu tầm |
| 06 86W Thủy tinh lớn trên cát, wireless | 10x14 | Sưu tầm |
| 06 87 Nhựa lớn trên cát, xa core | 29x13 | Sưu tầm |
| 06 87W Nhựa lớn trên cát, wireless | 29x13 | Sưu tầm |
| 06 88 Silicon lớn trên cát, xa core | 26x16 | Sưu tầm |
| 06 88W Silicon lớn trên cát, wireless | 26x17 | Sưu tầm |
| 06 89 Sợi lượng tử trên cát, xa core | 19x16 | Sưu tầm |
| 06 89W Sợi lượng tử lớn trên cát, wireless | 16x12 | Sưu tầm |
| 06 90 Than chì nhỡ trên cát, xa core | 18x15 | Sưu tầm |
| 06 90W Than chì nhỡ trên cát, wireless | 18x15 | Sưu tầm |
| 06 91 Silicon nhỡ trên cát, xa core | 12x15 | Sưu tầm |
| 06 91W Silicon nhỡ trên cát, wireless | 12x14 | Sưu tầm |
| 06 92 Than nhỡ trên cát, xa core | 13x14 | Sưu tầm |
| 06 92W Than nhỡ trên cát, wireless | 13x14 | Sưu tầm |
| 06 93 Thủy tinh nhỡ trên cát, xa core | 13x20 | Sưu tầm |
| 06 93W Thủy tinh nhỡ trên cát, wireless | 12x17 | Sưu tầm |
| 06 94 Nhựa nhỡ trên cát, xa core | 12x16 | Sưu tầm |
| 06 94W Nhựa nhỡ trên cát, wireless | 12x12 | Sưu tầm |
| 06 95 Nhiệt thạch nhỡ trên cát, xa core | 11x13 | Sưu tầm |
| 06 95W Nhiệt thạch nhỡ trên cát, wireless | 11x13 | Sưu tầm |
| 06 96 Chất nổ nhỡ trên cát, xa core | 16x16 | Sưu tầm |
| 06 96W Chất nổ nhỡ trên cát, wireless | 15x16 | Sưu tầm |
| 06 97 Hợp kim nhỡ trên cát, xa core | 18x16 | Sưu tầm |
| 06 97W Hợp kim nhỡ trên cát, wireless | 11x14 | Sưu tầm |
| 06 98 Cát lớn, xa core | 9x13 | Sưu tầm |
| 06 98W Cát lớn, wireless | 9x12 | Sưu tầm |
| 06 99 Nhiệt thạch lớn trên cát, xa core | 11x23 | Sưu tầm |
| 06 99W Nhiệt thạch lớn trên cát, wireless | 11x23 | Sưu tầm |
| 06 100 Chất nổ lớn trên cát, xa core | 29x16 | Sưu tầm |
| 06 100W Chất nổ lớn trên cát, wireless | 27x16 | Sưu tầm |
| 06 101 Hợp kim 3 lò, không kho | 4x11 | Tác giả: Nông Duy Tân |
| 06 102 Hợp kim 2 lò, không kho | 4x8 | Tác giả: Nông Duy Tân |
| 06 103 Hợp kim 1 lò, không kho | 4x5 | Tác giả: Nông Duy Tân |
| 06 104 Silicon 3 lò lớn, không kho | 4x11 | Tác giả: Nông Duy Tân |
| 06 105 Silicon 2 lò lớn, không kho | 4x8 | Tác giả: Nông Duy Tân |
| 06 106 Silicon 3 lò nhỏ, không kho | 3x9 | Tác giả: Nông Duy Tân |
| 06 107 Silicon 2 lò nhỏ, không kho | 3x6 | Tác giả: Nông Duy Tân |
| 06 108 Thủy tinh 3 lò, không kho | 3x9 | Tác giả: Nông Duy Tân |
| 06 109 Thủy tinh 2 lò, không kho | 3x6 | Tác giả: Nông Duy Tân |
| 06 110 Sợi lượng tử 3 máy, không kho | 3x9 | Tác giả: Nông Duy Tân |
| 06 111 Sợi lượng tử 2 máy, không kho | 3x6 | Tác giả: Nông Duy Tân |
| 06 112 Nhiệt thạch 3 máy, không kho | 3x9 | Tác giả: Nông Duy Tân |
| 06 113 Nhiệt thạch 2 máy, không kho | 3x6 | Tác giả: Nông Duy Tân |
| 06 114 Chất nổ 3 máy, không kho | 3x9 | Tác giả: Nông Duy Tân |
| 06 115 Chất nổ 2 máy, không kho | 3x6 | Tác giả: Nông Duy Tân |
| 06 116 Than chì 3 máy ép, không kho | 3x9 | Tác giả: Nông Duy Tân |
| 06 117 Than chì 2 máy ép, không kho | 3x6 | Tác giả: Nông Duy Tân |
| 06 118 Nhựa 2 máy, tự ép dầu, không kho | 4x6 | Tác giả: Nông Duy Tân |
| 06 119 Hợp kim 6 lò, không kho | 12x9 | Tác giả: Nông Duy Tân |
| 06 120 Hợp kim 4 lò, không kho | 8x9 | Tác giả: Nông Duy Tân |
| 06 121 Silicon 6 lò lớn, không kho | 12x11 | Tác giả: Nông Duy Tân |
| 06 122 Silicon 8 lò nhỏ, không kho | 12x8 | Tác giả: Nông Duy Tân |
| 06 123 Thủy tinh 8 lò, không kho | 12x8 | Tác giả: Nông Duy Tân |
| 06 124 Thủy tinh 6 lò, không kho | 9x7 | Tác giả: Nông Duy Tân |
| 06 125 Sợi lượng tử 6 máy, không kho | 9x7 | Tác giả: Nông Duy Tân |
| 06 126 Nhiệt thạch 8 máy, không kho | 12x7 | Tác giả: Nông Duy Tân |
| 06 127 Chất nổ 8 máy, không kho | 12x7 | Tác giả: Nông Duy Tân |
| 06 128 Than chì 10 máy ép, không kho | 15x7 | Tác giả: Nông Duy Tân |
| 06 129 Nhựa 8 máy, tự ép dầu, không kho | 12x11 | Tác giả: Nông Duy Tân |
| 06 130 Nhựa 4 máy, tự ép dầu, không kho | 6x11 | Tác giả: Nông Duy Tân |
| 06 131 Ruộng bào tử trên hồ tím, cỡ nhỏ | 5x14 | Tác giả: Nông Duy Tân |
| 06 132 Ruộng bào tử trên hồ tím, cỡ vừa | 10x15 | Tác giả: Nông Duy Tân |
| 06 133 Ruộng bào tử trên hồ tím, cỡ lớn | 10x20 | Tác giả: Nông Duy Tân |
| 06 134 Ruộng bào tử trên hồ tím, cỡ rất lớn | 15x23 | Tác giả: Nông Duy Tân |
| 06 135 Ruộng bào tử trên hồ tím, cỡ siêu lớn | 20x23 | Tác giả: Nông Duy Tân |
| 06 136 Ruộng bào tử xa core, 1 đường băng chuyền | 10x17 | Tác giả: Nông Duy Tân |
| 06 137 Ruộng bào tử xa core, 2 đường băng chuyền | 20x17 | Tác giả: Nông Duy Tân |
| 06 138 Ruộng bào tử xa core, wireless, cỡ vừa | 10x18 | Tác giả: Nông Duy Tân |
| 06 139 Ruộng bào tử xa core, wireless, cỡ lớn | 10x23 | Tác giả: Nông Duy Tân |
| 06 140 Ruộng bào tử xa core, wireless, cỡ rất lớn | 15x26 | Tác giả: Nông Duy Tân |
| 06 141 Ruộng bào tử xa core, wireless, cỡ siêu lớn | 20x26 | Tác giả: Nông Duy Tân |
| 06 142 Ruộng bào tử xa core, 4 đường, siêu lớn | 40x19 | Tác giả: Nông Duy Tân |
| 06 143 Đầu game: Silicon 6 lò nhỏ, 540 mỗi phút | 7x10 | Sưu tầm |
| 06 144 Đầu game: Silicon 8 lò nhỏ, 660 mỗi phút | 7x11 | Sưu tầm |
| 06 145 Đầu game: Than chì 4 máy, 160 mỗi phút | 5x5 | Sưu tầm |
| 06 146 Đầu game: Thủy tinh 5 lò, 600 mỗi phút | 5x8 | Sưu tầm |
| 06 147 Chất nổ cực lớn trên cát, chỉ cần chì, không kho | 30x32 | Sưu tầm |
| 06 148 Chất nổ lớn trên cát, chỉ cần chì, không kho | 29x16 | Sưu tầm |
| 06 149 Hợp kim 4 lò, wireless, đặt đâu cũng được | 6x8 | Sưu tầm |
| 06 150 Silicon cực lớn trên cát, xa core, băng chuyền | 25x24 | Sưu tầm |
| 06 151 Chất nổ lớn trên cát, xa core, băng chuyền | 29x16 | Sưu tầm |
| 06 151B Trạm ở core cho số 151 | 9x4 | Tác giả: Nông Duy Tân |

### 07 Quân

| Sơ đồ | Cỡ | Ghi chú |
|---|---|---|
| 07 01 T5 từ đầu đến cuối | 25x20 | Sưu tầm |
| 07 01 T5 từ đầu đến cuối - zin | 25x18 | Sưu tầm |
| 07 02 T3 liên tục | 19x19 | Sưu tầm |
| 07 02 T3 liên tục - zin | 17x17 | Sưu tầm |
| 07 03 Làm Poly | 8x9 | Sưu tầm |
| 07 03 Làm Poly - zin | 7x8 | Sưu tầm |
| 07 04 T5 lấy hàng từ core | 20x26 | Sưu tầm |
| 07 04 T5 lấy hàng từ core - zin | 18x26 | Sưu tầm |
| 07 05 T4 lấy hàng từ core | 13x18 | Sưu tầm |
| 07 05 T4 lấy hàng từ core - zin | 11x18 | Sưu tầm |
| 07 06 Làm Mega | 11x9 | Sưu tầm |
| 07 06 Làm Mega - zin | 10x9 | Sưu tầm |
| 07 07 Làm Zenith | 9x13 | Sưu tầm |
| 07 07 Làm Zenith - zin | 8x13 | Sưu tầm |
| 07 08 Dagger số lượng lớn | 9x27 | Sưu tầm |
| 07 08 Dagger số lượng lớn - zin | 8x27 | Sưu tầm |
| 07 09 Atrax kèm silicon | 12x18 | Sưu tầm |
| 07 09 Atrax kèm silicon - cầu thường | 13x18 | Sưu tầm |
| 07 09 Atrax kèm silicon - zin | 12x18 | Sưu tầm |
| 07 10 Poly và Mono loại nhỏ | 10x10 | Sưu tầm |
| 07 10 Poly và Mono loại nhỏ - zin | 7x10 | Sưu tầm |
| 07 10B Poly và Mono loại nhỏ, kho ở góc | 12x12 | Sưu tầm |
| 07 10B Poly và Mono loại nhỏ, kho ở góc - zin | 9x12 | Sưu tầm |
| 07 11 Zenith và Mega, đặt xa core | 10x11 | Sưu tầm |
| 07 12 Flare, Horizon, Mono, Poly, đặt xa core | 8x9 | Sưu tầm |
| 07 13 Flare và Mono, đặt xa core | 7x6 | Sưu tầm |
| 07 14 Mega, đặt xa core, ít điện | 8x11 | Sưu tầm |
| 07 15 Zenith cực nhanh, 6 dây chuyền | 27x25 | Sưu tầm |
| 07 15 Zenith cực nhanh, 6 dây chuyền - zin | 27x25 | Sưu tầm |
| 07 15B Zenith cực nhanh, nửa dàn, kho ở góc | 16x25 | Sưu tầm |
| 07 15B Zenith cực nhanh, nửa dàn, kho ở góc - zin | 16x25 | Sưu tầm |
| 07 16 Zenith nhanh, 3 dây chuyền | 19x18 | Sưu tầm |
| 07 16 Zenith nhanh, 3 dây chuyền - zin | 19x18 | Sưu tầm |
| 07 16B Zenith nhanh, 3 dây chuyền, kho ở góc | 21x18 | Sưu tầm |
| 07 16B Zenith nhanh, 3 dây chuyền, kho ở góc - zin | 21x18 | Sưu tầm |
| 07 17 Dagger trên cát đen, 6 xưởng | 10x14 | Sưu tầm |
| 07 17 Dagger trên cát đen, 6 xưởng - zin | 10x13 | Sưu tầm |
| 07 17B Dagger trên cát đen, 6 xưởng, kho ở góc | 13x14 | Sưu tầm |
| 07 17B Dagger trên cát đen, 6 xưởng, kho ở góc - zin | 13x13 | Sưu tầm |
| 07 18 Horizon trên cát đen, không cần core cấp | 9x12 | Sưu tầm |
| 07 19 Flare trên cát đen, 9 xưởng | 16x20 | Sưu tầm |
| 07 20 Crawler trên cát đen, 6 xưởng | 18x10 | Sưu tầm |
| 07 20 Crawler trên cát đen, 6 xưởng - zin | 18x9 | Sưu tầm |
| 07 20B Crawler trên cát đen, 6 xưởng, kho ở góc | 21x10 | Sưu tầm |
| 07 20B Crawler trên cát đen, 6 xưởng, kho ở góc - zin | 21x9 | Sưu tầm |
| 07 21 Mono, 7 xưởng | 9x14 | Sưu tầm |
| 07 21 Mono, 7 xưởng - zin | 6x14 | Sưu tầm |
| 07 22 Poly nhanh, gọn 6x9 - zin | 6x9 | Sưu tầm |
| 07 22 Poly nhanh, gọn 7x9 | 7x9 | Sưu tầm |
| 07 22B Poly nhanh, gọn, kho ở góc | 8x11 | Sưu tầm |
| 07 22B Poly nhanh, gọn, kho ở góc - zin | 7x11 | Sưu tầm |
| 07 23 Quasar | 13x10 | Sưu tầm |
| 07 23 Quasar - zin | 13x9 | Sưu tầm |
| 07 23B Quasar, kho ở góc | 15x12 | Sưu tầm |
| 07 23B Quasar, kho ở góc - zin | 15x11 | Sưu tầm |
| 07 24 Fortress, gọn 5x15 - zin | 5x15 | Sưu tầm |
| 07 24 Fortress, gọn 8x15 | 8x15 | Sưu tầm |
| 07 25 Zenith mini 7x9 - zin | 7x9 | Sưu tầm |
| 07 25 Zenith mini 8x9 | 8x9 | Sưu tầm |
| 07 25B Zenith mini, kho ở góc | 10x11 | Sưu tầm |
| 07 25B Zenith mini, kho ở góc - zin | 9x11 | Sưu tầm |
| 07 26 Poly mini 9x6 - zin | 9x6 | Sưu tầm |
| 07 26 Poly mini 9x7 | 9x7 | Sưu tầm |
| 07 26B Poly mini, kho ở góc | 9x10 | Sưu tầm |
| 07 26B Poly mini, kho ở góc - zin | 9x9 | Sưu tầm |
| 07 27 Atrax mini 7x9 - zin | 7x9 | Sưu tầm |
| 07 27 Atrax mini 8x9 | 8x9 | Sưu tầm |
| 07 27B Atrax mini, kho ở góc | 10x10 | Sưu tầm |
| 07 27B Atrax mini, kho ở góc - zin | 9x10 | Sưu tầm |
| 07 28 Tàu T2 Minke, đặt trên nước | 10x7 | Sưu tầm |
| 07 29 Tàu T3 Bryde có vòm, đặt trên nước | 9x11 | Sưu tầm |

### 08 Điện dính core và điện tự túc

| Sơ đồ | Cỡ | Ghi chú |
|---|---|---|
| 08 Điện 6 - 6 lò động lực, 1 bãi đáp | 19x18 | Sưu tầm |
| 08 Điện 7 - 3 lò động lực lấy hàng từ core | 22x14 | Sưu tầm |
| 08 Điện 8 - 10 máy phát vi sai dính core | 16x16 | Sưu tầm |
| 08 Điện 9 - 20 máy phát vi sai có vòm | 27x16 | Sưu tầm |
| 08 Điện 10 - 6 lò động lực dính core | 19x26 | Sưu tầm |
| 08 Điện 11 - 6 máy phát vi sai dính core | 15x12 | Sưu tầm |
| 08 Điện 12 - 2 máy phát vi sai, siêu gọn 7x9 | 7x9 | Sưu tầm |
| 08 Điện 13 - 12 máy phát vi sai dính core | 23x15 | Sưu tầm |
| 08 Điện 14 - 10 máy hơi nước tự túc | 12x12 | Sưu tầm |
| 08 Điện 15 - 40 máy hơi nước tự túc | 25x24 | Sưu tầm |
| 08 Đáp 7 - 15 bãi đáp dính core | 19x18 | Sưu tầm |

### 09 Phòng thủ

| Sơ đồ | Cỡ | Ghi chú |
|---|---|---|
| 09 Thủ 1 - Pháo dính core, hợp kim và sợi lượng tử | 12x10 | Tác giả: Nông Duy Tân |
| 09 Thủ 2 - 4 pháo Ripple | 8x7 | Sưu tầm |
| 09 Thủ 3 - 4 pháo Cyclone | 6x9 | Sưu tầm |
| 09 Thủ 4 - 4 pháo Salvo | 6x5 | Sưu tầm |
| 09 Thủ 5 - 3 pháo Spectre | 8x9 | Sưu tầm |
| 09 Thủ 6 - 1 pháo Foreshadow | 4x8 | Sưu tầm |
| 09 Thủ 7 - 2 Cyclone, 1 Tsunami | 10x5 | Sưu tầm |
| 09 Thủ 8 - 8 pháo Foreshadow dính core | 11x29 | Sưu tầm |
| 09 Thủ 9 - 4 Foreshadow, 16 Swarmer | 24x12 | Sưu tầm |
| 09 Thủ 10 - Chốt hỗn hợp 23 pháo | 31x13 | Sưu tầm |
| 09 Thủ 11 - 4 pháo Spectre có khiên | 16x16 | Sưu tầm |
| 09 Thủ 11B - Máy gửi đạn thori cho Thủ 11 | 4x4 | Tác giả: Nông Duy Tân |
| 09 Thủ 12 - 3 Cyclone, quân nào cũng tiếp đạn được | 9x7 | Sưu tầm |
| 09 Thủ 13 - 2 Cyclone gọn 9x6 | 9x6 | Sưu tầm |
| 09 Thủ 14 - Pháo đài quanh Core Nucleus | 32x32 | Sưu tầm |
| 09 Thủ 15 - 4 Swarmer gọn, đặt đâu cũng được | 6x6 | Sưu tầm |
| 09 Thủ 16 - Meltdown tự lo điện nước | 10x15 | Sưu tầm |
| 09 Thủ 17 - 5 Hail, chống bộ binh lúc đầu | 4x3 | Sưu tầm |
| 09 Thủ 18 - 4 Cyclone có vòm, quân bay tiếp đạn | 7x9 | Sưu tầm |
| 09 Thủ 19 - 5 Swarmer, 1 Tsunami, quân bay tiếp đạn | 7x10 | Sưu tầm |
| 09 Thủ 20 - 11 Swarmer, 2 Tsunami, quân bay tiếp đạn | 8x15 | Sưu tầm |

### 10 Tiện ích

| Sơ đồ | Cỡ | Ghi chú |
|---|---|---|
| 10 Tiện ích 1 - Vòm do đơn vị bay tiếp hàng | 4x3 | Sưu tầm |
| 10 Tiện ích 2 - Mạng Poly về core | 3x2 | Sưu tầm |
| 10 Tiện ích 3 - Bảng theo dõi core | 10x17 | Sưu tầm |
| 10 Tiện ích 4 - Một bộ xử lý nuôi cả cụm máy | 3x2 | Sưu tầm |
| 10 Tiện ích 5 - Gỡ khóa và đếm quân chở hàng | 2x2 | Tác giả: Nông Duy Tân |
| 10 Tiện ích 6 - Bảng điện của lưới | 6x7 | Sưu tầm |
| 10 Tiện ích 7 - Vòm quân tự tiếp hàng, tự chọn quân | 4x3 | Sưu tầm |
| 10 Tiện ích 8 - Lá chắn tự bật khi có địch | 4x3 | Tác giả: Nông Duy Tân |
| 10 Tiện ích 9 - Bộ canh cho lá chắn có sẵn | 2x2 | Tác giả: Nông Duy Tân |
| 10 Tiện ích 10 - Trạm sửa quân 4 pháo sửa | 5x5 | Sưu tầm |

### 11 Core lúc phóng

| Sơ đồ | Cỡ | Ghi chú |
|---|---|---|
| 11 01 Nucleus: Quasar, Pulsar, Poly, Mega | 15x15 | Sưu tầm |
| 11 02 Nucleus: Mega, Poly, Mono, 2 Spectre | 15x15 | Sưu tầm |
| 11 03 Nucleus: Spiroct và Poly | 15x15 | Sưu tầm |
| 11 04 Nucleus: Zenith, dư 20.000 điện | 15x15 | Sưu tầm |
| 11 05 Nucleus: Quasar, dư 15.000 điện | 15x15 | Sưu tầm |
| 11 06 Nucleus: Quad (T4) | 15x15 | Sưu tầm |
| 11 07 Nucleus: Poly, Mega, 3 Swarmer có khiên | 15x15 | Sưu tầm |
| 11 07 Nucleus: Poly, Mega, 3 Swarmer có khiên - cầu thường | 16x16 | Sưu tầm |
| 11 08 Nucleus: chốt thủ 4 Spectre, 3 Foreshadow | 15x15 | Sưu tầm |
| 11 09 Foundation 14x14: đủ quân cấp 1, 2 | 14x14 | Sưu tầm |
| 11 10 Foundation 7x11: Mono và Poly | 7x11 | Sưu tầm |
| 11 11 Foundation 8x7: Poly, rẻ nhất | 8x7 | Sưu tầm |
| 11 12 Shard 11x12: Mono, thủy tinh, 1 Salvo | 11x12 | Sưu tầm |
