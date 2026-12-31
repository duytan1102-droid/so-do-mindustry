# Mod NDT, bản 2.53

439 sơ đồ Serpulo, hướng dẫn tiếng Việt nằm trong từng sơ đồ. Bản này gộp mọi thay đổi từ 2.21 đến 2.53.

## Mới
- **Bệ phóng đặt xa core.** Phóng 13 là dàn 16 bệ có vòm, đặt đâu cũng được, cách trạm gửi tối đa 55 ô, khoảng 7.000 hàng/phút khi kho đã đầy.
- **Bốn trạm gửi cho Phóng 13**, chọn theo chỗ trống quanh core:
  - Phóng 12: core còn góc trống, kho 3x3 chạm 1 ô là đủ.
  - Phóng 12B: core đã kín kho 3x3, đặt trùng lên 2 kho có sẵn.
  - Phóng 12C: còn khe 2 ô, khoảng 2.000 đến 2.600 hàng/phút.
  - Phóng 12D: còn khe 1 ô, khoảng 1.000 hàng/phút.
- **Kiểm tra core khi gửi hàng.** Loại nào core còn dưới 25% thì ngừng xuất riêng loại đó, các loại khác vẫn gửi.
- **Bảo vệ tài nguyên cho 83 sơ đồ.** Nguyên liệu xây dựng còn dưới 30% sức chứa core thì dàn sản xuất tự ngừng. Phần lớn dàn làm quân ngừng ở mức 10%. Có hàng lại thì tự chạy.
- **83 bản zin** không có bộ bảo vệ, tên có đuôi "- zin", lọc bằng thẻ Bản zin.
- **Sản xuất 71B:** silicon trên cát thường, đặt rời, xếp chồng nhiều tầng được.

## Tốt hơn
- 3 ruộng bào tử xây thẳng trên hồ tím, số 131 đến 133: 900, 2.000 và 2.990 bào tử mỗi phút. Máy bơm hút nước tại chỗ, băng chuyền chạy thẳng vào kho dính core, trong sơ đồ không có kho.
- Tiện ích 8: máy chiếu trường lực tự bật khi có địch, lúc yên không ăn điện, cỡ 4x3. Tiện ích 9: bộ canh 2x2 nối vào các lá chắn đã xây để chúng cũng tự bật, tự tắt.
- 12 sơ đồ KHÔNG KHO cỡ lớn, số 119 đến 130: dàn ăn sâu ra ngoài nên chỉ cần 5 đến 9 ô mặt tường kho. Hợp kim 640, silicon 3.340, thủy tinh 1.950, nhựa 1.070, sợi lượng tử 395, nhiệt thạch 800, chất nổ 800, than chì 840 mỗi phút.
- 18 sơ đồ KHÔNG KHO, số 101 đến 118: trong sơ đồ không có kho, chỉ có ô dỡ, áp thẳng mặt phẳng vào kho đang dính core. Dùng khi quanh core đã kín kho. Có hợp kim, silicon, thủy tinh, sợi lượng tử, nhiệt thạch, chất nổ, than chì, nhựa. Cỡ 3x6 đến 4x11, thẻ "Không kho".
- Rà lại cả 404 sơ đồ theo 3 tiêu chí: gọn, ít tốn tài nguyên, chạy ổn từ 120 xuống 15 FPS. Thẻ "Nên dùng" cho 34 sơ đồ tốt nhất mỗi loại; 15 sơ đồ đã có bản tốt hơn được ghi rõ số thay thế.
- Làm lại 16 nhà máy wireless: dùng bộ xử lý nhỏ 1 ô, rẻ hơn tới 18%, ghi rõ mức FPS thấp.
- Phụ 7 (quân đào quặng) từ 11x3 còn 7x2, rẻ hơn 60%, sức đào như cũ. Phóng 12 và 12D rẻ hơn 320 nguyên liệu.
- Sửa Quân 11 (Zenith và Mega, đặt xa core): dàn này cần Poly, bản trước ghi nhầm là Flare. Đổi loại quân bằng ô lọc, cách làm ghi trong mô tả.
- Thêm 16 nhà máy wireless, số có chữ W từ 85W đến 100W: quân bay tự chở nguyên liệu từ core tới và chở hàng về trong cùng chuyến. Không cần máy phóng, băng chuyền hay trạm nhận, xây xong nối điện là chạy. Cần 2 đến 10 Poly tùy nhà máy, Mega, Mono, Flare cũng được.
- Sửa số 93 (thủy tinh nhỡ) bị nối sai dây điện ở bản 2.47: xóa các nút điện rồi đặt lại sơ đồ đè lên.
- Thêm 11 nhà máy đặt xa core trên nền cát, có sẵn máy phóng bắn hàng về Đáp 11:
  - Cỡ nhỡ: 90 than chì, 91 silicon, 92 than (ba loại này không cần core cấp gì), 93 thủy tinh, 94 nhựa, 95 nhiệt thạch, 96 chất nổ, 97 hợp kim.
  - Cỡ lớn: 98 cát 2.160/phút, 99 nhiệt thạch 800/phút, 100 chất nổ 540/phút.
  - Thẻ mới "Cỡ nhỡ" và "Cỡ lớn".
- Thêm 5 nhà máy cỡ lớn đặt xa core trên nền cát, tự đào cát, tự chiết nước, máy phóng khối bắn hàng về Đáp 11 (thẻ "Xa core"):
  - 85 Than chì 18x27: 2.160/phút trên cát đen, 1.260/phút trên cát thường, không cần core cấp gì.
  - 86 Thủy tinh 15x16: 1.800/phút, cần chì.
  - 87 Nhựa 29x13: 960/phút trên cát đen, 480/phút trên cát thường, cần titan.
  - 88 Silicon 26x16: 1.950/phút, cần chì.
  - 89 Sợi lượng tử 19x16: 480/phút, cần thori.
- Thêm 32B (và bản zin): silicon 18 lò lớn cho core 4x4. Bản 32 cũ có hai kho cách nhau 3 ô, chỉ core 5x5 mới chạm đủ; 32B thu còn 2 ô, khoảng 13.600/phút khi có Flare rảnh.
- Sửa hướng dẫn 8 sơ đồ cần Core Nucleus 5x5 (15, 29, 32, 34, 39, 54, 59, 68): ghi rõ cỡ core, core 4x4 thì ra sao và nên dùng số nào thay, thêm thẻ "Core 5x5".
- Zenith nhanh kho ở góc, mỗi loại có bản zin: 16B (21x18, 3 dây chuyền, ra quân bằng số 16) và 15B (16x25, nửa dàn số 15, khoảng 40 Zenith trong 130 giây; đặt 2 cái ở 2 góc core để gần bằng cả dàn).
- T5 từ đầu đến cuối (số 01): đo lại 10 phút, chỉ 1 ô kho ở góc chạm core vẫn ra đủ 4 Reign.
- Thêm bãi đáp đặt xa core: Đáp 9 (2 bãi, 8x7, khoảng 2.000 hàng/phút), Đáp 10 (4 bãi, 8x11, khoảng 2.160 hàng/phút) và Đáp 11 (trạm nhận 6x4 ở góc core). Bấm máy phóng của dàn rồi bấm máy phóng của trạm nhận để nối, xa tối đa 55 ô.
- Thêm 8 sơ đồ quân kho 3x3 thò ra góc, mỗi sơ đồ có bản zin: 10B, 17B, 20B, 22B, 23B, 25B, 26B, 27B. Đặt trùng lên kho dính core được.
- 10 sơ đồ quân có sẵn kho ở góc: thử lại, chỉ 1 ô kho chạm core là chạy đủ sức.
- Thêm 10 sơ đồ sản xuất nhỏ gọn (số có chữ B), kho nằm hẳn ở góc và thò ra ngoài, không chiếm mặt core.
- Sửa thẻ "Ghép góc": gỡ khỏi các sơ đồ kho nằm giữa cạnh, thêm cho các trạm phóng có chân ở góc.
- Ghi chú chừa 1 ô trống cho các dàn dễ lẫn hàng khi đặt sát nhau.
- Ghép góc cho 10 sơ đồ điện lấy hàng từ core: chỉ cần 1 ô chạm core là phát đủ điện.
- Ghép góc: 62 sơ đồ sản xuất và quân (lọc thẻ "Ghép góc") chỉ cần 1 đến 4 ô ở góc chạm core là chạy đủ sức, không tốn thêm khối nào.
- Đo ở 4 mức FPS (120, 60, 30, 15), sơ đồ yếu khi máy giật có ghi chú MÁY YẾU.
- Thêm Phóng 17B, 9B, 11B: chân chạm core nằm ở góc sơ đồ.
- Trạm bắn hàng Phóng 12, 12C, 12D, 12E đưa phần chạm core ra góc; thêm 12F và 12G cho chỗ chật.
- Sửa điện 44 sơ đồ. Nếu vẫn có máy mất điện: xóa các nút điện rồi đặt lại sơ đồ đè lên.
- Thêm Phóng 16, Phóng 17 và Phóng 12E: chỉ chạm core 3 đến 5 ô, chừa chỗ cạnh core cho băng chuyền và sản xuất.
- Phóng 8 và Phóng 13 thêm nút điện lớn, đỡ rơi máy khỏi lưới.
- Thêm Phóng 14 (8 bệ, 27x15) và Phóng 15 (4 bệ, 11x12) đặt xa core.
- Sửa ô lọc của trạm gửi Phóng 12 và 12B.
- Thêm Tiện ích 7: vòm tăng tốc đặt đâu cũng được, Flare, Poly, Mega hoặc Mono tự chở sợi lượng tử và silicon tới.
- 18 sơ đồ có thêm bản "cầu thường", không dùng băng chuyền và ống dẫn lượng tử.
- Sửa lưới điện bị rời: Chất nổ 26, Thủy tinh 59, Phân rã 68, Thủ 16, Phóng 2, Phóng 3, Đáp 7, Lính 1, Lính 2, Phụ 1, Phụ 4 và vài sơ đồ khác. Nay nối một dây là đủ.
- Gọn hơn, sản lượng giữ nguyên: Điện 1 còn 11x19, Phóng 2 còn 13x13, Đáp 1 còn 10x13, Silicon 44 còn 12x22.
- Phòng thủ: Thủ 1, 2, 3, 4, 9, 12, 13, 15 gắn thêm máy tăng tốc, pháo bắn nhanh hơn một nửa khi có điện.
- Thủ 15: trước đây core hết hợp kim là pháo không có đạn, nay tự chuyển sang chất nổ.
- Thủ 11 có thêm máy gửi đạn Thủ 11B: đặt sát core, bấm nối sang máy phóng trong Thủ 11 là pháo tự đầy đạn, không cần Flare.
- Điện vi sai phát nhiều hơn 37 đến 50%: Điện 1 lên 12.960/giây, Điện 11 lên 12.030, Điện 12 lên 2.970, Điện 13 lên 19.440, Điện 18 lên 3.250.
- Sợi lượng tử 12, 18 và 24 nhanh hơn gấp đôi: 230, 330 và 590/phút.
- Than chì 10, hợp kim 11, chất nổ 25, thủy tinh 35 và 59, nhiệt thạch 39 và 64 nhanh hơn khoảng 20 đến 50%.
- Làm quân nhanh hơn: Poly 03, 10 và 26, Dagger 08, Mega 14, Mono 21, Fortress 24. T3 liên tục 02 tăng nhẹ.
- Silicon 09, 13, 14, 43 và 75 tăng khoảng 50% nhờ gắn thêm một máy tăng tốc ở mặt xa core. Bản zin giữ nguyên gốc, riêng số 75 không có bản zin.
- Silicon 32: không có Flare vẫn chạy 5.700/phút, trước chỉ 320. Có Flare vẫn 14.000/phút.
- Silicon 71 và 71B: khoảng 2.800/phút khi có sợi lượng tử, trước là 1.900. Hết sợi vẫn chạy 1.900.
- Tên mod hiển thị là NDT.

## Đã sửa
- Công tắc bộ bảo vệ của Silicon 32 không còn bị mạch khác bật nhầm.
- Bộ bảo vệ không còn chắn mặt áp core, ghép như bản zin.
- Phóng 13 không còn thiếu điện ở máy nhận bào tử (lỗi của bản 2.21).

## Cách cập nhật
Mod → nhập từ GitHub → gõ `duytan1102-droid/so-do-mindustry` → cho game khởi động lại.

## Lưu ý
- Đã xây Phóng 13 bản 2.21 thì xây lại. Dùng Phóng 12C hoặc 12D thì cần Phóng 13 từ bản 2.24 trở lên.
- Số liệu đo trong lõi game v160.9, chưa thử hết trên điện thoại.

Tác giả: Nông Duy Tân. Sơ đồ ghi Sưu tầm là của cộng đồng, do Nông Duy Tân tuyển chọn và Việt hóa.
