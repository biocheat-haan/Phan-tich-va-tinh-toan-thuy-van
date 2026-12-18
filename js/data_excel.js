window.HYDRO_DATA = {
  years48: (function(){ var a=[]; for(var y=1956;y<=2003;y++) a.push(y); return a; })(),
  sonTay: [3538,3068,3169,3464,2692,3749,3276,2931,3826,3289,4330,3090,4345,3371,3896,5019,
    3568,4533,3442,3277,3378,3020,3897,3420,3011,4110,3372,3267,3268,3376,
    4187,2909,2816,3007,4446,3383,2655,2907,3644,3841,4037,3553,3561,3456,2871,3709,3679,2712],
  years52: (function(){ var a=[]; for(var y=1955;y<=2006;y++) a.push(y); return a; })(),
  langRain: [304.5,143.5,100.5,184.6,201.7,135.0,152.6,69.3,162.8,202.8,171.6,160.5,199.2,200.8,91.4,81.0,162.5,260.5,
    132.8,147.8,181.8,114.9,153.7,226.6,228.3,245.5,137.8,143.7,169.1,560.4,219.3,292.4,153.6,88.2,286.7,136.5,
    199.8,233.7,180.1,301.0,133.1,193.5,142.0,196.5,163.4,97.3,306.5,96.0,163.6,153.2,165.5,153.0],
  yearsTC: (function(){ var a=[]; for(var y=1957;y<=2002;y++) a.push(y); return a; })(),
  thuongCat: [590,627,771,765,899,750,647,917,824,1002,708,1053,816,1002,1334,846,1088,771,766,777,672,995,921,775,1083,1088,975,1073,1028,
    1113,778,778,714,1240,891,709,748,1012,962,1081,1026,889,1093,943,1229,1223],
  years47: (function(){ var a=[]; for(var y=1956;y<=2002;y++) a.push(y); return a; })(),
  haNoi: [2210,2410,2460,2710,2520,2890,2480,2240,2870,2390,2980,2150,3040,2510,2890,3480,
    2540,3210,2630,2650,2550,2220,2170,2840,2490,3260,2720,2580,2870,2870,
    3070,2110,2090,1970,3080,2350,2000,2140,2830,2850,3090,2900,2480,2860,2330,2720,2680],
  yenBai: [877,768,688,759,717,920,737,654,765,675,957,655,966,690,938,1290,
    746,918,691,746,689,615,930,616,622,583,666,721,731,735,
    901,634,537,609,883,682,593,506,820,812,905,856,636,826,742,950,787],
  quangBinh: [
    { stt: 1, river: "Sông Rào", name: "Minh Hoá", F: 1234, X0: 2235, Y0: 1537, a: 0.69, m0: 48.72, q0: 60.12 },
    { stt: 2, river: "Sông Troóc", name: "Troóc", F: 214, X0: 2060, Y0: 1367, a: 0.66, m0: 43.33, q0: 9.27 },
    { stt: 3, river: "Sông Gianh", name: "Đồng Tâm", F: 1150, X0: 2411, Y0: 1829, a: 0.76, m0: 57.98, q0: 66.68 },
    { stt: 4, river: "Sông Gianh", name: "Mai Hoá", F: 2144, X0: 2414, Y0: 1712, a: 0.71, m0: 54.27, q0: 116.35 },
    { stt: 5, river: "Sông Gianh", name: "Ba Đồn", F: 3462, X0: 2166, Y0: 1470, a: 0.68, m0: 46.60, q0: 161.32 },
    { stt: 6, river: "Kiến Giang", name: "Lệ Thuỷ", F: 462, X0: 2255, Y0: 1557, a: 0.69, m0: 49.36, q0: 22.80 },
    { stt: 7, river: "Kiến Giang", name: "Kiến Giang", F: 320, X0: 2503, Y0: 1666, a: 0.67, m0: 52.81, q0: 16.90 },
    { stt: 8, river: "Đại Giang", name: "Tám Lu", F: 1130, X0: 2520, Y0: 1825, a: 0.72, m0: 57.85, q0: 65.37 },
    { stt: 9, river: "Kiến Giang", name: "Đồng Hới", F: 2650, X0: 2239, Y0: 1541, a: 0.69, m0: 48.85, q0: 129.45 }
  ]
};

window.EXCEL_CHAPTERS = [
  {
    id: "ch4",
    label: "Chương 4",
    file: "Ket_qua/Chuong_4_Bai_tap.xlsx",
    title: "Chuỗi lưu lượng Sơn Tây — Tần suất & Đặc trưng thống kê",
    sheets: [
      {
        id: "ch4_bt1",
        name: "BT1_Tan_suat",
        title: "Bài tập 1: Bảng tần suất & tần suất lũy tích (Sơn Tây, n = 48 năm)",
        prompt: "Cho chuỗi số liệu lưu lượng trung bình năm tại trạm Sơn Tây (Bảng 4.1, 1956–2003, n = 48 năm), lập bảng tính tần suất và tần suất lũy tích theo các cấp lưu lượng.",
        chartType: "ch4_hist",
        kpis: [
          { label: "Số năm (n)", val: "48 năm" },
          { label: "Số cấp chia", val: "6 cấp (bước 500)" },
          { label: "Cấp số đông (Mod)", val: "3000–3500 (41,67%)" },
          { label: "Kiểm chứng 16 năm", val: "2, 7, 4, 2, 0, 1 ✓" }
        ],
        steps: [
          { col: "Cận dưới / Cận trên (G, H)", formula: "2500, 3000, ..., 5500", why: "Tách riêng 2 cột số để hàm đếm tham chiếu tự động, tránh phải gõ cứng chữ '2500-3000'." },
          { col: "Tần số m (cột I)", formula: "=COUNTIFS($C$5:$C$52, \">=\"&G5, $C$5:$C$52, \"<\"&H5)", why: "Đếm chính xác số năm nằm trong nửa khoảng [Cận dưới, Cận trên) — không bị đếm trùng nếu có năm đúng bằng 3000 hay 3500!" },
          { col: "Tần suất p% (cột J)", formula: "=I5/$I$11*100", why: "Tính tỷ lệ % số năm rơi vào riêng từng cấp (tổng bắt buộc = 100%)." },
          { col: "TSLT không vượt F(x) (cột K)", formula: "=K5+J6 (cộng dồn từ trên xuống)", why: "Cho biết % số năm có lưu lượng nhỏ hơn cận trên của cấp." },
          { col: "TSLT vượt P(X≥x) (cột L)", formula: "=SUM(J5:$J$10) (cộng dồn từ dưới lên)", why: "Cho biết % số năm có lưu lượng ≥ cận dưới — dùng chuẩn trong thủy văn (mức đảm bảo)." }
        ],
        conclusion: "Tần số 6 cấp cho 48 năm là `8, 20, 12, 6, 1, 1` (tương ứng `16,67%; 41,67%; 25,00%; 12,50%; 2,08%; 2,08%`). Lưu lượng tập trung mạnh nhất ở cấp `3000–3500 m³/s` (20/48 năm) và kéo đuôi về phía lưu lượng lớn (1 năm `> 5000` là năm lũ lịch sử 1971 = 5019 m³/s). Bảng kiểm chứng 16 năm đầu khớp 100% slide trang 14.",
        qa: [
          { q: "Tại sao dùng `[>=, <)` mà không dùng `[>=, <=]`?", a: "Nếu dùng `<=` ở cả hai đầu, một giá trị đúng bằng `3000` sẽ bị đếm **2 lần** (ở cả cấp `2500–3000` và `3000–3500`), làm tổng tần số $> 48$ và tổng tần suất $> 100\\%$." },
          { q: "Tại sao trong file Excel em lại làm thêm bảng 16 năm đầu (1956–1971)?", a: "Vì trên slide trang 14, bảng giải mẫu của thầy chỉ trích 16 năm đầu (1956–1971). Em lập bảng phụ 16 năm để **kiểm chứng công thức** (khớp 100% kết quả `2, 7, 4, 2, 0, 1`), còn bảng chính vẫn tính đủ toàn bộ 48 năm theo đúng đề bài." },
          { q: "Nhìn vào bảng tần suất, nếu hỏi có bao nhiêu % số năm lưu lượng ≥ 4000 m³/s thì đọc cột nào?", a: "Đọc **cột tần suất lũy tích vượt** tại cấp `4000–4500`: `16,67%` (gồm 6 + 1 + 1 = 8 năm trên 48 năm)." }
        ]
      },
      {
        id: "ch4_bt2",
        name: "BT2_Dac_trung_Momen",
        title: "Bài tập 2: Đặc trưng & Mô-men thống kê (Sơn Tây, n = 48 năm)",
        prompt: "Tính tất cả các đặc trưng thống kê và mô-men cho chuỗi 48 năm lưu lượng trung bình năm trạm Sơn Tây (Bảng 4.1).",
        chartType: "ch4_series",
        kpis: [
          { label: "Trung bình Q̄ (m³/s)", val: "3486,77" },
          { label: "Trung vị Me (m³/s)", val: "3401,50" },
          { label: "σ (chia n | n-1)", val: "518,41 | 523,89" },
          { label: "Cv / Cs (n-1, n-3)", val: "0,1503 / 0,7250" }
        ],
        steps: [
          { col: "Δᵢ = Qᵢ - Q̄ (cột D) & |Δᵢ| (E)", formula: "=C5-$N$6 ; =ABS(D5)", why: "Tính độ lệch khỏi trung bình (kiểm tra ΣΔᵢ = 0) và trị tuyệt đối để tính khoảng lệch TB D̄ = 405,52 m³/s." },
          { col: "Δᵢ², Δᵢ³, Δᵢ⁴ (cột F, G, H)", formula: "=D5^2 ; =D5^3 ; =D5^4", why: "Tách từng lũy thừa để tính trực tiếp mô-men trung tâm μ₂, μ₃, μ₄ và hệ số nhọn Ce." },
          { col: "Kᵢ = Qᵢ/Q̄, (Kᵢ-1)², (Kᵢ-1)³", formula: "=C5/$N$6 ; =(I5-1)^2 ; =(I5-1)^3", why: "Tính hệ số mô-đun không thứ nguyên để ra trực tiếp Cv và Cs theo đúng công thức slide Ch4." },
          { col: "2 cột kết quả song song (N, O)", formula: "Chia n (slide Ch4) vs n-1, n-3", why: "Slide Ch4 ghi công thức mẫu số n (tổng thể), còn Ch7/thực hành mẫu ngắn hiệu chỉnh n-1 và n-3." }
        ],
        conclusion: "Chuỗi có `Q̄ = 3486,77 > Me = 3401,50` và `Cs > 0` (`0,7015` chia n; `0,7250` chia n-3), chứng tỏ phân bố **lệch dương (lệch phải)** do năm lũ cực lớn 1971 (`5019 m³/s`). `Cv ≈ 0,15` khá nhỏ vì Sơn Tây là lưu vực rất lớn, chế độ dòng chảy năm tương đối ổn định. Hệ số nhọn `Ce = 3,2637` (`Ce - 3 = +0,2637 > 0`, đỉnh hơi nhọn hơn chuẩn). Không có giá trị lặp nên không có mốt rời rạc; cấp mốt là `3000–3500 m³/s`.",
        qa: [
          { q: "Tại sao trong ô kiểm tra $\\sum \\Delta_i$ luôn phải bằng 0?", a: "Đó là tính chất toán học cơ bản của trung bình số học ($\\sum(x_i - \\bar{x}) = \\sum x_i - n\\bar{x} = 0$). Đây là mẹo kiểm tra nhanh xem cột trung gian có bị gõ nhầm dấu `$` cố định ô không." },
          { q: "Tại sao $C_v$ của trạm Sơn Tây chỉ khoảng 0,15 — như vậy là lớn hay nhỏ?", a: "Khá nhỏ (rất ổn định). Diện tích lưu vực sông Hồng đến Sơn Tây rất lớn (~143.000 km²), các nhánh Đà – Thao – Lô bù trừ cho nhau nên dòng chảy năm ít biến động mạnh như các suối nhỏ miền Trung ($C_v$ thường 0,30–0,50)." },
          { q: "Tại sao 2 trang 22 và 24 của slide Ch4 lại cho 2 công thức $C_e$ khác nhau (3,2637 và 0,2637)?", a: "Trang 22 tính $C_e = \\mu_4/\\sigma^4$ (chuẩn = 3); trang 24 tính **độ nhọn vượt (excess kurtosis)** $E = \\mu_4/\\sigma^4 - 3$ (chuẩn = 0). Em trình bày cả hai hàng để minh bạch." }
        ]
      }
    ]
  },
  {
    id: "ch5",
    label: "Chương 5",
    file: "Ket_qua/Chuong_5_Bai_tap.xlsx",
    title: "Mưa 2 ngày lớn nhất Láng – Hà Nội — Kritski–Menkel & Gumbel",
    sheets: [
      {
        id: "ch5_bt6",
        name: "BT6_KritskiMenkel_Gumbel",
        title: "Bài tập 6: Tính X_P (1%, 2%, 5%, 10%) mưa 2 ngày lớn nhất Láng – Hà Nội (n = 52 năm)",
        prompt: "Cho chuỗi số liệu mưa 2 ngày lớn nhất tại trạm Láng – Hà Nội (1955–2006, n = 52 năm). Tính X_P ứng với P = 1%, 2%, 5%, 10% theo Kritski–Menkel và Gumbel (thông số bằng PP mô-men). *(Kèm sheet `Bang_tra_KM`, `Bang_tra_Gumbel`, `Tom_tat_BT3_BT5`.)*",
        chartType: "ch5_rain",
        kpis: [
          { label: "X̄ / σ (n-1)", val: "182,35 / 79,27 mm" },
          { label: "Cv / Cs (n-3)", val: "0,4347 / 2,2912" },
          { label: "Tỷ số Cs / Cv", val: "5,2703 (rất lớn!)" },
          { label: "X₁% (KM | Gum VTC | Bảng)", val: "460,9 | 431,0 | 458,8" }
        ],
        steps: [
          { col: "Cột trung gian mô-men (D..H)", formula: "Δᵢ, Δᵢ², Kᵢ, (Kᵢ-1)², (Kᵢ-1)³", why: "Tính X̄ = 182,35 mm, σ = 79,27 mm, Cv = 0,4347, Cs = 2,2912 ⇒ Cs/Cv = 5,2703 (nằm giữa bảng 5Cv và 6Cv)." },
          { col: "KM: Nội suy theo Cv (cột M, P)", formula: "=K16+($K$8-0.4)/0.1*(L16-K16)", why: "Bảng F.5 TCVN 13615:2022 chỉ có Cv bước 0,1 (0,4 và 0,5) nên phải nội suy tuyến tính ra Cv = 0,4347." },
          { col: "KM: Nội suy theo Cs/Cv (cột Q)", formula: "=M16+($K$10-5)*(P16-M16)", why: "Nội suy tiếp giữa bảng Cs = 5Cv và Cs = 6Cv tại tỷ số 5,2703, rồi tính X_P = Kp · X̄." },
          { col: "KM riêng P = 2% (hàng 17)", formula: "=EXP(LN(Q18)+w*(LN(Q16)-LN(Q18)))", why: "Bảng F.5 KHÔNG có cột P = 2%! Dùng nội suy log-tuyến tính theo thang chuẩn Hazen NORMSINV(1-P) giữa P=1% và P=5%." },
          { col: "Gumbel 3A (Ven Te Chow, tr.36)", formula: "yT=-LN(-LN(1-1/T)); KT=-(√6/π)(0.5772-yT)", why: "Tách biến rút gọn yT và KT thành 2 cột riêng, sau đó X_P = X̄ + KT·σ." },
          { col: "Gumbel 3B (Bảng KT tr.39)", formula: "=O24+($K$5-50)/5*(P24-O24)", why: "Nội suy tuyến tính KT giữa n = 50 và n = 55 cho cỡ mẫu thực tế n = 52 năm." }
        ],
        conclusion: "Kết quả (mm) lần lượt cho `P = 1%, 2%, 5%, 10%`:\n- **Kritski–Menkel:** `460,95 | 401,76 | 326,93 | 277,34`\n- **Gumbel (Ven Te Chow):** `431,00 | 387,85 | 330,26 | 285,77`\n- **Gumbel (Bảng n=52):** `458,79 | 410,75 | 347,75 | 298,24`\nTại `P = 1%`, Kritski–Menkel và Gumbel tra bảng `n=52` xấp xỉ nhau (~460 mm) và cao hơn Ven Te Chow (~431 mm).",
        qa: [
          { q: "Tại sao tỷ số $C_s/C_v = 5{,}27$ lại lớn bất thường như vậy?", a: "Do trong chuỗi 52 năm có **trận mưa lịch sử cực đoan năm 1984 đạt `560,4 mm`** (gấp hơn 3 lần trung bình `182,35 mm`!). Vì công thức $C_s$ có lũy thừa bậc 3 $(K_i - 1)^3$, riêng năm 1984 đã kéo vọt $C_s$ lên `2,29`." },
          { q: "Tại sao Gumbel theo bảng $K_T$ ($n=52$) lại cho kết quả LỚN HƠN Gumbel theo công thức Ven Te Chow?", a: "Công thức Ven Te Chow dùng $\\bar{y}_n = 0{,}5772$ và $S_n = \\pi/\\sqrt{6} = 1{,}2825$ ứng với **chuỗi vô hạn ($n \\to \\infty$)**. Khi cỡ mẫu hữu hạn ($n = 52$), $S_{52} < 1{,}2825$ nên $K_T = (y_T - \\bar{y}_n)/S_n$ **lớn hơn** để bù sai số mẫu ngắn (thiên an toàn hơn)." },
          { q: "Tại sao ở $P = 2\%$ em không lấy trung bình cộng đơn giản của $K_{1\\%}$ và $K_{5\\%}$?", a: "Vì trên trục tần suất, $P = 2\%$ **không nằm chính giữa** $1\%$ và $5\%$ (khoảng cách xác suất là phi tuyến). Nội suy theo thang chuẩn Hazen `NORMSINV(1-P)` phản ánh đúng độ giãn trục tần suất; kiểm chứng nghiệm giải tích chính xác K-M cho `Kp = 2,200`, sai lệch dưới `0,4%`!" },
          { q: "Hiệu quả của 2 phân bố này cho chuỗi Láng – Hà Nội ra sao? Nên chọn phân bố nào?", a: "Gumbel chỉ có 2 tham số nên **hệ số lệch cố định $C_s = 1{,}14$**, không nắm bắt tốt độ lệch rất lớn ($C_s = 2{,}29$) của chuỗi mưa Láng – Hà Nội. Kritski–Menkel có 3 tham số nên linh hoạt hơn và ở $P = 1\\%$ cho kết quả lớn hơn, an toàn hơn (tuy nhiên trong thực tế nên kiểm tra thêm lũ/mưa lịch sử cho điểm 1984 = 560,4 mm)." }
        ]
      }
    ]
  },
  {
    id: "ch7",
    label: "Chương 7",
    file: "Ket_qua/Chuong_7_Bai_tap.xlsx",
    title: "Kiểm định giả thiết thống kê (4 bài tập: BT3, BT4, BT5, BT6)",
    sheets: [
      {
        id: "ch7_bt3",
        name: "BT3_Son_Tay",
        title: "Bài tập 3: Kiểm định đồng nhất Sơn Tây (mốc hồ Hòa Bình 1986)",
        prompt: "Cho số liệu Sơn Tây (Bảng 4.1, 1956–2003). Kiểm định đồng nhất trung bình (Student, Wilcoxon) và phương sai (Fisher) biết hồ Hòa Bình tác động từ năm 1986.",
        chartType: "ch7_bt3",
        kpis: [
          { label: "GĐ1 (30n) vs GĐ2 (18n)", val: "3533,1 vs 3409,6" },
          { label: "Student t (t_th=2,013)", val: "0,7872 ✓ Đồng nhất" },
          { label: "Wilcoxon u [178; 362]", val: "246 ✓ Đồng nhất" },
          { label: "Fisher F (F_th=1,989)", val: "1,0627 ✓ Đồng nhất" }
        ],
        steps: [
          { col: "Tách 2 chuỗi X (30n) & Y (18n)", formula: "1956–1985 vs 1986–2003", why: "Đề cho hồ Hòa Bình bắt đầu tác động từ năm 1986 (ngăn sông/tích nước). Tính (Xᵢ-X̄)² và (Yᵢ-Ȳ)²." },
          { col: "Student: Sc², Sd, t (L12..L15)", formula: "t = |X̄-Ȳ|/Sd ; TINV(0.05, df)", why: "Kiểm chứng song song cả CT1 (chia n) và CT2 (chia n-1) trên slide tr.7 → ra khớp cùng 0,7872!" },
          { col: "Wilcoxon: Xếp chung giảm dần (P..T)", formula: "=IF(S6=\"X\", COUNTIF($S$5:S5,\"Y\"), 0)", why: "Đếm số giá trị Y đứng trước mỗi giá trị X (cặp nghịch thế), tổng cộng ra u = 246." },
          { col: "Fisher: F = MAX/MIN (L32)", formula: "=MAX(L7,M7)/MIN(L7,M7) ; FINV(0.05,df1,df2)", why: "Luôn đặt phương sai LỚN HƠN ở tử số để F ≥ 1, và khớp đúng bậc tự do df1 = 17 (của GĐ2), df2 = 29." }
        ],
        conclusion: "Cả 3 chỉ tiêu Student (`0,7872 ≤ 2,0129`), Wilcoxon (`246 ∈ [177,96; 362,04]`) và Fisher (`1,0627 ≤ 1,9893`) đều **chấp nhận H₀** ở mức ý nghĩa `α = 5%` → chuỗi dòng chảy năm Sơn Tây **đồng nhất cả về trung bình và phương sai**.",
        qa: [
          { q: "Hồ Hòa Bình lớn như vậy mà tại sao sau năm 1986 dòng chảy năm tại Sơn Tây vẫn ĐỒNG NHẤT?", a: "Vì hồ Hòa Bình là hồ **điều tiết năm** — nó giữ nước mùa lũ để xả vào mùa kiệt, làm **thay đổi cực mạnh dòng chảy tháng, dòng chảy lũ và kiệt**, chứ **tổng lượng nước cả năm** hầu như bảo toàn (chỉ mất thêm một phần nhỏ bốc hơi mặt thoáng, chưa đủ lớn để vượt qua dao động tự nhiên của dòng chảy năm sông Hồng!)." },
          { q: "Trong 2 chỉ tiêu Student và Fisher, đáng lẽ nên kiểm tra cái nào trước?", a: "Kiểm tra **Fisher trước** để xác nhận phương sai 2 giai đoạn đồng nhất ($\\sigma_x^2 = \\sigma_y^2$), vì đó là điều kiện áp dụng của chỉ tiêu Student." }
        ]
      },
      {
        id: "ch7_bt4",
        name: "BT4_Thuong_Cat",
        title: "Bài tập 4: Kiểm định đồng nhất trạm Thượng Cát (n = 46 năm)",
        prompt: "Cho số liệu trạm Thượng Cát (1956–2003, trong đó 1956 & 2003 trống → 46 năm có số liệu). Kiểm định đồng nhất bằng Student, Wilcoxon và Fisher.",
        chartType: "ch7_bt4",
        kpis: [
          { label: "GĐ1 (29n) vs GĐ2 (17n)", val: "881,5 vs 966,4" },
          { label: "Student t (t_th=2,015)", val: "1,5715 ✓ Đồng nhất" },
          { label: "Wilcoxon u [160,4; 332,6]", val: "314 ✓ Đồng nhất" },
          { label: "Fisher F (F_th=2,021)", val: "1,0841 ✓ Đồng nhất" }
        ],
        steps: [
          { col: "Lọc 2 năm trống (1956, 2003)", formula: "GĐ1: 1957–1985 (29n) | GĐ2: 1986–2002 (17n)", why: "Không được điền số 0 vào năm trống vì sẽ làm lệch nghiêm trọng trung bình và phương sai!" },
          { col: "Student, Wilcoxon, Fisher", formula: "Tương tự BT3 (mốc 1986)", why: "Áp dụng cùng mốc tác động hồ Hòa Bình 1986 (vì Thượng Cát nằm ngay đầu sông Đuống, phân lưu từ sông Hồng hạ du Sơn Tây)." }
        ],
        conclusion: "Cả 3 chỉ tiêu đều **chấp nhận H₀** ở `α = 5%`. Tuy nhiên, lưu ý `u = 314` khá sát biên trên `332,63` và `t = 1,5715` cao hơn Sơn Tây (do trung bình tăng từ `881,5` lên `966,4 m³/s`, tức `+9,6%`) — nếu dùng `α = 10%` hoặc kéo dài thêm chuỗi sau năm 2002 thì xu hướng **tăng tỷ lệ phân lưu vào sông Đuống** sẽ lộ rõ hơn!",
        qa: [
          { q: "Tại sao Sơn Tây hơi giảm nhẹ (3533 → 3410) mà Thượng Cát (sông Đuống) lại TĂNG (881 → 966)?", a: "Về mặt thực tế thủy văn, do **diễn biến lòng dẫn / hạ thấp đáy sông Đuống** ở cửa phân lưu Xuân Canh khiến tỷ lệ phân lưu nước từ sông Hồng sang sông Đuống tăng dần theo thời gian (đặc biệt sau 1986)." },
          { q: "Nếu năm 1956 và 2003 bị trống, em có được gõ `0` vào Excel không?", a: "Tuyệt đối **không**! Phải bỏ trống (hoặc tách riêng) để `COUNT`, `AVERAGE`, `VAR` chỉ tính trên 46 năm thực đo." }
        ]
      },
      {
        id: "ch7_bt5",
        name: "BT5_Ha_Noi_Diem_ngoat",
        title: "Bài tập 5: Kiểm định ngẫu nhiên trạm Hà Nội — Chỉ tiêu điểm ngoặt",
        prompt: "Cho số liệu dòng chảy năm trạm Hà Nội (1956–2002, n = 47 năm; năm 2003 trống). Kiểm định tính ngẫu nhiên bằng chỉ tiêu điểm ngoặt.",
        chartType: "ch7_bt5",
        kpis: [
          { label: "Số năm có số liệu (n)", val: "47 năm" },
          { label: "Điểm ngoặt thực đếm P", val: "29 (đỉnh + đáy)" },
          { label: "Kỳ vọng E(P) / σ(P)", val: "30,00 / 2,8343" },
          { label: "Chỉ tiêu Z (|Z| ≤ 1,96)", val: "-0,3528 ✓ Ngẫu nhiên" }
        ],
        steps: [
          { col: "Là đỉnh? (cột D)", formula: "=IF(AND(C6>C5,C6>C7),1,0)", why: "Đánh dấu 1 nếu năm i lớn hơn chặt cả năm trước và năm sau." },
          { col: "Là đáy? (cột E)", formula: "=IF(AND(C6<C5,C6<C7),1,0)", why: "Đánh dấu 1 nếu năm i nhỏ hơn chặt cả năm trước và năm sau." },
          { col: "Điểm ngoặt Pᵢ (cột F)", formula: "=IF(OR(D6=1,E6=1),1,0)", why: "Tổng hợp (2 năm đầu 1956 và cuối 2002 luôn = 0 vì không có 2 lân cận)." },
          { col: "E(P), D(P), σ(P), Z", formula: "2/3*(n-2) ; (16n-29)/90 ; (P-E)/σ", why: "So sánh |Z| = 0,3528 với Z_th = NORMSINV(0.975) = 1,96." }
        ],
        conclusion: "`P = 29` rất sát kỳ vọng `E(P) = 30`, `|Z| = 0,3528 ≤ 1,96` → **Chấp nhận H₀: chuỗi dòng chảy năm trạm Hà Nội là ngẫu nhiên**.",
        qa: [
          { q: "Năm 1984 và 1985 đều bằng `2870`, em xử lý thế nào?", a: "Xét bộ 4 năm `1983–1986`: `2580 < 2870 = 2870 < 3070` (đơn điệu tăng). Theo điều kiện chặt, cả hai đều không phải đỉnh hay đáy (`P = 0`). Kể cả khi gộp 2 năm bằng nhau thành 1 (còn `n = 46`), ta có `E(P) = 29,33`, `Z = -0,12` — kết luận vẫn hoàn toàn là **ngẫu nhiên**!" }
        ]
      },
      {
        id: "ch7_bt6",
        name: "BT6_Yen_Bai_Phu_hop",
        title: "Bài tập 6: Kiểm định phù hợp P.III — Trạm Yên Bái (n = 47 năm)",
        prompt: "Kiểm định tính phù hợp của chuỗi dòng chảy năm trạm Yên Bái (1956–2002, n = 47) với phân phối P.III có X̄ = 761, Cv = 0,19, Cs = 1,5Cv.",
        chartType: "ch7_bt6",
        kpis: [
          { label: "χ² (k=8, ν=4, th=9,49)", val: "4,5745 ✓ Phù hợp" },
          { label: "χ² (k=10, FR, th=12,59)", val: "10,6596 ✓ Phù hợp" },
          { label: "KS λ (λ_th=1,36)", val: "0,5953 ✓ Phù hợp" },
          { label: "nω² (th=0,4614)", val: "0,0668 ✓ Phù hợp" }
        ],
        steps: [
          { col: "Đổi P.III → Gamma (F9..F11)", formula: "α=4/Cs²; β=0.5·Cv·Cs·X̄; x₀=X̄(1-2Cv/Cs)", why: "Cho phép tính chính xác cận khoảng bằng `GAMMAINV` và xác suất lý thuyết bằng `GAMMADIST`." },
          { col: "Phương án A: χ² với k = 8", formula: "Ei = 47/8 = 5,875 ≥ 5; COUNTIFS; CHIINV(0.05,4)", why: "Chia 8 khoảng xác suất đều (mỗi khoảng 12,5%), thỏa mãn điều kiện Ei ≥ 5 và bậc tự do ν = 8-3-1 = 4." },
          { col: "Phương án B: χ² với k = 10 (FR)", formula: "Tra sheet Bang_tra_Foster_Rubkin (Cs=0,285)", why: "Đối chiếu đúng cách làm thủ công theo bảng Foster–Rubkin (mỗi khoảng ΔP = 10%), ν = 10-3-1 = 6." },
          { col: "Kiểm chứng KS & nω² (O..T)", formula: "D=MAX|P'-P|; λ=D√N; nω²=Σ(P'-P)²", why: "Khẳng định kết quả không bị phụ thuộc vào cách chia khoảng k (so với bảng nω² trang 24 slide Ch7)." }
        ],
        conclusion: "Cả 4 cách kiểm định (`χ² k=8`, `χ² k=10`, `Smirnov–Kolmogorov`, `nω²`) đều cho giá trị nhỏ hơn rõ rệt ngưỡng tới hạn ở `α = 5%` → **Chấp nhận H₀: chuỗi Yên Bái phù hợp với phân phối P.III đã cho**.",
        qa: [
          { q: "Tại sao chọn `k = 8` làm phương án chính thay vì `k = 10`?", a: "Vì với `N = 47`: chọn `k = 8` cho tần số lý thuyết mỗi khoảng `Ei = 47/8 = 5,875 ≥ 5` (đạt đúng yêu cầu thống kê `Ei ≥ 5` và khớp gợi ý `k = 8–10` của slide). Còn `k = 10` thì `Ei = 4,7` hơi dưới 5 một chút, nhưng em vẫn làm thêm để khớp với bước tra 10% của bảng Foster–Rubkin!" },
          { q: "Tại sao $x_0 = 761(1 - 2 \\times 0{,}19 / 0{,}285) = -253{,}67 < 0$ mà vẫn dùng được P.III?", a: "Vì $C_s = 1{,}5 C_v < 2C_v$ nên điểm khởi điểm lý thuyết của P.III bị âm. Tuy nhiên ở vùng tần suất thực tế ($P = 0{,}1\\text{–}99{,}9\\%$), giá trị $Q$ đều dương lớn ($> 350\\text{ m}^3/\\text{s}$) và khớp rất tốt với 47 điểm thực đo." }
        ]
      }
    ]
  },
  {
    id: "ch8",
    label: "Chương 8",
    file: "Ket_qua/Chuong_8_Bai_tap.xlsx",
    title: "Hồi quy Hà Nội ~ Sơn Tây & Kéo dài chuỗi Kritski–Menkel",
    sheets: [
      {
        id: "ch8_bt7",
        name: "BT7_Hoi_quy_1956_1985",
        title: "Bài tập 7 (tr. 12): Đường hồi quy Hà Nội (Y) theo Sơn Tây (X) (1956–1985)",
        prompt: "Xác định thông số và viết phương trình đường hồi quy cho chuỗi số liệu 1956–1985 (n = 30 năm) của trạm Hà Nội theo trạm Sơn Tây.",
        chartType: "ch8_scatter",
        kpis: [
          { label: "Hệ số hồi quy a", val: "0,4904" },
          { label: "Hệ số tự do b", val: "928,33 m³/s" },
          { label: "Hệ số tương quan r", val: "0,7626 (R² = 58,2%)" },
          { label: "Phương trình", val: "Y = 0,4904X + 928,33" }
        ],
        steps: [
          { col: "Xᵢ-X̄, Yᵢ-Ȳ, bình phương & tích (E..I)", formula: "(Xᵢ-X̄)², (Yᵢ-Ȳ)², (Xᵢ-X̄)(Yᵢ-Ȳ)", why: "Tính thủ công từng cột trung gian theo công thức bình phương tối thiểu slide tr.11–13." },
          { col: "Tính a, b, r (N10..N12)", formula: "a=I35/G35; b=Ȳ-aX̄; r=I35/√(G35*H35)", why: "Kiểm chứng chéo khớp 100% bằng `SLOPE`, `INTERCEPT`, `CORREL` ở N14..N16." }
        ],
        conclusion: "Phương trình hồi quy là `Y = 0,4904·X + 928,33` (m³/s), với `r = 0,7626` (`R² = 58,15%`). Mức tương quan thuộc loại **khá** (`0,7 ≤ r < 0,8`), hơi thấp hơn ngưỡng chặt `0,8` vì có sự **phân lưu phức tạp sang sông Đuống** giữa Sơn Tây và Hà Nội (và năm 1978, 1981 có sai lệch đáng kể).",
        qa: [
          { q: "Nếu $r = 0{,}7626 < 0{,}8$ thì theo lý thuyết có đạt chuẩn kéo dài không?", a: "Theo tiêu chuẩn chặt ($r \\ge 0{,}8$) thì **chưa đạt hoàn toàn** (chỉ ở mức tương quan khá, tham khảo). Muốn kéo dài chính xác hơn cho Hà Nội nên dùng **cân bằng lưu lượng** $Q_{\\text{HN}} \\approx Q_{\\text{ST}} - Q_{\\text{Thượng Cát}}$ (trừ đi lưu lượng phân lưu sang sông Đuống)!" },
          { q: "Tại sao hệ số góc $a = 0{,}4904 < 1$?", a: "Vì Hà Nội nằm sau cửa phân lưu sông Đuống — khoảng $25\\text{–}30\\%$ lưu lượng từ Sơn Tây rẽ sang sông Đuống (và khi nước lớn tỷ lệ phân lưu còn tăng thêm), nên khi Sơn Tây tăng $1\\text{ m}^3/\\text{s}$ thì Hà Nội chỉ tăng trung bình $0{,}49\\text{ m}^3/\\text{s}$." }
        ]
      },
      {
        id: "ch8_bt20",
        name: "BT_Trang20_Keo_dai_So_sanh",
        title: "Bài tập (tr. 20): Kéo dài 1986–2003 & So sánh với Kritski–Menkel",
        prompt: "Kéo dài chuỗi Hà Nội giai đoạn 1986–2003 bằng PT hồi quy BT7; tính các đặc trưng của chuỗi sau kéo dài (1956–2003); tính theo PT Kritski–Menkel và so sánh với giá trị thực.",
        chartType: "ch8_ext",
        kpis: [
          { label: "Ȳ: Kéo dài | KM | Thực", val: "2638,3 | 2638,3 | 2625,1" },
          { label: "σ: Kéo dài | KM | Thực", val: "308,0 | 335,9 | 359,0" },
          { label: "Cv: Kéo dài | KM | Thực", val: "0,1168 | 0,1273 | 0,1368" },
          { label: "Lệch σ (Kéo dài vs Thực)", val: "-14,2% (bị co!)" }
        ],
        steps: [
          { col: "Kéo dài 1986–2003 (E35..E52)", formula: "=$N$10*C35 + $N$11", why: "Thay lưu lượng Sơn Tây 1986–2003 vào PT hồi quy; ghép với 30 năm thực đo thành chuỗi N = 48 năm." },
          { col: "PT Kritski–Menkel chuẩn & slide", formula: "Ȳ_N = Ȳ_n + r(σ_yn/σ_xn)(X̄_N - X̄_n)", why: "Tính cả 2 biến thể: mẫu σ_xn (chuẩn, = 2638,30) và mẫu σ_xN (nguyên văn slide tr.19, = 2638,46)." },
          { col: "Phương sai Kritski–Menkel", formula: "σ_yN² = σ_yn² / [1 - r²(1 - σ_xn²/σ_xN²)]", why: "Kéo dài trực tiếp phương sai mà không làm mất phần dao động ngẫu nhiên quanh đường hồi quy." }
        ],
        conclusion: "Đây là minh chứng thực tế **cực hay** cho lý thuyết slide Ch8:\n1. **Trị trung bình** kéo dài hồi quy và K-M chuẩn **trùng khớp (`2638,30`)**, chỉ lệch `+0,50%` so với thực đo 47 năm (`2625,11 m³/s`).\n2. **Độ lệch chuẩn `σ`** của chuỗi kéo dài trực tiếp (`308,05`) **bị thu hẹp `-14,2%`** so với thực đo (`359,03`).\n3. **Kritski–Menkel** cho `σ = 335,88` (`Cv = 0,1273`), **gần thực đo hơn hẳn**!",
        qa: [
          { q: "Kéo dài từ 1986–2003 là 18 năm trên nền 30 năm thực đo — có vi phạm quy định $\\le 1/3$ của slide Ch9 không?", a: "Có! $18 / 30 = 60\\% > 33{,}3\\%$ (vi phạm quy định $\\le 1/3$ của slide Ch9, dù vẫn đạt quy định $\\le 100\\%$ của TCVN 13615:2022). Đây là bài tập minh họa để thấy rõ sự suy giảm $\\sigma$ khi kéo dài trực tiếp quá nhiều năm bằng hồi quy." },
          { q: "Tại sao $\\bar{Y}$ của K-M chuẩn (`2638,30`) lại bằng y hệt trung bình chuỗi kéo dài 48 năm?", a: "Do đẳng thức toán học: $r\\frac{\\sigma_{yn}}{\\sigma_{xn}} = a$. Khi lấy trung bình 30 năm thực đo cộng 18 năm bằng $aX_i + b$, kết quả rút gọn đại số **đúng bằng** $\\bar{Y}_n + a(\\bar{X}_N - \\bar{X}_n)$!" }
        ]
      }
    ]
  },
  {
    id: "ch9",
    label: "Chương 9",
    file: "Ket_qua/Chuong_9_Thuc_hanh.xlsx",
    title: "Thực hành Quảng Bình (9 trạm) & Đường lũy tích hiệu số",
    sheets: [
      {
        id: "ch9_qb",
        name: "TH_Quang_Binh",
        title: "Mục 9.9: Bảng chuẩn dòng chảy năm tỉnh Quảng Bình (9 trạm)",
        prompt: "Từ bảng số liệu 9 trạm tỉnh Quảng Bình (slide Ch9 tr. 21), kiểm chứng, hiệu đính đơn vị, quy đổi các đặc trưng chuẩn và lập quan hệ Y₀ ~ X₀ phục vụ vẽ bản đồ đẳng trị.",
        chartType: "ch9_qb",
        kpis: [
          { label: "Y₀ BQ gia quyền F", val: "1601,96 mm" },
          { label: "M₀ BQ gia quyền F", val: "50,78 l/s·km²" },
          { label: "Tương quan Y₀ ~ X₀", val: "r = 0,9177 (rất chặt!)" },
          { label: "Lỗi bắt được trên slide", val: "Q₀ → thực chất là M₀!" }
        ],
        steps: [
          { col: "α₀ tính lại (I) & Z₀ (J)", formula: "=F5/E5 ; =E5-F5", why: "Kiểm tra khớp 100% α₀ trên slide (0,66–0,76) và tính bốc hơi chuẩn Z₀ = X₀ - Y₀ (TB 699,9 mm)." },
          { col: "Mô-đun M₀ (K) & Q₀ thực (L)", formula: "=F5/31.546 ; =K5*D5/1000", why: "Phát hiện cột cuối slide (48,72; 43,333; ...) chính là M₀ = Y₀/31,546 (l/s·km²), KHÔNG phải Q₀ (m³/s)!" },
          { col: "Tổng lượng W₀ (M) & Y₀·F (N)", formula: "=F5*D5/1000000 ; =F5*D5", why: "Tính tổng lượng (km³/năm) và chuẩn bị tử số cho bình quân gia quyền Σ(Y₀·F)/ΣF." },
          { col: "Hồi quy Y₀ ~ X₀ (rows 16..27)", formula: "Y₀ = 0,9176·X₀ - 509,54", why: "Chứng minh tương quan mưa – dòng chảy rất chặt (r = 0,9177), giải thích vì sao phải dùng bản đồ mưa (slide 22) hỗ trợ vẽ bản đồ dòng chảy (slide 23)." }
        ],
        conclusion: "1) **Lỗi quan trọng nhất ở bảng tr. 21:** Cột cuối ghi nhầm `Q₀ (m³/s)` nhưng thực chất là **`M₀ (l/s·km²)`** (vì Troóc `F=214 km²` không thể có lưu lượng `43,3 m³/s` gần bằng Ba Đồn `F=3462 km²` `46,6 m³/s`! Lưu lượng thực: Troóc = `9,27 m³/s`, Ba Đồn = `161,32 m³/s`). Ngoài ra slide viết sai chính tả `Giang Gianh` (Sông Gianh) và `Kiếng Giang` (Kiến Giang).\n2) Tương quan $Y_0 \\sim X_0$ rất chặt (`r = 0,9177`), $\\alpha_0$ dao động `0,66–0,76` (khá cao do Quảng Bình địa hình dốc, mưa lớn, ít bốc hơi).",
        qa: [
          { q: "Làm sao em biết chắc cột cuối slide tr. 21 là $M_0$ chứ không phải $Q_0$?", a: "Hai cách chứng minh ngay: *(1) Định tính:* Troóc diện tích `214 km²` mà `43,33`, Ba Đồn diện tích lớn gấp 16 lần (`3462 km²`) mà chỉ `46,60` — vô lý nếu là lưu lượng $Q_0$! *(2) Định lượng:* Lấy $Y_0$ chia cho cột cuối ở **cả 9 trạm** đều ra đúng `31,546` (tức số triệu giây trong 1 năm ≈ `31,536–31,557`, có xét năm nhuận!)." },
          { q: "Lưu ý khi tính tổng diện tích `ΣF = 12.766 km²` ở bảng 9 trạm — có được nói diện tích Quảng Bình là 12.766 km² không?", a: "**KHÔNG!** Vì các trạm nằm lồng nhau trên cùng một hệ thống sông (VD Đồng Tâm và Mai Hoá nằm *bên trong* lưu vực Ba Đồn; Lệ Thuỷ nằm *bên trong* Đồng Hới), nên cộng `ΣF` bị **trùng lặp diện tích** (diện tích tự nhiên Quảng Bình chỉ khoảng ~8.000 km²)." }
        ]
      },
      {
        id: "ch9_mass",
        name: "TH_Duong_luy_tich_Ch9",
        title: "Mục 9.2–9.3: Sai số chuẩn & Đường lũy tích hiệu số (Sơn Tây 48 năm)",
        prompt: "Thực hành công thức sai số tương đối σₙ và đánh giá tính đại biểu K_cp bằng đường lũy tích hiệu số trên chuỗi 48 năm Sơn Tây.",
        chartType: "ch9_mass",
        kpis: [
          { label: "Chuẩn Q₀ (48 năm)", val: "3486,77 m³/s" },
          { label: "Sai số σₙ = Cv/√n·100%", val: "2,17% (≤ 5% ✓)" },
          { label: "K_cp (1956–1985)", val: "1,0133 (hơi thiên lớn)" },
          { label: "K_cp (1986–2003)", val: "0,9779 (hơi thiên nhỏ)" }
        ],
        steps: [
          { col: "Kᵢ, Kᵢ - 1 (cột D, E)", formula: "=C5/$J$6 ; =D5-1", why: "Tính độ lệch hệ số mô-đun từng năm so với mức trung bình 1." },
          { col: "Sₘ = Σ(Kᵢ - 1) & Sₘ/Cv (F, G)", formula: "=SUM($E$5:E5) ; =F5/$J$8", why: "Cộng dồn từ năm đầu đến năm thứ m; điểm cuối S₄₈ bắt buộc bằng 0." },
          { col: "d_cp & K_cp (J, K)", formula: "d_cp=(S_c-S_đ)/n ; K_cp=1+d_cp", why: "Kiểm tra tính đại biểu của 2 thời đoạn con trước và sau 1986." }
        ],
        conclusion: "Sai số tương đối `σₙ = 2,17% ≤ 5%` → chuỗi 48 năm Sơn Tây đủ độ chính xác cao để xác định chuẩn dòng chảy năm. Giai đoạn 1956–1985 có `K_cp = 1,0133` (hơi thiên nhiều nước +1,3%), giai đoạn 1986–2003 có `K_cp = 0,9779` (hơi thiên ít nước -2,2%).",
        qa: [
          { q: "Nếu em vẽ đường lũy tích hiệu số cho toàn chuỗi 48 năm mà thấy điểm cuối `S₄₈ = +2,5` thì sao?", a: "Chắc chắn là **tính sai** (hoặc đang dùng $Q_0$ của *một chuỗi khác/dài hơn* làm gốc, chứ không phải $Q_0$ trung bình của chính 48 năm đó), vì theo toán học $\\sum_{i=1}^n (Q_i/\\bar{Q}_n - 1) \\equiv 0$!" }
        ]
      }
    ]
  }
];
