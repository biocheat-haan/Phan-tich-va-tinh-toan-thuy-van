window.CHART_FRAMEWORK = [
  {
    step: 1,
    title: "Soi yếu tố bản đồ & tính hợp lệ TRƯỚC TIÊN",
    desc: "Đừng vội khen hay đọc số! Đối chiếu **7 bước mục 9.7.2**: có đủ **tên bản đồ**, **đại lượng & đơn vị** ($X_0, Y_0$ mm hoặc $M_0$ $\\text{l/s}\\cdot\\text{km}^2$ — KHÔNG dùng $Q_0$!), **thời đoạn tính toán** (có đủ dài để gọi là *chuẩn* không?), **mũi tên Bắc**, **tỷ lệ số & thước tỷ lệ**, **lưới kinh vĩ độ**, **khung chú giải** (có ký hiệu lạ như `G3` hay trạm thiếu tên không?)?"
  },
  {
    step: 2,
    title: "Kiểm tra lỗi kỹ thuật đường đẳng trị & điểm trạm",
    desc: "Soi 5 lỗi cứng: (1) có 2 đường **cắt nhau/chập nhau** không? (2) có đường **dừng cụt** giữa bản đồ không? (3) bước đẳng trị có **nhảy cóc** (thiếu đường trung gian) hay **trùng nhãn** không? (4) có **cắt thẳng ngang đường phân lưu** không? (5) dòng chảy có đặt tại **tâm hình học lưu vực** thay vì trạm đo cửa ra, và số trị trạm/bảng có **nằm đúng khoảng** giữa 2 đường không?"
  },
  {
    step: 3,
    title: "Giới thiệu đối tượng, phạm vi & đặc trưng",
    desc: "Nêu gọn 1 câu: *\"Đây là bản đồ đường đẳng trị đại lượng gì (đơn vị), của tỉnh/lưu vực nào, thời kỳ tính toán mấy năm, bước đẳng trị là bao nhiêu, và có bao nhiêu trạm khống chế?\"*"
  },
  {
    step: 4,
    title: "Đọc quy luật không gian, cực trị & cân bằng nước",
    desc: "Chỉ rõ hướng tăng/giảm chủ đạo (Tây–Đông, Bắc–Nam, núi cao–ven biển), vị trí **tâm cao nhất / thấp nhất** (tâm kín có trạm khống chế không?), vùng **gradient lớn** (đường sít nhau) vs **thưa**. Nếu có **cặp bản đồ $X_0$ và $Y_0$**, kiểm tra ngay **$Z_0 = X_0 - Y_0 > 0$** và **$\\alpha_0 = Y_0 / X_0 < 1$**!"
  },
  {
    step: 5,
    title: "Giải thích nguyên nhân ĐLTN & chốt độ tin cậy",
    desc: "Gắn với **khí hậu** (gió mùa ẩm đón/khuất gió, mưa địa hình, bốc hơi) và **mặt đệm** (độ cao, hướng dãy núi Trường Sơn/phân lưu, karst, hồ chứa). Chốt rõ bản đồ **đủ tin cậy để tính chuẩn dòng chảy lưu vực không có số liệu** (gia quyền theo $f_i$) hay cần hiệu chỉnh những lỗi nào."
  }
];

window.MAP_TRAPS = [
  { id: "t1", title: "Hai đường đẳng trị cắt nhau / chập nhau", detail: "Vi phạm toán học sơ đẳng: một điểm trên mặt đất không thể đồng thời có 2 giá trị chuẩn dòng chảy khác nhau (VD vừa 1500 vừa 1600 mm)." },
  { id: "t2", title: "Đường đẳng trị dừng cụt giữa bản đồ", detail: "Đường đẳng trị bắt buộc phải **khép kín thành vòng** hoặc **chạy chạm ra tới ranh giới/biên khung bản đồ**, không được đứt gãy lơ lửng giữa chừng." },
  { id: "t3", title: "Nhảy cóc bước đẳng trị / thiếu đường / trùng nhãn", detail: "VD đang bước đều 100 mm mà từ `1300` nhảy thẳng sang `1500` không có `1400` (hay `2100` nhảy sang `2300` — xuất hiện ngay ở vùng Đông Bắc slide 22–23!), hoặc hai đường kề nhau ghi trùng nhãn `40–40`." },
  { id: "t4", title: "Vẽ sai đại lượng: dùng $Q_0$ ($\\text{m}^3/\\text{s}$) hoặc $W_0$", detail: "$Q_0$ phụ thuộc diện tích lưu vực $F$, **không mang tính địa đới**. Bắt buộc phải quy về **$M_0$ ($\\text{l/s}\\cdot\\text{km}^2$)** hoặc **$Y_0$ (mm)**!" },
  { id: "t5", title: "Chấm giá trị tại trạm đo cửa ra thay vì tâm hình học", detail: "Bước 5 mục 9.7.2: chuẩn dòng chảy đại diện cho *cả lưu vực* nên phải đặt vào **trung tâm hình học (trọng tâm) lưu vực**, không đặt ở vị trí trạm đo cửa ra." },
  { id: "t6", title: "Đường đẳng trị cắt ngang đường phân lưu / sống núi chính", detail: "Nguyên tắc slide 17 Ch9: các dãy núi cao chia cắt chế độ mưa đón/khuất gió nên phải uốn bám địa hình, **không vẽ cắt ngang tùy tiện đường phân lưu**." },
  { id: "t7", title: "Mâu thuẫn cán cân nước $Y_0 > X_0$ ($\\alpha_0 > 1$)", detail: "So cặp bản đồ mưa & dòng chảy: cùng 1 vị trí, $Y_0$ phải **nhỏ hơn $X_0$** (vì $Y_0 = X_0 - Z_0$, $Z_0 > 0$). Nếu $Y_0 \\ge X_0$ là vẽ sai (trừ ngoại lệ karst/ngoại lai cực hiếm phải giải thích rõ)." },
  { id: "t8", title: "Thiếu yếu tố bản đồ bắt buộc / chuỗi quá ngắn", detail: "Thiếu **tên bản đồ**, **mũi tên chỉ Bắc**, **thời đoạn tính toán** (chuỗi chỉ 10–12 năm không được gọi là *chuẩn*!), **tỷ lệ số / thước tỷ lệ**, **lưới tọa độ**, **chú giải** (có ký hiệu lạ không giải thích), **tên trạm**, hoặc **đơn vị đo**." },
  { id: "t9", title: "Giá trị trạm không khớp giữa 2 đường đẳng trị / bảng số liệu", detail: "VD trạm có $X_0 = 2166\\text{ mm}$ mà lại nằm giữa `2000` và `2100` (Ba Đồn slide 22), $Y_0 = 1712\\text{ mm}$ nằm giữa `1600–1700` (Mai Hoá slide 23), hoặc trạm có trong bảng nhưng thiếu trên bản đồ!" },
  { id: "t10", title: "Ngược quy luật địa hình / tâm kín vô căn cứ / bình quân sai", detail: "Vẽ tâm cao khép kín ở đồng bằng ven biển khô mà không có trạm đo khống chế; hoặc tính $M_0$ trung bình bằng cách **cộng các đường đẳng trị chia đều** thay vì **gia quyền theo diện tích $f_i$**." }
];

window.CH9_SLIDES_DETAIL = {
  s22: {
    title: "Slide 22 — Bản đồ đường đẳng trị lượng mưa năm (mm) tỉnh Quảng Bình",
    img: "assets/ch9_s22_mua.png",
    pins: [
      { id: 1, x: 50, y: 4, kind: "err", title: "Thiếu tên bản đồ, mũi tên Bắc & thời đoạn", text: "Bản đồ không có tiêu đề trong khung (ảnh dán đè lên chữ tiêu đề slide phía sau), thiếu kim chỉ hướng Bắc, thiếu tỷ lệ số và **không ghi thời đoạn tính toán** (VD 1961–2000)." },
      { id: 2, x: 26, y: 12, kind: "ok", title: "Tâm mưa cao phía Tây Bắc (2300–2600 mm)", text: "Tăng dần từ 2300 → 2400 → 2500 → 2600 mm lên vùng núi cao giáp Hà Tĩnh. Trạm Đồng Tâm (2411 mm) nằm giữa 2400 và 2500 — hợp lý." },
      { id: 3, x: 56, y: 25, kind: "err", title: "Ký hiệu 'G3' không có trong chú giải", text: "Chữ `G3` nằm gần Ba Đồn hoàn toàn **không được giải thích** trong khung Chú giải. Đồng thời nhiều đường đẳng trị dồn ép sát nhau quanh Tân Lâm – Mai Hoá mà **không ghi nhãn số**." },
      { id: 4, x: 60, y: 31, kind: "err", title: "Ba Đồn (2166 mm) & thiếu đường 2200 ở phía Bắc", text: "Soi phóng to quanh Ba Đồn (`★`): các đường là **`2000`** và **`2100`**, phía bắc có vòng `1900`. Ba Đồn (bảng tr.21 là **2166 mm**) nằm kẹp giữa `2000` và `2100` (**không khớp bảng tr.21!**). Dọc biên Hà Tĩnh từ `2100` nhảy sang `2300`, **không thấy đường `2200`**." },
      { id: 5, x: 47, y: 35, kind: "warn", title: "3 vòng khép kín giữa Mai Hoá – Troóc & chữ rất mờ", text: "Giữa Mai Hoá (`●`, 2414 mm — nằm trong vòng ngoài) và Troóc (`●`, 2060 mm) có 3 vòng khép kín lồng nhau (`~2200–2300, 2100, 2000`) nhưng **không có trạm đo ở tâm vòng trong cùng**; chữ số nhãn bị nét đường đen và sông suối đè rất mờ, khó đọc chính xác." },
      { id: 6, x: 54, y: 41, kind: "err", title: "Trạm thiếu tên & thiếu 'Tám Lu' & lệch ký hiệu trạm", text: "Chấm đỏ (`●`) ngay đông bắc Troóc và ngôi sao đỏ (`★`) ven biển nam Việt Trung (thực tế là **Đồng Hới**) đều **không có tên**! Ngược lại bảng tr.21 có `Tám Lu` nhưng không thấy trên bản đồ. Ngoài ra `Minh Hoá, Mai Hoá, Troóc` đều vẽ ký hiệu `●` (*Trạm đo mưa*) dù bảng tr.21 liệt kê số liệu dòng chảy $Y_0$ của chúng." },
      { id: 7, x: 64, y: 78, kind: "ok", title: "Tâm mưa cao phía Tây Nam (2200–2600 mm)", text: "Phân hóa rõ theo hướng Đông → Tây: ven biển Lệ Thuỷ thấp nhất (~2200–2300 mm, khớp bảng 2255 mm), tăng dần lên Trường Sơn – Kiến Giang (2500–2600 mm) do sườn đón gió ẩm Trường Sơn." },
      { id: 8, x: 56, y: 94, kind: "warn", title: "Thước tỷ lệ 30 (Km) bị lưới tọa độ đè chữ 'm'", text: "Đường kinh tuyến chấm chạy dọc đè qua chân phải chữ `m` trong **`30 (Km)`**; khung Chú giải góc trái cũng **thiếu ký hiệu ranh giới tỉnh / biên giới quốc gia**." }
    ]
  },
  s23: {
    title: "Slide 23 — Bản đồ đường đẳng trị dòng chảy năm (mm) tỉnh Quảng Bình",
    img: "assets/ch9_s23_dongchay.png",
    pins: [
      { id: 1, x: 50, y: 4, kind: "err", title: "Thiếu tiêu đề, mũi tên Bắc, thời đoạn & đường phân lưu", text: "Giống slide 22: thiếu tên bản đồ, mũi tên hướng Bắc, tỷ lệ số, thời đoạn tính toán. Quan trọng hơn (theo bước 5 mục 9.7.2): **không thể hiện đường phân lưu** và **chỉ chấm vị trí trạm đo**, không đặt vào **trung tâm hình học lưu vực**!" },
      { id: 2, x: 35, y: 20, kind: "warn", title: "Tây Bắc (1500–1900 mm) & Mai Hoá lệch khoảng!", text: "Xu thế chung tăng từ `1500 → 1900 mm` về phía Tân Lâm (khớp bản đồ mưa `2300–2600 mm`): Đồng Tâm (`1829 mm`) giữa `1800–1900` (đúng), Minh Hoá (`1537 mm`) giữa `1500–1600` (đúng). **Tuy nhiên**, soi phóng to thấy chấm đỏ **Mai Hoá** (bảng tr.21 là **`1712 mm`**) lại nằm **giữa `1600` và `1700`** (ngay phía dưới đường `1700`) — **chưa khớp bảng!**" },
      { id: 3, x: 56, y: 24, kind: "err", title: "Nhảy cóc thiếu đường 1400 mm giữa 1300 và 1500!", text: "Lần kỹ 7 đường màu đen chạm biên Hà Tĩnh từ phải sang trái: `1200`, `1300`, rồi kế tiếp (bên trái `G3`, uốn sang tây tới nhãn `1500`) là `1500`, `1600`, `1700`, `1800`, `1900` — **bị thiếu hẳn đường `1400 mm` mở** giữa `1300` và `1500`! (Ba Đồn $Y_0 = 1470\\text{ mm}$ nằm lọt trong dải `1300–1500`.)" },
      { id: 4, x: 60, y: 20, kind: "ok", title: "Vùng thấp nhất ven biển Đông Bắc (1200–1300 mm)", text: "Phía bắc Ba Đồn giảm xuống `1300 → < 1200 mm` sát biển, khớp hoàn toàn với tâm mưa thấp `1900–2000 mm` trên slide 22 (bốc hơi $Z_0 = X_0 - Y_0 \\approx 700\\text{ mm}$, rất phù hợp vùng `B-I-3` trong TCVN 13615:2022)." },
      { id: 5, x: 52, y: 42, kind: "err", title: "Vòng khép kín 1400 mm: Troóc nằm TRỰC TIẾP trên đường!", text: "Soi phóng to cho thấy cả chấm đỏ **Troóc** (bảng tr.21: $Y_0 = 1367\\text{ mm}$) lẫn chấm đỏ không tên ở đông bắc nó đều nằm **đè trực tiếp lên viền đen** của vòng kín `1400 mm` (đúng ra `1367 < 1400` phải nằm gọn bên trong vòng!); nhãn `1400` cũng bị chính nét đen cắt đè." },
      { id: 6, x: 53, y: 68, kind: "err", title: "Nhãn 1700 và 1800 sát nhau & chữ đè nét", text: "Ở biên giới Lào phía Tây Nam, nhãn `1700` và `1800` đặt rất sát nhau dễ nhầm đường; tên nhiều trạm (Đồng Tâm, Tân Lâm, Mai Hoá, Ba Đồn, Kiến Giang, Lệ Thuỷ) bị đường đẳng trị cắt ngang không có viền trắng (halo)." },
      { id: 7, x: 75, y: 86, kind: "ok", title: "Phía Nam tăng từ biển vào núi (1500–1800 mm)", text: "Ven biển Lệ Thuỷ (`1557 mm`) nằm giữa `1500–1600`, Kiến Giang (`1666 mm`) giữa `1600–1700`, tăng lên `1700–1800 mm` ở Trường Sơn – biên giới Lào, khớp chặt bản đồ mưa `2200–2600 mm`." },
      { id: 8, x: 73, y: 53, kind: "err", title: "Thiếu tên trạm Đồng Hới & giải thích G3", text: "Ngôi sao đỏ ven biển nam Việt Trung (Đồng Hới) và chấm đỏ phía đông bắc Troóc không ghi tên; ký hiệu `G3` thiếu trong chú giải; `Tám Lu` (bảng tr.21) vắng mặt." }
    ]
  },
  tcvn_a2: {
    title: "TCVN 13615:2022 — Hình A.2: Bản đồ đẳng trị chuẩn mưa năm toàn quốc X₀ (mm) (tr. 125)",
    img: "assets/tcvn_hinh_a2_x0.jpg",
    points: [
      "**Đạt chuẩn về bố cục GIS:** Có hoa gió 4 hướng `N–E–S–W`, thước tỷ lệ `0–400 Kilometers`, khung kinh vĩ độ `8°N–23°N` & `101°E–111°E`, hai khung phụ **Quần đảo Hoàng Sa** và **Trường Sa**, đường đẳng trị nét mảnh xanh trơn không cắt nhau.",
      "**Quy luật toàn quốc:** Các tâm mưa cực đại nằm ở **Bắc Quang** (`~4000+ mm`), **Hoàng Liên Sơn**, **Móng Cái** và **Trung Trung Bộ (Bạch Mã – Trà My, `~3200–4000 mm`)**; các tâm mưa thấp (`< 1000–1400 mm`) nằm ở **Sơn La** và **Ninh Thuận – Bình Thuận**.",
      "**Điểm lưu ý nếu trích ra làm bản đồ độc lập:** Trong khung ảnh **không ghi tên bản đồ, đơn vị, khung chú giải hay thời đoạn tính toán** (các thông tin này nằm ở chú thích/lời văn TCVN bên ngoài); nhãn số rất nhỏ ở vùng dốc gradient lớn; chữ `Quần đảo Hoàng sa` / `Trường sa` viết thường chữ `s`."
    ]
  },
  tcvn_b1: {
    title: "TCVN 13615:2022 — Hình B.1: Bản đồ đẳng trị mô-đun dòng chảy chuẩn M₀ (l/s·km²) (tr. 141)",
    img: "assets/tcvn_hinh_b1_m0.jpg",
    points: [
      "**Đúng đại lượng chuẩn:** Biểu thị **mô-đun $M_0$ ($\\text{l/s}\\cdot\\text{km}^2$)** thay vì $Q_0$ nên so sánh được trực tiếp mọi miền toàn quốc.",
      "**Đối chiếu trực tiếp với Quảng Bình (Slide 21–23):** Dải ven biển – núi Quảng Bình (`17°N–18°N`) trên `Hình B.1` nằm trong khoảng **`40–70 l/s·km²`**, khớp sát với bảng Slide 21 (`43,3–58,0 l/s·km²`)! Ngoài ra `Bảng B.1/B.2` TCVN vùng **`B-I-3`** (Quảng Bình – Thừa Thiên Huế) cho $Z_0 = 800\\text{ mm}, n = 1{,}7, \\alpha_0 = 0{,}60\\text{–}0{,}70$ (bảng QB: $Z_0 \\approx 600\\text{–}837, \\alpha_0 = 0{,}66\\text{–}0{,}76$).",
      "**Tương đồng chặt với `Hình A.2`:** Tâm giàu nước `> 75–100+ l/s·km²` trùng tâm mưa lớn (Quảng Ninh, Bắc Quang, Hoàng Liên Sơn, Thừa Thiên Huế – Quảng Nam); tâm nghèo nước `5–15 l/s·km²` ở đồng bằng và Ninh Thuận – Bình Thuận."
    ]
  },
  s07: {
    title: "Slide 7 — Hình 4.1: Đường cong tích lũy hiệu số sông Cả – trạm Dừa (1971–2001)",
    img: "assets/ch9_s07_luytich.png",
    points: [
      "**Đúng về bản chất toán học:** Điểm cuối năm 2001 trở về đúng **0** (vì $\\sum_{i=1}^{31}(K_i - 1) = 0$). Đã chuẩn hóa bằng cách chia cho $C_v$ nên có thể so sánh với sông khác.",
      "**Đọc pha nhiều/ít nước:** Các đoạn **đi lên** (1971–1973, 1979–1982, 1988–1990, 1993–1997) là nhóm năm **nhiều nước** ($K > 1$); các đoạn **đi xuống** (1975–1977, 1982–1988, 1990–1993, 1997–2001) là nhóm năm **ít nước** ($K < 1$). Cực tiểu năm **1993** ($\\approx -1{,}3$), cực đại năm **1997** ($\\approx +3{,}2$).",
      "**Lỗi trình bày nhỏ cần nêu:** Nhãn `-0.5` của trục tung **đè lên chữ `1971`** của trục hoành; thiếu tên trục hoành (`Năm`); nối điểm bằng đường cong trơn spline thay vì đường gấp khúc."
    ]
  },
  s13: {
    title: "Slide 13 — Hình 4.2: Sơ đồ xác định chuẩn dòng chảy năm theo bản đồ",
    img: "assets/ch9_s13_noisuy.png",
    points: [
      "**Mục đích:** Minh họa cách tính $M_0$ cho lưu vực **không có số liệu** có nhiều đường đẳng trị đi qua: $M_0 = \\dfrac{\\sum \\frac{M_{0i} + M_{0,i+1}}{2} f_i}{F}$.",
      "**Cách đọc:** Lưu vực bị 6 đường đẳng trị (`5, 6, 7, 8, 9, 10`) chia thành 5 dải chính `I` (9–10), `II` (8–9), `III` (7–8), `IV` (6–7), `V` (5–6) — và còn 2 mảnh nhỏ ở cực trên (`>10`) và cực dưới (`<5`)!",
      "**Lỗi trình bày nhỏ trên slide:** Chữ **\"đẳng chị\"** (sai chính tả của **\"đẳng trị\"**); không ghi đơn vị của các số `5..10` ($\\text{l/s}\\cdot\\text{km}^2$); các khung textbox nét đứt còn lộ quanh số và chú thích; đường `5` và `6` bị ngắt đoạn tại dòng sông chính."
    ]
  }
};

window.ORAL_SCRIPT_S22_23 = [
  "**Mở đầu (15 giây):** \"Thưa thầy, đây là cặp bản đồ đường đẳng trị **lượng mưa năm** (slide 22) và **lớp dòng chảy năm** (slide 23, đơn vị `mm`) của **tỉnh Quảng Bình**, dựa trên bảng số liệu 9 trạm ở slide 21. Cả hai đều dùng đúng đại lượng dạng lớp nước (mm) — không phụ thuộc diện tích — nên so sánh trực tiếp được theo phương trình cân bằng nước $Y_0 = X_0 - Z_0$.\"",
  "**Nhận xét mặt đúng & quy luật (40 giây):** \"Nhìn chung, hai bản đồ **rất tương đồng về phân bố không gian** (hồi quy 9 trạm cho $r = 0{,}92$): cùng **thấp nhất ở ven biển Đông Bắc** phía bắc Ba Đồn (mưa `1900–2000 mm`, dòng chảy `1200–1300 mm`), có **tâm thấp cục bộ quanh Troóc** (mưa `2060 mm`, dòng chảy `1367 mm`), và **tăng mạnh về hai vùng núi cao phía Tây Bắc** (giáp Hà Tĩnh: mưa `2500–2600 mm`, dòng chảy `1800–1900 mm`) và **Tây Nam** (Trường Sơn giáp Lào – Quảng Trị: mưa `2500–2600 mm`, dòng chảy `1700–1800 mm`). Hiệu số $Z_0 = X_0 - Y_0 \\approx 600\\text{–}837\\text{ mm}$ ($\\alpha_0 = 0{,}66\\text{–}0{,}76$) hoàn toàn hợp lý với vùng `B-I-3` trong TCVN 13615:2022 ($Z_0 = 800\\text{ mm}, \\alpha_0 = 0{,}60\\text{–}0{,}70$). Nguyên nhân do **địa hình đón gió ẩm** từ Biển Đông kết hợp dãy Trường Sơn.\"",
  "**Chỉ ra các lỗi / điểm chưa chuẩn (45 giây — phần ăn điểm 9–10!):** \"Tuy nhiên, đối chiếu với **7 bước xây dựng bản đồ ở mục 9.7.2**, hai bản đồ còn 3 nhóm lỗi:\\n1. *Thiếu yếu tố bản đồ bắt buộc:* không có **tên bản đồ** trong khung, thiếu **mũi tên chỉ Bắc**, thiếu **thời đoạn tính toán**, thiếu **tỷ lệ số**; ký hiệu **`G3`** và ranh giới tỉnh không có trong chú giải; 2 trạm thiếu tên (sao đỏ Đồng Hới và chấm đỏ đông bắc Troóc); `Tám Lu` có ở bảng nhưng thiếu trên bản đồ.\\n2. *Lỗi kỹ thuật đường đẳng trị & lệch bảng trạm:* Ở phía Đông Bắc **slide 23** từ `1300` nhảy thẳng sang `1500` (**thiếu đường `1400` mở**); **Mai Hoá** (`1712 mm`) nằm giữa `1600–1700` (dưới đường `1700`); **Troóc** (`1367 mm`) nằm đè trực tiếp trên viền vòng `1400`. Ở **slide 22**, phía Bắc thiếu đường `2200` giữa `2100–2300`, **Ba Đồn** (`2166 mm`) nằm giữa `2000–2100`; 3 vòng khép kín giữa Mai Hoá – Troóc bị đè chữ rất mờ và không có trạm ở tâm vòng trong cùng.\\n3. *Về nguyên tắc thủy văn (bước 5):* Bản đồ dòng chảy mới chấm vị trí trạm đo (mà `Minh Hoá, Mai Hoá, Troóc` lại dùng ký hiệu trạm đo mưa `●`), **chưa vẽ đường phân lưu** và chưa đặt giá trị tại **trung tâm hình học lưu vực**. Bảng trang 21 cũng ghi nhầm cột cuối `Q0 (m³/s)` thay vì `M0 (l/s·km²)`.\"",
  "**Kết luận (10 giây):** \"Vì vậy, cặp bản đồ dùng tốt để minh họa xu thế phân bố địa đới, nhưng muốn dùng chính thức trong tính toán thủy văn cần bổ sung đầy đủ yếu tố bản đồ, rà soát lại các đường đẳng trị thiếu/lệch trạm và kiểm tra đặt tại trọng tâm lưu vực.\""
];

// 12 PURE ISOLINE MAP CASES (m1..m12) — 100% MapInfo-style / Slide 22-23 style!
window.CHART_CASES = [
  {
    id: "m1",
    title: "Ca 1: Ảnh gốc Slide 22 — Bản đồ lượng mưa năm Quảng Bình $X_0$ (mm)",
    category: "Ảnh gốc Slide 22",
    isCorrect: false,
    renderType: "img_s22",
    question: "Đây là ảnh gốc bản đồ đường đẳng trị lượng mưa năm $X_0$ (mm) tỉnh Quảng Bình ở **Slide 22**. Đánh giá và chọn **tất cả** các lỗi có thật!",
    options: [
      { id: "o1", text: "Thiếu tên bản đồ trong khung, mũi tên chỉ Bắc, tỷ lệ số và thời đoạn tính toán", isDefect: true },
      { id: "o2", text: "Trạm Ba Đồn (bảng tr.21: X₀ = 2166 mm) lại nằm kẹp giữa đường 2000 và 2100; phía Bắc thiếu đường 2200", isDefect: true },
      { id: "o3", text: "Ký hiệu G3 thiếu trong chú giải; 2 trạm (Đồng Hới, chấm đông bắc Troóc) thiếu tên; thiếu Tám Lu", isDefect: true },
      { id: "o4", text: "Dùng đơn vị mm cho lượng mưa năm X₀ là sai (phải đổi sang m³/s)", isDefect: false }
    ],
    correctVerdict: "wrong",
    explanation: "**CÓ 3 NHÓM LỖI ĐÚNG (ý 1, 2, 3)!** Lưu ý thêm: giữa Mai Hoá (`2414 mm`) và Troóc (`2060 mm`) có 3 vòng kín lồng nhau bị đè chữ rất mờ và không có trạm ở tâm vòng trong cùng; đường kinh tuyến chấm đè qua chữ `m` của thước `30 (Km)`. *(Ý 4 sai vì $X_0$ đo bằng `mm` là hoàn toàn đúng chuẩn!)*",
    oralSample: "\"Thưa thầy, slide 22 dùng đúng đơn vị `mm` và thể hiện đúng xu thế mưa tăng từ ven biển Đông Bắc (`1900–2000 mm`) lên núi Tây Bắc và Tây Nam (`2500–2600 mm`). Tuy nhiên bản đồ còn thiếu tên, mũi tên Bắc, tỷ lệ số, thời đoạn tính toán; thiếu giải thích `G3` và tên trạm Đồng Hới; đặc biệt Ba Đồn (`2166 mm`) nằm giữa `2000–2100` và phía Bắc thiếu đường `2200`.\""
  },
  {
    id: "m2",
    title: "Ca 2: Ảnh gốc Slide 23 — Bản đồ lớp dòng chảy năm Quảng Bình $Y_0$ (mm)",
    category: "Ảnh gốc Slide 23",
    isCorrect: false,
    renderType: "img_s23",
    question: "Đây là ảnh gốc bản đồ đường đẳng trị lớp dòng chảy năm $Y_0$ (mm) tỉnh Quảng Bình ở **Slide 23**. Chọn **tất cả** các lỗi có thật trên bản đồ này!",
    options: [
      { id: "o1", text: "Vùng Đông Bắc nhảy từ 1300 sang 1500, thiếu đường 1400 mở", isDefect: true },
      { id: "o2", text: "Mai Hoá (1712 mm) nằm giữa 1600–1700 (dưới đường 1700); Troóc (1367 mm) nằm đè trực tiếp lên viền vòng 1400", isDefect: true },
      { id: "o3", text: "Thiếu tên bản đồ, mũi tên Bắc, thời đoạn, giải thích G3 và tên trạm Đồng Hới", isDefect: true },
      { id: "o4", text: "Không vẽ đường phân lưu và chỉ chấm vị trí trạm đo (không đặt tại trung tâm hình học lưu vực)", isDefect: true }
    ],
    correctVerdict: "wrong",
    explanation: "**CẢ 4 Ý ĐỀU ĐÚNG LÀ LỖI CÓ THẬT** trên slide 23! *(Lưu ý: soi phóng to thấy rất rõ chấm đỏ `Mai Hoá` nằm ngay dưới đường `1700`, tức trong dải `1600–1700`, dù bảng tr.21 ghi `1712 mm`! Còn về xu thế chung thì vẫn hợp lý: thấp nhất Đông Bắc `1200–1300`, tăng lên Tây Bắc `1900` và Tây Nam `1800`.)*",
    oralSample: "\"Slide 23 thiếu tiêu đề, mũi tên Bắc, thời đoạn, giải thích `G3` và tên Đồng Hới; đặc biệt đếm dọc biên Hà Tĩnh thấy nhảy thẳng từ `1300` sang `1500` (thiếu `1400` mở), `Mai Hoá` (`1712 mm`) nằm lệch dưới đường `1700`, `Troóc` (`1367 mm`) đè trực tiếp trên viền vòng `1400`, và chưa vẽ đường phân lưu / đặt giá trị tại tâm hình học lưu vực.\""
  },
  {
    id: "m3",
    title: "Ca 3: Cặp ảnh gốc Slide 22–23 — Đối chiếu Mưa $X_0$ và Dòng chảy $Y_0$",
    category: "Cặp Slide 22–23",
    isCorrect: false,
    renderType: "img_pair_s22_s23",
    question: "Thầy mở **song song cả Slide 22 ($X_0$) và Slide 23 ($Y_0$)** để đối chiếu với bảng 9 trạm Slide 21. Nhận định nào sau đây là **LỖI SAI / ĐIỂM CHƯA CHUẨN** có thật?",
    options: [
      { id: "o1", text: "Cả hai bản đồ đều mâu thuẫn cán cân nước nghiêm trọng (Y₀ > X₀ ở khắp nơi)", isDefect: false },
      { id: "o2", text: "Bảng tr.21 ghi nhầm tiêu đề cột cuối là Q₀ (m³/s) trong khi số trị là M₀ (l/s·km²) = Y₀ / 31,546", isDefect: true },
      { id: "o3", text: "Minh Hoá, Mai Hoá, Troóc vẽ ký hiệu chấm tròn ● (Trạm đo mưa) dù bảng tr.21 lấy số liệu dòng chảy Y₀ của chúng", isDefect: true },
      { id: "o4", text: "Cả hai bản đồ đều thiếu thời đoạn tính toán, mũi tên Bắc, tỷ lệ số, giải thích G3 và nhảy cóc bước ở phía Bắc", isDefect: true }
    ],
    correctVerdict: "wrong",
    explanation: "**CÓ 3 LỖI ĐÚNG (ý 2, 3, 4)!** Ý 1 **KHÔNG phải lỗi** vì cặp Slide 22–23 **đảm bảo cán cân nước**: mọi vị trí đều có $Y_0 < X_0$, với $Z_0 = X_0 - Y_0 \\approx 600\\text{–}837\\text{ mm}$ ($\\alpha_0 = 0{,}66\\text{–}0{,}76$), tương quan $r = 0{,}92$ và khớp rất sát vùng `B-I-3` trong TCVN 13615:2022!",
    oralSample: "Trình bày trọn **Bài nói mẫu 2 phút** ở tab *Soi Slide 22–23 & TCVN*: khen tính đồng bộ & cân bằng nước ($Z_0 \\approx 600\\text{–}837\\text{ mm}$) trước, rồi chốt 3 nhóm lỗi quy phạm – đẳng trị – lệch bảng Slide 21!"
  },
  {
    id: "m4",
    title: "Ca 4: Bản đồ chuẩn mô-đun dòng chảy năm $M_0$ (Bắc Trung Bộ mẫu)",
    category: "Bản đồ chuẩn M₀",
    isCorrect: true,
    renderType: "map_good_m0",
    question: "Quan sát bản đồ đường đẳng trị mô-đun dòng chảy năm $M_0$ ($\\text{l/s}\\cdot\\text{km}^2$) dưới đây. Bản đồ này vẽ **ĐÚNG chuẩn** hay **CÓ LỖI SAI**?",
    options: [
      { id: "o1", text: "Chuỗi 1961–2015 (55 năm) quá ngắn nên không được gọi là 'chuẩn'", isDefect: false },
      { id: "o2", text: "Có đường đẳng trị cắt nhau hoặc dừng cụt giữa bản đồ", isDefect: false },
      { id: "o3", text: "Các điểm tâm hình học lưu vực (LV1–LV5) nằm sai khoảng đẳng trị", isDefect: false },
      { id: "o4", text: "Dùng sai đại lượng M₀ (l/s·km²), lẽ ra phải vẽ bằng Q₀ (m³/s)", isDefect: false }
    ],
    correctVerdict: "correct",
    explanation: "**BẢN ĐỒ ĐÚNG CHUẨN!** Đủ mọi yếu tố quy phạm: tiêu đề, đơn vị đúng ($M_0$, $\\text{l/s}\\cdot\\text{km}^2$), thời kỳ **1961–2015 (55 năm)** đủ điều kiện chuẩn, mũi tên Bắc (`B`), thước tỷ lệ & tỷ lệ số (`1:750.000`), lưới kinh vĩ độ, khung chú giải đầy đủ (kể cả ranh giới tỉnh & tâm hình học `+`). Các đường `20–30–40–50–60–70` bước đều `10`, không cắt nhau, không dừng cụt; cả 5 tâm `LV1(74) > 70`, `LV2(65) ∈ 60–70`, `LV3(51) ∈ 50–60`, `LV4(43) ∈ 40–50`, `LV5(55) ∈ 50–60` đều khớp chính xác!",
    oralSample: "\"Thưa thầy, bản đồ này vẽ đúng quy phạm mục 9.7.2: đủ yếu tố bản đồ, chuỗi 55 năm đủ chuẩn, dùng đúng mô-đun $M_0$ đặt tại tâm hình học lưu vực (`+`). Về phân bố, $M_0$ tăng từ đồng bằng ven biển phía Đông (`20–40 l/s·km²`) lên vùng núi cao phía Tây (`60–74 l/s·km²`) và Tây Nam (`~55 l/s·km²`), phù hợp quy luật địa hình đón gió Bắc Trung Bộ.\""
  },
  {
    id: "m5",
    title: "Ca 5: Bản đồ lớp dòng chảy năm $Y_0$ (Tỉnh Nam Trung Bộ mẫu)",
    category: "Lỗi đường đẳng trị",
    isCorrect: false,
    renderType: "map_err_cross_dead",
    question: "Soi kỹ từng đường đẳng trị và phần tiêu đề của bản đồ lớp dòng chảy năm $Y_0$ (mm) khu vực B dưới đây!",
    options: [
      { id: "o1", text: "Hai đường đẳng trị 1500 và 1600 cắt nhau", isDefect: true },
      { id: "o2", text: "Đường đẳng trị 1800 dừng cụt lơ lửng giữa bản đồ", isDefect: true },
      { id: "o3", text: "Thiếu thời đoạn tính toán trên bản đồ", isDefect: true },
      { id: "o4", text: "Dùng sai đơn vị Y₀ (mm)", isDefect: false }
    ],
    correctVerdict: "wrong",
    explanation: "**CÓ 3 LỖI SAI (ý 1, 2, 3):** (1) Đường `1600` vòng sang đông **cắt ngang đường `1500`** (vô lý vì 1 điểm không thể đồng thời có 2 giá trị $Y_0$); (2) Đường `1800` **dừng cụt lơ lửng** ở giữa tỉnh thay vì khép kín hoặc chạm ranh giới; (3) Phần tiêu đề phụ **thiếu thời đoạn tính toán** (không biết chuỗi bao nhiêu năm). *(Đơn vị `Y₀ (mm)` là đúng.)*",
    oralSample: "\"Bản đồ mắc 3 lỗi: thứ nhất đường `1600` cắt ngang đường `1500` — vi phạm tính đơn trị của trường đẳng trị; thứ hai đường `1800` bị đứt cụt giữa bản đồ thay vì chạm biên hoặc khép kín; thứ ba thiếu ghi chú thời đoạn tính toán.\""
  },
  {
    id: "m6",
    title: "Ca 6: Bản đồ đẳng trị lưu vực sông C (lưu lượng $Q_0$)",
    category: "Sai đại lượng & bước",
    isCorrect: false,
    renderType: "map_err_q0_jump",
    question: "Kiểm tra đại lượng vẽ, bước đường đẳng trị và vị trí chấm giá trị trên bản đồ lưu vực sông C (1965–2015)!",
    options: [
      { id: "o1", text: "Vẽ đường đẳng trị cho lưu lượng Q₀ (m³/s) — SAI đại lượng!", isDefect: true },
      { id: "o2", text: "Bước đẳng trị nhảy cóc từ 40 thẳng sang 70 (thiếu 50 và 60)", isDefect: true },
      { id: "o3", text: "Chấm giá trị ngay tại các trạm đo (đặc biệt trạm cửa ra 90 m³/s) thay vì tâm hình học lưu vực", isDefect: true },
      { id: "o4", text: "Thiếu mũi tên chỉ Bắc và thước tỷ lệ", isDefect: false }
    ],
    correctVerdict: "wrong",
    explanation: "**CÓ 3 LỖI SAI (ý 1, 2, 3):** (1) **$Q_0$ ($\\text{m}^3/\\text{s}$)** phụ thuộc diện tích $F$, tăng dồn về hạ lưu (`24 → 44 → 72 → 90`), **không mang tính địa đới** — bắt buộc phải quy về $M_0$ hoặc $Y_0$ (bước 4 mục 9.7.2)! (2) Đang tăng đều `20 → 30 → 40` lại nhảy cóc sang `70` (bỏ sót `50, 60`); (3) Chấm giá trị tại chính vị trí trạm đo `▼` (gồm cửa ra) thay vì **trung tâm hình học lưu vực**. *(Bản đồ có đủ mũi tên Bắc và thước tỷ lệ.)*",
    oralSample: "\"Lỗi gốc rễ là tác giả vẽ đường đẳng trị theo $Q_0$ ($\\text{m}^3/\\text{s}$) — đại lượng phụ thuộc diện tích lưu vực nên chỉ tăng dần về hạ lưu chứ không phản ánh quy luật địa đới; phải đổi sang $M_0$ hoặc $Y_0$. Ngoài ra còn chấm tại vị trí trạm đo/cửa ra thay vì trọng tâm lưu vực và nhảy cóc bước từ `40` sang `70` (thiếu `50, 60`).\""
  },
  {
    id: "m7",
    title: "Ca 7: Cặp bản đồ Mưa năm $X_0$ và Dòng chảy năm $Y_0$ (Tỉnh D)",
    category: "Cân bằng nước",
    isCorrect: false,
    renderType: "map_err_pair_y_gt_x",
    question: "So sánh **cặp bản đồ $X_0$ (trái) và $Y_0$ (phải)** của cùng một tỉnh D (lưu vực kín, 1970–2015). Phát hiện các lỗi bất hợp lý!",
    options: [
      { id: "o1", text: "Mâu thuẫn cân bằng nước: vùng Tây có Y₀ > X₀ (A Lưới: 2310 > 2070; Kim Long: 1965 > 1895 → α₀ > 1!)", isDefect: true },
      { id: "o2", text: "Cả hai bản đồ đều thiếu mũi tên chỉ Bắc và thước tỷ lệ", isDefect: true },
      { id: "o3", text: "Bước đẳng trị hai bản đồ khác nhau (X₀ bước 100 mm, Y₀ bước 200 mm) nên cần chú ý khi so sánh", isDefect: false },
      { id: "o4", text: "Phú Bài (1530 < 1675) có Z₀ = 145 mm quá nhỏ, Nam Đông (1790 ≈ 1795) gần như không bốc hơi — bất hợp lý!", isDefect: true }
    ],
    correctVerdict: "wrong",
    explanation: "**CÓ 3 LỖI SAI (ý 1, 2, 4):** Đối chiếu theo $Y_0 = X_0 - Z_0$: ở phía Tây **A Lưới** có $Y_0 = 2310 > X_0 = 2070$ ($Z_0 = -240\\text{ mm}$!), **Kim Long** $1965 > 1895$ ($Z_0 = -70\\text{ mm}$!) — vô lý trên lưu vực kín! Ngay cả ở **Nam Đông** ($Z_0 = 5\\text{ mm}$) và **Phú Bài** ($Z_0 = 145\\text{ mm}$), lượng bốc hơi năm thấp phi thực tế so với Trung Trung Bộ (`~700–900 mm`). Ngoài ra cả hai bản đồ còn **thiếu mũi tên Bắc và thước tỷ lệ**!",
    oralSample: "\"Khi kiểm tra cặp bản đồ bằng phương trình $Z_0 = X_0 - Y_0$, em thấy mâu thuẫn nghiêm trọng ở phía Tây: A Lưới có $Y_0 = 2310\\text{ mm}$ lớn hơn cả mưa $X_0 = 2070\\text{ mm}$ (Kim Long cũng $1965 > 1895$), cho bốc hơi âm và $\\alpha_0 > 1$; phía Đông như Phú Bài, Nam Đông cũng cho $Z_0$ chỉ `5–145 mm` quá thấp. Thêm vào đó cả hai bản đồ thiếu mũi tên Bắc và thước tỷ lệ.\""
  },
  {
    id: "m8",
    title: "Ca 8: Bản đồ $M_0$ khu vực E có dãy núi phân lưu (1.800 m)",
    category: "Địa hình & phân lưu",
    isCorrect: false,
    renderType: "map_err_divide",
    question: "Xem xét mối quan hệ giữa các đường đẳng trị $M_0$ với **đường phân lưu / sống núi cao** và các điểm **tâm lưu vực (`+`)**!",
    options: [
      { id: "o1", text: "Các đường đẳng trị 60, 50, 40, 30 chạy thẳng băng cắt ngang đường phân lưu mà không bám địa hình", isDefect: true },
      { id: "o2", text: "Tâm lưu vực T1 (M₀ = 56) nằm sai khoảng (nằm trong dải 30–40)", isDefect: true },
      { id: "o3", text: "Tâm lưu vực T2 (M₀ = 28) nằm sai khoảng (nằm trong dải 40–50)", isDefect: true },
      { id: "o4", text: "LV1 (55) nằm giữa 50–60 và LV2 (45) nằm giữa 40–50 là bị sai", isDefect: false }
    ],
    correctVerdict: "wrong",
    explanation: "**CÓ 3 LỖI SAI (ý 1, 2, 3):** (1) Các đường đẳng trị vẽ thẳng đứng **cắt ngang đường phân lưu cao 1.800 m** (vi phạm nguyên tắc slide 17 Ch9: không vẽ cắt ngang tùy tiện đường phân lưu, phải uốn bám địa hình/sườn đón–khuất gió); (2) `T1 = 56` bị đặt vào dải `30–40`; (3) `T2 = 28` bị đặt vào dải `40–50`! *(Riêng `LV1 = 55 ∈ 50–60` và `LV2 = 45 ∈ 40–50` ở sườn bắc là nằm đúng khoảng.)*",
    oralSample: "\"Bản đồ vi phạm cả nguyên tắc địa hình lẫn nội suy số liệu: các đường đẳng trị thẳng băng cắt ngang sống núi phân lưu 1.800 m (slide 17 Ch9 nhắc phải bám địa hình, không cắt ngang phân lưu); đồng thời ở sườn nam, hai điểm `T1 = 56` (nằm trong dải `30–40`) và `T2 = 28` (nằm trong dải `40–50`) đều sai khoảng đẳng trị.\""
  },
  {
    id: "m9",
    title: "Ca 9: Cặp bản đồ chuẩn $X_0$ và $Y_0$ có tâm cao khép kín (Tỉnh F)",
    category: "Cặp chuẩn X₀–Y₀",
    isCorrect: true,
    renderType: "map_good_pair_xy",
    question: "Cặp bản đồ $X_0$ (trái) và $Y_0$ (phải) của tỉnh F (1960–2015) có **2 tâm cao khép kín** (`> 2400 mm` mưa, `> 1600 mm` dòng chảy). Hãy kiểm tra xem đây là **ĐÚNG chuẩn** hay **CÓ LỖI SAI**!",
    options: [
      { id: "o1", text: "Có vòng khép kín là mặc nhiên vẽ sai", isDefect: false },
      { id: "o2", text: "Cặp bản đồ vi phạm cân bằng nước (Y₀ > X₀)", isDefect: false },
      { id: "o3", text: "Hai tâm cao khép kín không có trạm/điểm khống chế nào bên trong", isDefect: false },
      { id: "o4", text: "Thiếu thời đoạn tính toán, mũi tên Bắc hoặc thước tỷ lệ", isDefect: false }
    ],
    correctVerdict: "correct",
    explanation: "**CẶP BẢN ĐỒ ĐÚNG CHUẨN!** Đừng mắc bẫy nghĩ rằng cứ có vòng khép kín là sai! Vòng khép kín **được phép** khi có **trạm/tâm lưu vực khống chế rõ ràng ở tâm** và hợp lý về địa hình: ở đây cả hai tâm cao đều có điểm khống chế (`Sơn Kim 2480` / `LV1 1650` và `Kỳ Anh 2420` / `LV2 1610`). Kiểm tra cân bằng nước tại cả 5 vị trí: $Z_0 = X_0 - Y_0 = 790\\text{–}830\\text{ mm}$, $\\alpha_0 = 0{,}59\\text{–}0{,}67$ — cực kỳ chuẩn với vùng Bắc Trung Bộ (`B-I-2/B-I-3`)! Đủ 56 năm (`1960–2015`), Bắc, tỷ lệ, lưới tọa độ và chú giải.",
    oralSample: "\"Cặp bản đồ này vẽ đúng quy phạm! Dù xuất hiện 2 tâm cao khép kín ở Tây Bắc và phía Nam, cả hai đều có trạm đo mưa (`Sơn Kim 2480`, `Kỳ Anh 2420`) và tâm hình học lưu vực (`LV1 1650`, `LV2 1610`) khống chế trực tiếp ở tâm. Đối chiếu $Z_0 = X_0 - Y_0$ tại 5 vị trí đều nằm trong `790–830 mm` ($\\alpha_0 = 0{,}59\\text{–}0{,}67$), rất hợp lý.\""
  },
  {
    id: "m10",
    title: "Ca 10: Đối chiếu bản đồ $Y_0$ với bảng 5 trạm (kiểu Slide 21–22!)",
    category: "Đối chiếu bảng trạm",
    isCorrect: false,
    renderType: "map_err_table_mismatch",
    question: "Thầy đưa **bản đồ $Y_0$ (mm) kèm bảng số liệu 5 trạm** bên dưới (giống hệt kiểu Slide 21 + 22–23!). Soi thật kỹ **cả bản đồ lẫn bảng** để bắt đủ lỗi!",
    options: [
      { id: "o1", text: "Trà Khúc (bảng: Y₀ = 1540 mm) nằm lệch trong dải 1700–1800 mm trên bản đồ!", isDefect: true },
      { id: "o2", text: "Châu Ổ (bảng: Y₀ = 1720 mm) nằm lệch trong dải 1400–1500 mm trên bản đồ!", isDefect: true },
      { id: "o3", text: "Trạm Ba Tơ (1860 mm) có trong bảng nhưng BỊ THIẾU trên bản đồ!", isDefect: true },
      { id: "o4", text: "Cột cuối của bảng ghi nhầm tiêu đề Q₀ (m³/s) — thực chất giá trị là M₀ (l/s·km²) = Y₀ / 31,546!", isDefect: true }
    ],
    correctVerdict: "wrong",
    explanation: "**CẢ 4 Ý ĐỀU ĐÚNG LÀ LỖI!** Chỉ riêng **Sơn Hà** (`2015`, trong vùng `> 2000`) và **An Chỉ** (`1675`, trong dải `1600–1700`) là khớp; còn lại **Trà Khúc** (`1540 ∈ 1700–1800`) và **Châu Ổ** (`1720 ∈ 1400–1500`) bị lệch khoảng nghiêm trọng, **Ba Tơ** mất tích trên bản đồ, và cột cuối bảng ghi `Q₀ (m³/s)` nhưng `2015 / 31,546 = 63,88` chính là **$M_0$ ($\\text{l/s}\\cdot\\text{km}^2$)** (lỗi kinh điển giống hệt Slide 21 `PTTV_Ch9.pdf`!).",
    oralSample: "\"Khi đối chiếu từng dòng bảng với bản đồ, em phát hiện 4 lỗi: (1) Trà Khúc có $Y_0 = 1540$ nhưng nằm giữa `1700–1800`; (2) Châu Ổ có $Y_0 = 1720$ nhưng nằm giữa `1400–1500`; (3) Trạm Ba Tơ có trong bảng nhưng thiếu trên bản đồ; (4) Cột cuối bảng ghi nhầm $Q_0$ ($\\text{m}^3/\\text{s}$) thay vì $M_0$ ($\\text{l/s}\\cdot\\text{km}^2$), giống hệt lỗi Slide 21 trong bài giảng!\""
  },
  {
    id: "m11",
    title: "Ca 11: Bản đồ $Y_0$ tỉnh H (ngược địa hình & thiếu chú giải)",
    category: "Địa hình & ký hiệu",
    isCorrect: false,
    renderType: "map_err_topo_bullseye",
    question: "Bản đồ $Y_0$ (mm) tỉnh H (1961–2015) có đầy đủ tên, Bắc, tỷ lệ, thời đoạn và lưới tọa độ. Soi kỹ xem có các lỗi địa hình và ký hiệu nào!",
    options: [
      { id: "o1", text: "Ngược quy luật địa hình: tạo tâm cao khép kín 2200 mm ngay đồng bằng khô ven biển mà không có trạm đo!", isDefect: true },
      { id: "o2", text: "Ký hiệu lạ 'K2' trên bản đồ không được giải thích trong khung Chú giải", isDefect: true },
      { id: "o3", text: "Ngôi sao đỏ (Trạm Khí tượng) phía đông Con Cuông bị thiếu tên trạm", isDefect: true },
      { id: "o4", text: "Các đường đẳng trị trung gian 1900 và 2100 bị thiếu nhãn số trị", isDefect: true }
    ],
    correctVerdict: "wrong",
    explanation: "**CẢ 4 Ý ĐỀU ĐÚNG LÀ LỖI!** Vùng *núi cao đón gió* phía Tây lại chỉ có `~1450–1500 mm`, còn *đồng bằng khô* ven biển lại vọt lên tâm kín **`> 2200 mm`** mà **không hề có trạm đo khống chế** (rất bất hợp lý về địa lý tự nhiên!). Ngoài ra còn thiếu nhãn `1900` & `2100` (khiến người đọc dễ tưởng nhảy cóc `1800 → 2000 → 2200`), có chữ lạ **`K2`** không nằm trong chú giải (giống `G3` ở Slide 22–23), và 1 trạm khí tượng (`★`) **thiếu tên** (giống Đồng Hới!).",
    oralSample: "\"Dù bản đồ có đủ khung quy phạm, em thấy 4 lỗi: (1) Phân bố ngược quy luật địa hình — đồng bằng khô lại có tâm cao kín `2200 mm` không có trạm đo khống chế; (2) Đường `1900` và `2100` thiếu nhãn số; (3) Ký hiệu `K2` không có trong chú giải; (4) Một trạm khí tượng sao đỏ bị thiếu tên.\""
  },
  {
    id: "m12",
    title: "Ca 12: Bản đồ chuẩn $M_0$ tỉnh K (bẫy tinh vi!)",
    category: "Bẫy tinh vi",
    isCorrect: false,
    renderType: "map_err_subtle_short",
    question: "Bản đồ này nhìn rất đẹp và đúng địa hình (đủ tên, Bắc, tỷ lệ, chú giải, tâm `+` khớp). Hãy soi thật kỹ **3 chi tiết tinh vi** dễ bỏ sót!",
    options: [
      { id: "o1", text: "Tiêu đề ghi 'CHUẨN' nhưng thời kỳ tính toán chỉ có 10 năm (2012–2021) — quá ngắn!", isDefect: true },
      { id: "o2", text: "Ghi nhầm nhãn đường 50 thành '40' (tạo 2 đường kề nhau trùng nhãn 40–40!)", isDefect: true },
      { id: "o3", text: "Hộp tính M₀ trung bình cộng 5 đường chia 5 (= 40,0) — SAI vì phải gia quyền theo diện tích fᵢ!", isDefect: true },
      { id: "o4", text: "Hướng tăng M₀ từ ven biển Quy Nhơn (20–30) lên núi phía Tây (60–66) là sai", isDefect: false }
    ],
    correctVerdict: "wrong",
    explanation: "**3 BẪY CỰC TINH VI (ý 1, 2, 3):** (1) Chuỗi chỉ **10 năm (2012–2021)** chưa đủ gọi là *chuẩn* (cần 40–60 năm, hoặc tối thiểu $\\ge 20$ năm đủ chu kỳ nhiều–ít nước) — chỉ được gọi là *\"TB nhiều năm (2012–2021)\"*; (2) Đường đẳng trị nằm giữa `LV3 (42)` và `LV2 (56)` thực chất là **`50`** nhưng bị **ghi nhầm nhãn thành `40`**, tạo ra hai đường `40` song song kề nhau (không thể có 1 giá trị `56` và `42` nằm cách nhau bởi `40–40`!); (3) Tính $M_0$ trung bình toàn tỉnh/lưu vực bắt buộc dùng **bình quân gia quyền theo diện tích** $\\frac{\\sum M_i f_i}{F}$, không lấy trung bình cộng `(20+30+40+50+60)/5`!",
    oralSample: "\"Bản đồ trình bày rất sạch và đúng xu thế tăng từ biển vào núi, nhưng mắc 3 bẫy học thuật: (1) Chuỗi 2012–2021 chỉ 10 năm nên không được gọi là 'chuẩn'; (2) Đường `50` bị ghi nhầm nhãn thành `40` gây trùng hai đường `40–40` kề nhau; (3) Ô tính trung bình cộng 5 đường chia 5 là sai — phải gia quyền theo diện tích từng dải $f_i$ theo công thức Hình 4.2.\""
  }
];
