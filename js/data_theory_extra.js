window.TEXTBOOK_TYPOS = [
  {
    where: "PTTV_Ch9 (tr. 4) & NTS 2003 (CT 4.6)",
    printed: "$n = \\dfrac{C_v^2 \\cdot 10^4}{\\sigma_n}$ (thiếu bình phương ở mẫu)",
    correct: "$n = \\dfrac{C_v^2 \\cdot 10^4}{\\sigma_n^2}$",
    why: "Suy trực tiếp từ $\\sigma_n = \\frac{C_v}{\\sqrt{n}} \\cdot 100$ khi bình phương hai vế. Nếu quên bình phương $\\sigma_n$ sẽ tính ra $n$ lớn gấp 5–10 lần!"
  },
  {
    where: "PTTV_Ch9 (tr. 21) — Bảng Quảng Bình",
    printed: "Cột cuối ghi $Q_0\\ (\\text{m}^3/\\text{s})$ (48,72; 43,333; ...)",
    correct: "Thực chất là mô-đun $M_0\\ (\\text{l/s}\\cdot\\text{km}^2)$",
    why: "Mọi số ở cột đó đều bằng $Y_0 / 31{,}546$. Muốn ra lưu lượng $Q_0$ phải nhân $M_0 \\cdot F / 1000$."
  },
  {
    where: "PTTV_Ch9 (tr. 13) & NTS 2003 (CT 4.8)",
    printed: "Chữ \"đẳng chị\"; và CT 4.8 ghi $K_{tb}-1 = \\frac{l_d - l_c}{m}$",
    correct: "\"đẳng trị\"; và $K_{tb}-1 = \\dfrac{S_c - S_{\\text{đ}}}{m}$ (cuối trừ đầu)",
    why: "Đường lũy tích đi lên ($S_c > S_{\\text{đ}}$) là nhóm năm nhiều nước ($K_{tb} > 1$), nên bắt buộc phải lấy **cuối trừ đầu**."
  },
  {
    where: "PTTV_Ch6 (tr. 1) & GTPTTK (Nguyễn Hữu Khải)",
    printed: "Tsegodaev: $P = \\dfrac{m - 0{,}3}{n - 0{,}4}\\cdot 100\\%$",
    correct: "$P = \\dfrac{m - 0{,}3}{n + 0{,}4}\\cdot 100\\%$",
    why: "Từ công thức chung $\\frac{m - b}{n + 1 - 2b}$ với $b = 0{,}3 \\Rightarrow n + 1 - 0{,}6 = n + 0{,}4$ (đúng như QP-77 & TCVN 13615:2022)."
  },
  {
    where: "PTTV_Ch5 (tr. 21) — Kritski–Menkel",
    printed: "$\\mu_3$ bị dính $-3$ vào mẫu số và gõ nhầm $\\Gamma(\\alpha+3b)$ ở số hạng 2",
    correct: "$\\mu_3 = \\dfrac{\\Gamma^2(\\alpha)\\Gamma(\\alpha+3b)}{[\\Gamma(\\alpha+b)]^3} - 3\\dfrac{\\Gamma(\\alpha)\\Gamma(\\alpha+2b)}{[\\Gamma(\\alpha+b)]^2} + 2$",
    why: "Suy từ khai triển $\\mu_3 = E[(K-1)^3] = E[K^3] - 3E[K^2] + 2$ với $E[K] = 1$."
  },
  {
    where: "PTTV_Ch7 (tr. 13 & tr. 21)",
    printed: "Bảng $F_{th}$ không ghi bậc tự do (3,84); CT $\\chi^2$ ghi mẫu $p_i^2$",
    correct: "Tra $F_{th}$ theo đúng $(k_x, k_y, \\alpha)$; mẫu $\\chi^2$ là $p_i$ (không bình phương)",
    why: "$3{,}84$ là $\\chi^2_{0{,}05}(1) = F_{0{,}05}(1,\\infty)$, không dùng chung cho mọi $(k_x, k_y)$."
  },
  {
    where: "PTTV_Ch8 (tr. 19) — Kritski–Menkel",
    printed: "$\\bar{y}_N = \\bar{y}_n + r\\dfrac{\\sigma_{yn}}{\\sigma_{xN}}(\\bar{x}_N - \\bar{x}_n)$",
    correct: "Kinh điển (NTS 2003 / QP-77): mẫu là $\\sigma_{xn}$ (hoặc $\\frac{\\sigma_{yN}}{\\sigma_{xN}}$)",
    why: "Với $\\sigma_{yn}/\\sigma_{xn} = a/r$ thì $\\bar{y}_N$ khớp hoàn toàn trung bình chuỗi kéo dài bằng hồi quy. Nên biết cả hai!"
  },
  {
    where: "PTTV_Ch4 (tr. 18–22) vs Ch7 (tr. 30)",
    printed: "Ch4 chia $n$ cho $\\sigma^2, C_v, C_s$; Ch7 chia $n-1$ và $n-3$",
    correct: "Mẫu thực tế hữu hạn nên dùng ước lượng hiệu chỉnh ($n-1$, $n-3$)",
    why: "Trong Excel Ch4 mình trình bày cả 2 cột song song để bạn trả lời trôi chảy dù thầy hỏi theo chương nào."
  }
];

window.THEORY_EXTRA = {
  1: {
    chapter: "Chương 1",
    difficulty: 2,
    flashKeys: ["Gộp nhân tố phụ vào hệ số A", "y = A/(F+1)^n → ln y = ln A - n·ln(F+1)", "y = A₁x + b", "Ứng dụng: công thức triết giảm lũ, chuẩn & Cv"],
    intuition: "Hãy tưởng tượng bạn muốn tính lưu lượng lũ của một con suối, nhưng dòng chảy phụ thuộc cùng lúc vào hàng chục thứ: mưa, diện tích, độ dốc, đất, rừng, ao hồ, hình dạng lưu vực... Không thể viết 1 công thức chứa đủ 15 biến cùng lúc. **Phương pháp hệ số tổng hợp** làm rất thông minh: *giữ lại 1–2 biến mạnh nhất, dễ đo nhất* (như diện tích $F$ hoặc mưa $x$), rồi **nhét tạm tất cả các nhân tố còn lại vào 1 chiếc hộp gọi là $A$** (hệ số địa lý tổng cộng). Tiếp theo dùng **logarit** để biến đường cong lũy thừa $y = A/(F+1)^n$ thành đường thẳng, đọc $A$ và $n$ từ đồ thị thực đo. Muốn chính xác hơn nữa thì lại \"mở hộp $A$\" bóc tách tiếp theo từng vùng!",
    keyTip: "Đừng quên bước **logarit hóa** $\\ln y = \\ln A - n\\ln(F+1)$ — đó là cách thực tế để tìm $A$ (đoạn chắn trục tung) và $n = \\tan\\alpha$ (hệ số góc) trên đồ thị!",
    probes: [
      { q: "Trong công thức $y = A/(F+1)^n$, tại sao người ta viết $(F+1)$ chứ không viết $F$?", a: "Để tránh trường hợp khi diện tích lưu vực rất nhỏ ($F \\to 0$) thì mẫu số tiến tới $0$ làm $y \\to \\infty$ (phi vật lý). Cộng thêm hằng số $1$ giúp $y$ vẫn hữu hạn bằng $A$ khi $F \\to 0$." },
      { q: "Hạn chế lớn nhất của phương pháp hệ số tổng hợp là gì?", a: "Hệ số $A$ gộp nhiều nhân tố địa lý lại nên chỉ mang tính kinh nghiệm theo từng vùng đồng nhất; nếu áp dụng sang vùng khác điều kiện khí hậu/mặt đệm (hoặc lưu vực có yếu tố cục bộ mạnh như karst, hồ lớn) thì sai số sẽ cao nếu không hiệu chỉnh." }
    ]
  },
  2: {
    chapter: "Chương 1 & 9",
    difficulty: 2,
    flashKeys: ["Cơ sở: tính tất định & phân vùng địa lý", "7 tiêu chuẩn chọn LVTT (r ≥ 0,8; F ≤ 5–10 lần; ΔH ≤ 300m)", "PP hệ số M̄ = M̄a·Mtb/Mtba & hồi quy", "Kéo dài Cv theo Kritski–Menkel"],
    intuition: "Ý tưởng cốt lõi giống như *\"nhìn nhà hàng xóm để đoán nhà mình\"*. Hai lưu vực nằm cạnh nhau, đón cùng kiểu gió mưa, cùng độ cao, cùng loại đất rừng thì dòng chảy sẽ lên xuống **đồng nhịp** với nhau. Nếu sông mình mới đo được 5–10 năm (hoặc chưa đo năm nào), ta mượn nhịp dao động của sông hàng xóm đã đo 40–50 năm để suy ngược lại. Lưu ý: giống nhau về **hình thức địa lý** mới là điều kiện cần; điều kiện **khách quan nhất** là 2 chuỗi phải **dao động đồng bộ** ($r \\ge 0{,}8$) trong thời kỳ đo song song!",
    keyTip: "Khi thầy hỏi \"nếu 2 lưu vực cạnh nhau nhưng 1 bên toàn đá vôi karst, 1 bên đất sét thì có chọn làm tương tự không?\" → **KHÔNG**, vì vi phạm điều kiện đồng nhất địa chất thủy văn (chế độ thấm và trữ ngầm khác hẳn).",
    probes: [
      { q: "Tiêu chuẩn nào là khách quan và quan trọng nhất khi chọn lưu vực tương tự?", a: "Tính đồng bộ dao động dòng chảy theo thời gian trong giai đoạn đo song song, thể hiện định lượng qua hệ số tương quan cặp $r \\ge 0{,}8$, khống chế $70\\text{–}80\\%$ biên độ dao động và đa số điểm lệch $\\le 15\\%$." },
      { q: "Tại sao tỷ số diện tích không được chênh quá 5–10 lần?", a: "Vì khi diện tích chênh quá lớn, vai trò điều tiết của tầng nước ngầm, khả năng phủ đều của trận mưa và thời gian tập trung nước khác nhau rất nhiều → hệ số biến đổi $C_v$ và nhịp dao động không còn đồng bộ." }
    ]
  },
  3: {
    chapter: "Chương 3",
    difficulty: 1,
    flashKeys: ["Định luật bảo toàn vật chất", "Tổng quát: X+Z₁+Y₁+W₁-(Z₂+Y₂+W₂) = ±ΔU", "Kín: X = Y+Z±ΔU | Hở: X = Y+Z±ΔW±ΔU", "Nhiều năm: X₀ = Y₀+Z₀ (kín), ΔW₀ ≠ 0 (hở)"],
    intuition: "Cân bằng nước đơn giản hệt như **quản lý tài khoản ngân hàng**: *Tiền thu vào − Tiền chi ra = Tiền còn dư thêm (hoặc hụt đi)*. Ở lưu vực: thu vào là mưa $X$, ngưng tụ $Z_1$, nước từ nơi khác chảy tới ($Y_1, W_1$); chi ra là bốc hơi $Z_2$, nước chảy đi ($Y_2, W_2$); dư/hụt là $\\pm\\Delta U$ (nước tích trong đất, hồ, tuyết, ngầm). **Điểm hay nhầm:** Tại sao nhiều năm $\\Delta U_0 \\to 0$ mà $\\Delta W_0$ lại **KHÔNG** tiến về $0$? Vì $\\Delta U$ là \"két tích nước\" bên trong lưu vực — năm lũ đầy lên ($+$), năm hạn vơi đi ($-$), trung bình nhiều năm bù trừ về $0$. Còn $\\Delta W$ là nước ngầm **chảy xuyên ranh giới** sang lưu vực khác (do thế nằm tầng đá vôi/karst dốc 1 chiều), năm nào cũng mất (hoặc cũng nhận) theo 1 chiều nên không tự triệt tiêu!",
    keyTip: "Luôn nhắc câu: *\"Mọi thành phần phải quy về cùng một đơn vị (mm, m³ hoặc m³/s)\"* — quên câu này dễ bị thầy vặn!",
    probes: [
      { q: "Làm sao phân biệt lưu vực kín và lưu vực hở? Tại sao tính cho 1 tháng thì không được bỏ ΔU?", a: "Lưu vực kín có đường phân thủy mặt trùng đường phân thủy ngầm ($\\Delta W = 0$); lưu vực hở thì không trùng (thường là lưu vực nhỏ hoặc vùng karst). Tính cho 1 tháng/1 mùa không được bỏ $\\Delta U$ vì sự tích trữ/nhả ẩm của đất giữa mùa mưa và mùa khô chiếm tỷ trọng rất lớn." },
      { q: "Nhớ vài con số cán cân nước Việt Nam để ví dụ không?", a: "Theo NTS (2005): mưa TB năm nội địa $\\approx 1957\\text{ mm}$ ($647\\text{ km}^3$), dòng chảy nội địa $\\approx 974\\text{ mm}$ ($331\\text{ km}^3$, hệ số dòng chảy $\\approx 0{,}50$), bốc hơi $\\approx 983\\text{ mm}$ ($316\\text{ km}^3$). Tính cả $\\approx 522\\text{ km}^3$ nước ngoại lai (chủ yếu Mê Kông, Hồng), tổng nước sông ngòi $\\approx 835\\text{ km}^3$/năm." }
    ]
  },
  4: {
    chapter: "Chương 2",
    difficulty: 2,
    flashKeys: ["3 giai đoạn theo Befanhi: Tạo dòng → Sườn dốc (4 dạng) → Sông ngòi (2 pha)", "Cân bằng vật chất (PT liên tục) & năng lượng", "Bản chất vật lý: quá trình liên tục", "PT tổng quát: ∂Q/∂x + ∂ω/∂t = q_nhập & CT căn nguyên Qᵢ = Σ Pₖfᵢ₋ₖ₊₁"],
    intuition: "Hãy theo chân **1 giọt mưa** từ lúc rơi xuống núi đến khi ra biển: **(1) Tạo dòng:** Rơi xuống đất; nếu mưa mạnh hơn đất hút ($a > i$) thì nước đọng chảy tràn ngay; nếu mưa nhỏ hơn ($a \\le i$) thì đất hút sạch, chờ khi đất no nước (bão hòa) mới chảy tràn. **(2) Sườn dốc:** Nước trượt xuống khe suối theo 4 \"con đường\" (treo trên mặt khi mưa lớn, tràn mặt khi đất bão hòa, luồn trong lớp cuội sỏi, hoặc rỉ trong đất tơi xốp). **(3) Sông ngòi:** Gom vào khe suối nhỏ (sông cơ sở) rồi hợp lưu thành cả hệ thống sông lớn. Dù đổi hình thức liên tục, **tất cả các phương trình đều có chung một khung $\\frac{\\partial Q}{\\partial x} + \\frac{\\partial \\omega}{\\partial t} = q$** — đó chính là phương trình liên tục!",
    keyTip: "Khi hỏi \"phương trình tổng quát\", đọc **cả hai**: PT vi phân liên tục $\\frac{\\partial Q}{\\partial x} + \\frac{\\partial \\omega}{\\partial t} = q_{\\text{nhập}}(x,t)$ VÀ công thức căn nguyên dòng chảy $Q_i = \\sum_{k=1}^i P_k f_{i-k+1}$ để ăn trọn điểm.",
    probes: [
      { q: "Dòng chảy treo khác dòng chảy tràn ở điểm cốt lõi nào?", a: "Dòng chảy treo xuất hiện do *cường độ mưa vượt cường độ thấm* ($a > i$) dù tầng đất bên dưới **chưa bão hòa**. Dòng chảy tràn xuất hiện dù mưa nhỏ hơn thấm ($a < i$) nhưng *tổng lượng mưa đã vượt độ rỗng tầng đất* ($X > \\delta H$), làm đất **bão hòa hoàn toàn** nên mưa rơi bao nhiêu tràn hết bấy nhiêu ($\\eta = 1$)." },
      { q: "Ý nghĩa của $P_k$ và $f_{i-k+1}$ trong công thức căn nguyên $Q_i = \\sum P_k f_{i-k+1}$ là gì?", a: "Chia lưu vực thành các dải chảy đẳng thời $f_1, f_2, \\dots$ (nước từ $f_1$ mất 1 đơn vị thời gian tới cửa ra, $f_2$ mất 2...). Tại thời điểm $i$, lưu lượng cửa ra là tổng nước của trận mưa đợt 1 từ dải xa $f_i$, cộng đợt 2 từ dải $f_{i-1}$, ..., cộng đợt $i$ từ dải gần $f_1$." }
    ]
  },
  7: {
    chapter: "Chương 2",
    difficulty: 2,
    flashKeys: ["Sông cơ sở: hình chữ nhật L × B (B = 2l)", "Cân bằng nước trên đoạn dx trong dt → ∂Q/∂x + ∂ω/∂t = q(t)", "Hệ thống sông: n = B(x)/(2l) = α·B(x) sông cơ sở", "PT: ∂Q/∂x + ∂ω/∂t = α·B(x)·q(t)"],
    intuition: "Ý nghĩa từng số hạng trong $\\frac{\\partial Q}{\\partial x} + \\frac{\\partial \\omega}{\\partial t} = q(t)$: xét một đoạn mương dài $dx$. Lượng nước sườn đổ thêm vào là $q(t)$ chia đi đâu? **Đi 2 nơi thôi:** một phần làm *tăng lưu lượng chảy thoát ra đầu dưới* so với đầu trên ($\\frac{\\partial Q}{\\partial x}$), phần còn lại làm *dâng mực nước / phình to tiết diện ướt* ngay trong đoạn mương đó ($\\frac{\\partial \\omega}{\\partial t}$)! Sang hệ thống sông lớn, ta cắt ngang lưu vực bề rộng $B(x)$, cứ mỗi dải rộng $2l$ là có 1 con suối cơ sở, nên có $n = B(x)/(2l) = \\alpha B(x)$ con suối cùng đổ nước vào!",
    keyTip: "Chứng minh trên bảng rất ngắn (chỉ 3 dòng!): viết PT (1) $Q_1 dt + \\frac{\\partial Q}{\\partial x}dxdt = Q_2 dt$ và PT (2) $Q_1 dt + q(t)dxdt - \\frac{\\partial \\omega}{\\partial t}dxdt = Q_2 dt$, cho vế trái bằng nhau rồi chia $dxdt$. Chú ý dấu **trừ** trước $\\frac{\\partial \\omega}{\\partial t}$ ở PT (2)!",
    probes: [
      { q: "Tại sao mật độ lưới sông $\\alpha$ lại bằng $\\frac{1}{2l}$?", a: "Vì theo định nghĩa $\\alpha = \\frac{\\sum L}{F}$. Một lưu vực sông cơ sở hình chữ nhật dài $L$, gồm 2 sườn dốc mỗi bên rộng $l$ nên diện tích $F = L \\cdot 2l$. Suy ra $\\alpha = \\frac{L}{2l \\cdot L} = \\frac{1}{2l}$ (đơn vị $\\text{km}^{-1}$ hay $\\text{km/km}^2$)." },
      { q: "Nếu giả thiết $v = \\text{const}$ thì phương trình biến đổi ra sao và giả thiết này có hoàn toàn đúng thực tế không?", a: "Vì $Q = \\omega v$, thay vào được $v\\frac{\\partial \\omega}{\\partial x} + \\frac{\\partial \\omega}{\\partial t} = q(t)$. Thực tế $v$ thay đổi theo mực nước/độ dốc, nhưng giả thiết $v \\approx \\text{const}$ (tuyến tính hóa) giúp giải được nghiệm giải tích đơn giản bằng phương pháp đặc trưng (ra công thức Befanhi)." }
    ]
  },
  8: {
    chapter: "Chương 2",
    difficulty: 1,
    flashKeys: ["7 đặc trưng: Q, W, q(M), y, chuẩn, K, η", "q = 1000·Q/F (l/s·km²)", "y = W/(10³·F) (mm)", "1 năm: y = 31,5·q ⇔ q = 0,0317·y; chung: y = q·N"],
    intuition: "Chỉ cần nhớ **1 công thức đổi đơn vị gốc** là tự suy ra hết, không sợ nhầm hệ số 1000: $1\\text{ km}^2 = 10^6\\text{ m}^2$, $1\\text{ mm} = 10^{-3}\\text{ m} \\Rightarrow$ trải $1\\text{ mm}$ nước lên $1\\text{ km}^2$ được $10^3\\text{ m}^3$ (tức $1000\\text{ m}^3$). Và $1\\text{ năm} = 365 \\times 86400 = 31{,}536 \\times 10^6\\text{ s} \\approx 31{,}5\\text{ triệu giây}$. Nên nếu $q = 1\\text{ l/s}\\cdot\\text{km}^2$, trong 1 năm chảy được $31{,}5 \\times 10^6\\text{ lít} = 31{,}5 \\times 10^3\\text{ m}^3$ trên $1\\text{ km}^2$ $\\Rightarrow$ lớp nước cao đúng **$31{,}5\\text{ mm}$**! (Còn $1/31{,}5 \\approx 0{,}0317$.)",
    keyTip: "Thầy rất hay hỏi: *\"Muốn so sánh sông Hồng và sông Gianh xem sông nào giàu nước hơn thì dùng đặc trưng nào?\"* → Dùng **$M$ hoặc $y$** (vì đã khử diện tích $F$), tuyệt đối không dùng $Q$ hay $W$!",
    probes: [
      { q: "Tính nhẩm nhanh: lưu vực $F = 1000\\text{ km}^2$ có $Q_0 = 50\\text{ m}^3/\\text{s}$ thì $M_0$ và $y_0$ bằng bao nhiêu?", a: "$M_0 = \\frac{1000 \\times 50}{1000} = 50\\text{ l/s}\\cdot\\text{km}^2$. $y_0 = 31{,}5 \\times 50 = 1575\\text{ mm/năm}$." },
      { q: "Hệ số dòng chảy $\\eta = y/x$ có bao giờ lớn hơn 1 không?", a: "Về lý thuyết trên lưu vực kín nhiều năm thì $0 \\le \\eta \\le 1$. Tuy nhiên trong 1 thời đoạn ngắn (hoặc lưu vực hở có nguồn nước ngầm/băng tuyết tan/chuyển nước từ nơi khác đổ vào) thì $\\eta$ tính toán có thể tạm thời lớn hơn 1." }
    ]
  },
  9: {
    chapter: "Chương 4",
    difficulty: 2,
    flashKeys: ["Hai tính chất: tất định + ngẫu nhiên", "Minh chứng: phân bố gần 68-95-99,7%, tự tương quan r₁ nhỏ", "Luật số lớn & Định lý giới hạn trung tâm", "3 điều kiện chuỗi: Ngẫu nhiên/độc lập, Đồng nhất, Đại biểu"],
    intuition: "Tại sao thủy văn vừa dùng phương trình vật lý vừa dùng thống kê? Vì dòng chảy **mang 2 bộ mặt**: *tất định* (hè lũ, đông cạn — ai cũng biết) và *ngẫu nhiên* (không ai biết chính xác năm 2030 đỉnh lũ Sơn Tây là bao nhiêu $\\text{m}^3/\\text{s}$). Khi ta lấy mỗi năm 1 con số (VD $Q_{\\text{tb năm}}$), yếu tố mùa bị khử, chỉ còn biến động ngẫu nhiên giữa các năm — tựa như mỗi năm thiên nhiên \"rút thăm\" 1 con số từ một hộp phân bố xác suất cố định! Nhưng muốn kết quả rút thăm tin cậy thì phải đủ 3 điều kiện: **độc lập** (năm nay không kéo năm sau), **đồng nhất** (không bị ai tráo hộp giữa chừng — như xây hồ chứa), **đại biểu** (rút đủ nhiều năm, cả lũ lẫn hạn).",
    keyTip: "Đừng quên phân biệt: dòng chảy **ngày/tháng** có tự tương quan mạnh (không độc lập), còn dòng chảy **năm** và **đỉnh lũ năm** mới thỏa mãn tốt tính độc lập!",
    probes: [
      { q: "Khi nào tính đồng nhất của chuỗi số liệu bị phá vỡ?", a: "Khi xây dựng hồ chứa lớn, chuyển nước, đô thị hóa mạnh, phá rừng hàng loạt, dời vị trí trạm đo hoặc thay đổi phương pháp đo đạc/chỉnh biên (như mốc hồ Hòa Bình 1986 ở BT3 Ch7)." },
      { q: "Nếu áp dụng thống kê cho chuỗi dòng chảy trung bình ngày có được không?", a: "Không nên trực tiếp, vì dòng chảy ngày mang tính chu kỳ mùa rõ rệt và phụ thuộc chặt vào ngày hôm trước (tự tương quan rất lớn), vi phạm giả thiết độc lập và đồng nhất." }
    ]
  },
  10: {
    chapter: "Chương 4",
    difficulty: 1,
    flashKeys: ["Tổng thể: vô hạn, thông số cố định (mₓ, σ)", "Mẫu: hữu hạn n phần tử, ước lượng thay đổi, có sai số lấy mẫu", "3 yêu cầu chọn mẫu: đồng nhất, độc lập, đại biểu", "3 cách chọn: AM, PD/POT, Trạm-năm"],
    intuition: "Hãy ví **tổng thể** là toàn bộ dòng chảy của sông Hồng suốt hàng chục nghìn năm (quá khứ + tương lai — ta không bao giờ đo hết được). **Mẫu** chỉ là 48 năm ta đo được (1956–2003, $n = 48$). Giống như nếm 1 thìa canh (mẫu) để đoán cả nồi canh (tổng thể): nếu khuấy không đều thì thìa canh bị lệch (**sai số lấy mẫu**). Vì vậy trong thủy văn mới cần 3 yêu cầu chọn mẫu!",
    keyTip: "Chuỗi vượt ngưỡng (POT) giúp tăng cỡ mẫu $n$ khi chuỗi ngắn, nhưng **khó đảm bảo độc lập** (vì 2 đỉnh lũ cách nhau 2 ngày có thể thuộc cùng 1 đợt bão — phải chọn đỉnh cách nhau tối thiểu vài ngày/có chân lũ tách biệt).",
    probes: [
      { q: "Trong công thức tính, làm sao ký hiệu phân biệt tham số tổng thể và mẫu?", a: "Tổng thể dùng $m_x$ (hay $a$), $\\sigma^2, C_v, C_s$ (hằng số thực); mẫu dùng $\\bar{x}, S^2$ (ước lượng thay đổi theo từng mẫu)." },
      { q: "Phương pháp trạm–năm dùng khi nào và cần điều kiện gì?", a: "Dùng khi mỗi trạm có chuỗi quá ngắn nhưng cần tính lũ/mưa cực hiếm (VD 5 trạm × 20 năm = 100 trạm-năm). Đòi hỏi các trạm phải **đồng nhất** về khí hậu–thủy văn nhưng **độc lập** về thời điểm xuất hiện cực trị (không cùng bị 1 trận bão phủ lên)." }
    ]
  },
  11: {
    chapter: "Chương 4",
    difficulty: 1,
    flashKeys: ["Tần suất p = m/n·100% (1 cấp riêng, tổng = 100%)", "Tần suất lũy tích P = cộng dồn (vượt P(X≥x) hoặc không vượt F(x))", "Thủy văn mặc định nói 'tần suất' = tần suất vượt", "Ví dụ Sơn Tây 16 năm: cấp 3500–4000 có p=25%, P_vượt=43,7%"],
    intuition: "Khi nói *\"lũ tần suất $P = 1\\%$ là $Q = 20.000\\text{ m}^3/\\text{s}$\"*, đó là **tần suất lũy tích vượt**, nghĩa là trung bình 100 năm có **1 năm lũ lớn hơn hoặc bằng $20.000$** (chứ KHÔNG phải đúng bằng $20.000$!). Trong thiết kế đê/đập, người ta luôn quan tâm tần suất vượt $P(X \\ge x)$ vì nước **bằng hoặc cao hơn** mực thiết kế mới tràn đập!",
    keyTip: "Liên hệ chu kỳ lặp lại $T$: khi $P \\le 50\%$ (lũ), $T = 100/P$ (VD $P = 1\\% \\Rightarrow T = 100$ năm); khi $P > 50\%$ (kiệt), $T = 100/(100-P)$ (VD $P = 95\\% \\Rightarrow$ kiệt 20 năm 1 lần!).",
    probes: [
      { q: "Lũ $P = 1\\%$ (100 năm 1 lần) có nghĩa là năm nay vừa xảy ra thì 99 năm nữa chắc chắn không xảy ra không?", a: "**KHÔNG!** Đó là xác suất trung bình dài hạn: *mỗi năm* đều có đúng $1\\%$ khả năng xảy ra lũ $\\ge Q_{1\\%}$, bất kể năm ngoái có xảy ra hay không (do tính độc lập)." },
      { q: "Tổng các tần suất $p_i$ bằng bao nhiêu? Tương ứng với hàm gì khi $n \\to \\infty$?", a: "$\\sum p_i = 100\\%$ ($= 1$). Tần suất $p$ tương ứng với **hàm mật độ** $f(x)$; tần suất lũy tích không vượt tương ứng **hàm phân bố** $F(x)$; tần suất lũy tích vượt tương ứng $P(x) = 1 - F(x)$." }
    ]
  },
  12: {
    chapter: "Chương 4",
    difficulty: 2,
    flashKeys: ["3 nhóm: Tập trung (x̄, Me, Mod, Qr) | Phân tán (R, D̄, σ², σ, Cv) | Hình dạng (Cs, Ce)", "Mô-men gốc αₖ = (1/n)Σxᵢᵏ | Trung tâm μₖ = (1/n)Σ(xᵢ-x̄)ᵏ", "Cv = σ/x̄ (không thứ nguyên)", "Cs = μ₃/σ³ | Ce = μ₄/σ⁴ - 3"],
    intuition: "**Tại sao phải sinh ra nhiều đặc trưng vậy?** Nhóm 1 (*vị trí*) cho biết mực nước *thường ở quanh đâu* ($\\bar{x}, Me, Mod$). Nhóm 2 (*phân tán*) cho biết nó *dao động mạnh hay yếu* ($\\sigma$ có đơn vị nên không so được sông Hồng với suối nhỏ → phải chia cho $\\bar{x}$ ra **$C_v$ không thứ nguyên**!). Nhóm 3 (*hình dạng*) cho biết nó *lệch trái/phải* ($C_s$ — dòng chảy lũ thường có $C_s > 0$ vì vài năm lũ cực lớn kéo đuôi sang phải) và *nhọn hay tù* ($C_e$). **Mô-men** chỉ là cái khung toán học thống nhất: bậc 1 ra vị trí, bậc 2 ra phân tán, bậc 3 ra độ lệch, bậc 4 ra độ nhọn!",
    keyTip: "Dấu hiệu nhận biết chuỗi có $C_s > 0$: $x_{\\text{đ}} < x_g < \\bar{x}$ (số trung bình bị kéo về phía đuôi dài bên phải do các năm lũ lớn — giống BT2 Sơn Tây: $\\bar{Q} = 3486{,}77 > Me = 3401{,}5$!).",
    probes: [
      { q: "Tại sao tính $C_s$ cho mẫu ngắn lại chia $(n-3)$ hoặc $\\frac{n}{(n-1)(n-2)}$ mà không chia $n$, và tại sao $C_s$ hay bị sai số lớn?", a: "Chia $(n-3)$ (hay $n-1$ cho $\\sigma^2$) để khử độ chệch do đã dùng mẫu ước lượng các tham số trước đó (hiệu chỉnh bậc tự do). $C_s$ sai số rất lớn vì chứa **lũy thừa bậc 3** $(K_i-1)^3$: chỉ cần 1 năm cực đoan (như trận mưa 560,4 mm năm 1984 ở BT6 Ch5) sẽ làm tổng bậc 3 tăng vọt!" },
      { q: "Trong 3 đặc trưng tập trung, khi nào trung vị $Me$ tốt hơn trung bình $\\bar{x}$?", a: "Khi chuỗi có giá trị ngoại lai (cực đoan) rất lớn hoặc phân bố lệch mạnh, vì $\\bar{x}$ bị kéo lệch mạnh theo ngoại lai còn $Me$ thì hầu như không bị ảnh hưởng." }
    ]
  },
  13: {
    chapter: "Chương 5",
    difficulty: 1,
    flashKeys: ["Chuỗi thực đo ngắn (chỉ phủ ~5–95%) → cần ngoại suy tới 0,1%, 0,01%, 99%", "Làm trơn sai số ngẫu nhiên của các điểm kinh nghiệm rời rạc", "Cô đọng thông tin vào 3 thông số (x̄, Cv, Cs)", "Khách quan, chuẩn hóa, có bảng tra & kiểm định được"],
    intuition: "Ví dụ thực tế: bạn có 40 năm số liệu lũ ($P_{\\min} = \\frac{1}{41} \\approx 2{,}4\\%$), nhưng cần thiết kế đập thủy điện cấp I an toàn cho lũ $P = 0{,}01\\%$ (10.000 năm 1 lần!). Bạn **không thể chờ 10.000 năm để đo**, cũng **không thể đặt thước kéo bừa** trên đồ thị ô vuông (vì đường cong uốn lượn gắt ở hai đầu). Do đó phải tìm một **đường cong toán học chuẩn** (P.III, K-M, Gumbel...) khớp tốt với 40 điểm đã đo để **ngoại suy có cơ sở khoa học** ra tới $0{,}01\\%$!",
    keyTip: "Trả lời ngắn gọn đủ 3 chữ khóa: **Ngoại suy** — **Làm trơn** — **Khách quan/Chuẩn hóa**.",
    probes: [
      { q: "Có khi nào đường tần suất lý luận cho kết quả sai lệch so với thực tế không?", a: "Có, nếu chọn sai dạng hàm phân bố, ước lượng $C_s$ bị sai lệch lớn trên chuỗi ngắn, hoặc chuỗi vi phạm tính đồng nhất/đại biểu (đặc biệt khi ngoại suy quá xa về $P = 0{,}01\\%$). Vì vậy công trình cấp I phải cộng thêm trị số an toàn $\\Delta Q_p$." },
      { q: "Trong thủy văn thường cần tối thiểu mấy thông số cho đường tần suất lý luận?", a: "Thường là **3 thông số**: $\\bar{x}$ (vị trí), $C_v$ (phân tán), $C_s$ (độ lệch), vì đại lượng thủy văn thường bất đối xứng (phân bố 2 thông số như chuẩn hoặc Gumbel có độ lệch cố định nên kém linh hoạt hơn)." }
    ]
  },
  16: {
    chapter: "Chương 5",
    difficulty: 3,
    flashKeys: ["Nghiệm b₂ = 0 của PT vi phân Pearson", "α = 4/Cs², β = 2/(Cv·Cs), bị chặn dưới x_min", "Cs = 2Cv ⇒ x_min = 0; Cs < 2Cv ⇒ x_min < 0 (nhược điểm!)", "Vẽ qua bảng Foster–Rubkin: x_p = (1 + Φ·Cv)·x̄"],
    intuition: "Hãy hiểu con số thần kỳ **$C_s = 2C_v$** ở đâu ra! Trong phân bố P.III, khoảng cách từ trung bình $\\bar{x}$ đến điểm bắt đầu (khởi điểm) $x_{\\min}$ là $a + d = \\frac{2C_v}{C_s}\\bar{x}$, nên:\n$$x_{\\min} = \\bar{x}\\left(1 - \\frac{2C_v}{C_s}\\right)$$\nNhìn công thức này là nhớ suốt đời: nếu $C_s = 2C_v$ thì $\\frac{2C_v}{C_s} = 1 \\Rightarrow x_{\\min} = 0$! Nếu $C_s > 2C_v \\Rightarrow x_{\\min} > 0$ (đẹp!). Nếu $C_s < 2C_v \\Rightarrow x_{\\min} < 0$ (bị âm — lưu lượng làm sao âm được!). Và khi vẽ, ta không bao giờ tích phân tay mà dùng bảng **Foster–Rubkin** tra $\\Phi(C_s, P)$ rồi tính $x_p = \\bar{x}(1 + \\Phi C_v)$.",
    keyTip: "Khi $C_s < 0$, tra bảng Foster–Rubkin với $|C_s|$ tại tần suất **$(100 - P)$** rồi **đổi dấu**: $\\Phi_P(C_s) = -\\Phi_{100-P}(|C_s|)$!",
    labLink: "hazen",
    probes: [
      { q: "Nếu tính ra $C_s = 1{,}5 C_v < 2C_v$ (như BT6 Yên Bái Ch7) thì có dùng được P.III không?", a: "Vẫn dùng được trong thực hành nếu ở vùng tần suất quan tâm ($P = 1\\text{–}99\\%$) đường P.III vẫn dương và khớp tốt với các điểm kinh nghiệm (chỉ bỏ qua đuôi âm cực hiếm ở $P \\to 100\\%$)." },
      { q: "Bản chất P.III liên hệ gì với hàm `GAMMAINV` trong Excel?", a: "P.III chính là phân bố Gamma dịch chuyển $x_0 + \\text{Gamma}(\\alpha, \\beta)$ với $\\alpha = 4/C_s^2$, $\\beta = 0{,}5 C_v C_s \\bar{x}$ và $x_0 = \\bar{x}(1 - 2C_v/C_s)$." }
    ]
  },
  17: {
    chapter: "Chương 5",
    difficulty: 3,
    flashKeys: ["Đổi biến lũy thừa x = a·zᵇ từ P.III (z̄=1, Cs=2Cv)", "Luôn không âm 0 ≤ x < ∞ với mọi Cv, Cs", "3 CT mô-men theo hàm Gamma Γ(α), Γ(α+b), Γ(α+2b), Γ(α+3b)", "Cs > 2Cv, P < 1%: K-M > P.III (an toàn cho lũ)"],
    intuition: "Kritski–Menkel (1946) giải quyết dứt điểm \"căn bệnh giá trị âm\" của P.III bằng một mẹo cực gọn: lấy một biến $z$ tuân theo P.III loại đẹp nhất (đúng $C_s = 2C_v$, tức luôn nằm trong $[0, \\infty)$), rồi **nâng lũy thừa** $x = a \\cdot z^b$! Vì $z \\ge 0$ và $a > 0$, nên dù $b$ bằng bao nhiêu thì **$x$ không bao giờ âm**! Cũng nhờ vậy mà ta gọi nó là phân bố **Gamma 3 thông số**. *(Nhớ: trong slide Ch5 tr. 21 công thức $\\mu_3$ bị in lỗi; bản chuẩn là $\\frac{\\Gamma^2(\\alpha)\\Gamma(\\alpha+3b)}{[\\Gamma(\\alpha+b)]^3} - 3\\frac{\\Gamma(\\alpha)\\Gamma(\\alpha+2b)}{[\\Gamma(\\alpha+b)]^2} + 2$.)*",
    keyTip: "Khi $C_s = 2C_v$ (tức $b = 1$), K-M **trùng khít** với P.III! Khi $C_s > 2C_v$, ở đuôi lũ $P < 1\\%$ K-M cho giá trị **cao hơn** P.III → thiên an toàn, nên Việt Nam cực hay dùng tính lũ thiết kế.",
    labLink: "hazen",
    probes: [
      { q: "Tại sao trong thực hành không giải trực tiếp 3 phương trình mô-men để tìm $(a, b, \\alpha)$?", a: "Vì 3 phương trình chứa các hàm Gamma phi tuyến $\\Gamma(\\alpha+kb)$, không có nghiệm đóng giải tích. Các tác giả (Blokhinov, Nikolskaia...) đã giải số sẵn và lập **bảng tra $K_p$** theo $C_v, C_s/C_v$ và $P$ (như Bảng F.5 trong TCVN 13615:2022)." },
      { q: "So sánh P.III và Kritski–Menkel ở dải tần suất $P = 5\\text{–}95\\%$?", a: "Trong dải $5\\text{–}95\\%$, hai đường gần như trùng nhau; sự khác biệt chỉ thể hiện rõ ở hai đầu cực trị ($P < 1\\%$ và $P > 99\\%$)." }
    ]
  },
  18: {
    chapter: "Chương 5",
    difficulty: 2,
    flashKeys: ["Gốc 5 tham số: P(x) = exp(-α·(x-x₀)ⁿ/(xₘ-x)ᵐ)", "TH1 chặn dưới (m=0): P(x) = exp(-α(x-x₀)ⁿ)", "TH2 chặn 2 đầu (m=n): P(x) = exp(-γ((x-x₀)/(xₘ-x))ᵐ)", "Quan hệ gần đúng: Cs = 2,9Cv - 0,9; tra bảng Alecxâyev"],
    intuition: "Khác với P.III và K-M viết từ hàm *mật độ* $f(x)$ (tích phân rất khổ), Goodrich xuất phát thẳng từ **hàm tần suất lũy tích** $P(x)$ (nhìn vào TH1 $P(x) = e^{-\\alpha(x-x_0)^n}$, thực chất nó chính là dạng **Weibull 3 thông số**!). Ưu điểm lớn nhất là nó có dạng đóng cực gọn cho $P(x)$ và **vẫn không âm ngay cả khi $C_s < 2C_v$** (miễn $C_s > 2{,}9 C_v - 0{,}9$). Khi vẽ đường tần suất, ta tra bảng $\\Phi_p = f(P, C_s)$ của **Alecxâyev** rồi tính $K_p = 1 + \\Phi_p C_v$, $x_p = K_p \\bar{x}$.",
    keyTip: "Muốn ra hàm mật độ từ hàm tần suất vượt $P(x) = P(X \\ge x)$ thì nhớ có **dấu trừ**: $p(x) = -\\frac{dP}{dx}$ (vì $P(x)$ là hàm nghịch biến!).",
    probes: [
      { q: "Khi nào phân bố Goodrich gặp nhược điểm so với P.III?", a: "Khi hệ số biến đổi $C_v > 1$ (hoặc $C_s < 2{,}9 C_v - 0{,}9$), đường Goodrich đi vào miền giá trị âm mạnh hơn cả P.III." },
      { q: "Tại sao phương trình gốc Goodrich ít dùng trực tiếp?", a: "Vì có tới **5 thông số** ($x_0, x_m, \\alpha, n, m$), chuỗi thủy văn thực tế ngắn không thể ước lượng tin cậy 5 tham số cùng lúc; phải rút gọn về TH1 (3 thông số) hoặc TH2 (4 thông số)." }
    ]
  },
  19: {
    chapter: "Chương 6",
    difficulty: 2,
    flashKeys: ["Dạng chung: Pₘ = (m - b)/(n + 1 - 2b)·100%", "Hazen (b=0,5): (m-0,5)/n", "Tsegodaev (b=0,3): (m-0,3)/(n+0,4) — DC năm", "Weibull/K-M (b=0): m/(n+1) — Lũ thiết kế (an toàn nhất)"],
    intuition: "**Tại sao KHÔNG dùng $P = m/n$?** Thử với chuỗi $n = 20$ năm: năm nhỏ nhất ($m = 20$) sẽ cho $P = 20/20 = 100\\%$ — nghĩa là khẳng định *từ nay đến tận thế không bao giờ có năm nào khô hơn năm đó*! Vô lý (và trên giấy Hazen, điểm $100\\%$ nằm ở vô cực, không chấm được!). **Tại sao lũ dùng Weibull $m/(n+1)$?** Vì tại $m = 1$ ($n = 20$): Hazen cho $P = 2{,}5\%$, Tsegodaev cho $3{,}4\%$, còn Weibull cho $4{,}76\%$ ($P_3 > P_2 > P_1$). Khi đẩy đỉnh lũ lớn nhất thực đo sang phải (tần suất lớn hơn), đường cong sẽ bị **kéo dốc cao hơn** ở vùng $P = 1\%$ → cho $Q_{1\%}$ lớn nhất, **thiên an toàn nhất cho đập!**",
    keyTip: "Nhớ chú ý lỗi in slide Ch6 ($n - 0{,}4$): **dạng đúng là $n + 0{,}4$** theo QP-77 và TCVN 13615:2022!",
    probes: [
      { q: "Nếu tính chuỗi dòng chảy kiệt (tần suất lớn $P > 50\%$), công thức nào thiên an toàn hơn?", a: "Vẫn là **Weibull** $m/(n+1)$, vì ở $P > 50\\%$ ta có $P_3 < P_2 < P_1$, đẩy điểm kiệt nhất sang trái → tại cùng $P = 95\\%$ cho lưu lượng kiệt **nhỏ hơn**, an toàn hơn khi thiết kế cấp nước/thủy điện." },
      { q: "Khi $n = 1000$, sự khác nhau giữa 3 công thức thế nào?", a: "Rất nhỏ, hầu như trùng nhau (chỉ còn sai lệch đáng kể ở hai đầu mút $m = 1$ và $m = n$)." }
    ]
  },
  20: {
    chapter: "Chương 6",
    difficulty: 1,
    flashKeys: ["B1: Xếp chuỗi giảm dần (m = 1..n)", "B2: Tính Pₘ theo Hazen / Tsegodaev / Weibull", "B3: Chấm điểm (Pₘ, xₘ) lên giấy tần suất", "B4: Lượn đường cong trơn qua nhóm điểm"],
    intuition: "4 bước cực kỳ trực quan, chỉ cần nhớ 1 lưu ý: **KHÔNG nối gấp khúc từng điểm bằng thước kẻ** (vì điểm thực đo có sai số lấy mẫu ngẫu nhiên), mà lượn một đường cong trơn đi qua giữa đám điểm (sao cho các điểm lệch đều hai phía). Và luôn chấm trên **giấy tần suất** (như Hazen) thay vì giấy ô vuông.",
    keyTip: "Khi có 2 năm có **cùng giá trị** $x_m = x_{m+1}$, vẫn đánh thứ tự liên tiếp $m$ và $m+1$ (hoặc chấm theo hạng lớn hơn/trung bình khi cần).",
    probes: [
      { q: "Có nên dùng đường tần suất kinh nghiệm để tra trực tiếp $Q_{1\\%}$ khi chuỗi chỉ có $n = 25$ năm không?", a: "**Không**, vì $P_{\\min} = 1/26 \\approx 3{,}85\\%$; muốn tìm $Q_{1\\%}$ phải vẽ và ngoại suy bằng đường tần suất lý luận (như P.III, K-M)." }
    ]
  },
  21: {
    chapter: "Chương 6",
    difficulty: 2,
    flashKeys: ["Biến đổi thang chia trục để đường tần suất chuẩn thành đường thẳng", "Giấy Hazen: trục tung K đều, trục hoành P giãn rộng 2 đầu, đối xứng qua 50%", "4 bước dựng đồ giải từ đường chuẩn (K̄=1, Cv=1, Cs=0)", "Trên Hazen: Cs=0 thẳng, Cs>0 lõm, Cs<0 lồi"],
    intuition: "Trên giấy ô vuông thường, đường tần suất giống hình **chữ S ngược** — hai đầu ($P < 5\\%$ và $P > 95\\%$) bị ép dúm dó và uốn cong cực gắt. **Giấy Hazen** giải quyết bằng cách **kéo giãn trục hoành $P$ ra hai phía** ($0\\%$ và $100\\%$ ở xa vô cực, khoảng cách từ $50\\%$ đến $84\\%$ bằng từ $84\\%$ đến $97{,}7\\%$, thực chất tỷ lệ theo biến chuẩn tắc $z = \\Phi^{-1}(1 - P)$!). Khi trục $P$ giãn đúng tỷ lệ đó, mọi đường tần suất chuẩn bị \"là phẳng\" thành **đường thẳng**!",
    keyTip: "Khi thầy yêu cầu vẽ sơ đồ dựng giấy Hazen: nhớ vẽ **2 nửa** chung trục tung $K$: bên trái là đường cong chuẩn chữ S ngược trên trục $P$ đều, bên phải là **đường thẳng nghiêng** chuyển hóa, rồi gióng **Lên → Sang phải → Xuống**!",
    labLink: "hazen",
    probes: [
      { q: "Điểm $P = 0\\%$ và $P = 100\\%$ nằm ở đâu trên giấy Hazen?", a: "Nằm ở **vô cực** ($-\\infty$ và $+\\infty$), vì phân bố chuẩn không bị chặn hai đầu (đó cũng là lý do giấy Hazen thường chỉ vẽ từ $0{,}01\\%$ đến $99{,}99\\%$)." },
      { q: "Nếu vẽ phân bố Pearson III lên giấy Hazen thì nó có phải đường thẳng không?", a: "Chỉ thẳng khi $C_s = 0$ (lúc đó P.III trở thành phân bố chuẩn). Với $C_s > 0$ nó là **đường cong lõm** so với trục hoành $P$; với $C_s < 0$ là **đường cong lồi**." }
    ]
  },
  22: {
    chapter: "Chương 6",
    difficulty: 1,
    flashKeys: ["x̄ → nâng/hạ cao độ toàn đường", "Cv → độ dốc (Cv=0 nằm ngang; Cv lớn càng dốc)", "Cs → chiều & độ cong (Cs=0 thẳng, Cs>0 lõm, Cs<0 lồi)", "Cơ sở hiệu chỉnh PP đường thích hợp"],
    intuition: "Hãy mở **Phòng thí nghiệm Trực quan → Đường tần suất Hazen** và kéo thử 3 thanh trượt! Nhớ 3 động từ duy nhất:\n- **$\\bar{x}$ = Tịnh tiến** (lên/xuống)\n- **$C_v$ = Xoay nghiêng** (dốc/thoải quanh $P \\approx 50\\%$)\n- **$C_s$ = Uốn cong** ($>0$ cong **lõm** vểnh 2 đầu như cái võng/chữ U mở lên; $<0$ cong **lồi** chúc 2 đầu như cái cầu).",
    keyTip: "Rất dễ nhầm **lõm/lồi**! Nhớ mẹo: lũ ($C_s > 0$) có đuôi trái ($P$ nhỏ) **vọt cao lên trời** và đuôi phải ($P$ lớn) **ngóc lên** (vì chặn dưới không âm) → **hai đầu vểnh lên = lõm** (nhìn từ trên xuống như cái bát).",
    labLink: "hazen",
    probes: [
      { q: "Khi vẽ các đường $K_p$ (hệ số mô-đun) ứng với $C_s = 0$ và các $C_v$ khác nhau, chúng cắt nhau tại đúng điểm nào?", a: "Cắt nhau tại đúng điểm **$(P = 50\\%,\; K_p = 1)$**, vì khi $C_s = 0$ thì $\\Phi_{50\\%} = 0 \\Rightarrow K_{50} = 1 + 0 \\cdot C_v = 1$ với mọi $C_v$." }
    ]
  },
  23: {
    chapter: "Chương 6",
    difficulty: 2,
    flashKeys: ["Khắc phục sai số rất lớn của Cs mô-men trên chuỗi ngắn", "Giả định Cs = m·Cv (m = 1, 2, 3, 4...)", "Vẽ thử & chỉnh x̄, Cv, Cs theo quy luật Câu 22", "Ưu: bám sát thực đo | Nhược: thử nhiều lần, hơi chủ quan"],
    intuition: "Vì $C_s$ mô-men rất hay \"nhảy loạn\" trên chuỗi ngắn, **phương pháp đường thích hợp** coi các điểm thực đo là \"đáp án chuẩn\", giữ tạm $\\bar{x}$ và $C_v$ tính được rồi **thử chọn** $C_s = 2C_v, 3C_v, 4C_v...$ giống như **thử áo** — cái nào ôm khít nhóm điểm thực đo nhất (đặc biệt ở phần giữa và nhánh lũ $P$ nhỏ) thì chọn! Nếu thấy đường lý luận hơi thấp thì tăng $\\bar{x}$, hơi thoải thì tăng $C_v$, chưa đủ cong thì tăng $m$ (tức tăng $C_s$).",
    keyTip: "Muốn làm câu trả lời chuyên nghiệp hơn: nhắc thêm tiêu chuẩn kiểm tra định lượng của QP-77 ($|Q_0 - Q'_0| < 0{,}02 Q_0$) và TCVN 13615:2022 (kiểm định $\\chi^2$, KS, Anderson–Darling) để giảm tính chủ quan bằng mắt!",
    probes: [
      { q: "Khi thử nhiều giá trị $m$, làm sao biết nên ưu tiên chọn $m$ nào nếu 2 đường đều trông khá khớp?", a: "Tham khảo tỷ số $C_s/C_v$ của các **lưu vực tương tự** lân cận có chuỗi dài và đặc điểm vật lý (dòng chảy năm thường $C_s \\approx 2C_v$; lũ miền núi gió mùa thường $C_s \\approx (3\\text{–}4)C_v$)." }
    ]
  },
  24: {
    chapter: "Chương 6",
    difficulty: 3,
    flashKeys: ["PP 3 điểm đối xứng (5%-50%-95%, 1-50-99%...)", "Hệ số lệch S = (x₁ + x₃ - 2x₂)/(x₁ - x₃)", "Tra bảng S = f(Cs) → Cs → tra Φ₁, Φ₂, Φ₃", "σ = (x₁-x₃)/(Φ₁-Φ₃); x̄ = x₂ - Φ₂σ; Cv = σ/x̄"],
    intuition: "Phương pháp mô-men phải cộng bình phương, lập phương của cả $n$ điểm (rất sợ 1 điểm ngoại lai). **Alexayev** chỉ chọn đúng **3 điểm chốt** (VD $5\\%, 50\\%, 95\\%$) trên đường kinh nghiệm trơn. Vì 3 ẩn $(\\bar{x}, \\sigma, C_s)$ cần 3 phương trình: $x_i = \\bar{x} + \\Phi_i \\sigma$. Lấy $(x_1 + x_3 - 2x_2)/(x_1 - x_3)$ sẽ **tự động triệt tiêu cả $\\bar{x}$ lẫn $\\sigma$**, chỉ còn lại hàm của mỗi $C_s$! Nhờ đó tra bảng tìm được ngay $C_s$, rồi giải ngược 2 dòng ra $\\sigma$ và $\\bar{x}$! Cực kỳ thông minh và dùng được ngay cả khi chuỗi dòng chảy kiệt có nhiều năm bằng $0$ (chỉ cần $x_{95} > 0$).",
    keyTip: "Khi $S < 0$ (tức $C_s < 0$): **không có bảng $S$ âm** → đổi dấu $S^* = -S > 0$, tra ra $|C_s|$ rồi gắn dấu âm, và nhớ $\\Phi_2(C_s < 0) = -\\Phi_2(|C_s|)$!",
    probes: [
      { q: "Tại sao lại chọn bộ $5\\% - 50\\% - 95\\%$ mà không chọn $1\\% - 50\\% - 99\\%$ cho chuỗi $n = 25$ năm?", a: "Vì với $n = 25$, điểm đầu/cuối chỉ có tần suất $3{,}8\\%$ và $96{,}2\\%$. Nếu chọn $5\\% - 50\\% - 95\\%$ thì cả 3 điểm đều nằm **bên trong** vùng thực đo (đọc chính xác); còn $1\\%$ và $99\\%$ phải ngoại suy bằng mắt nên sai số rất lớn." },
      { q: "Chuỗi dòng chảy kiệt có vài năm cạn khô ($Q = 0$) thì ưu tiên phương pháp nào?", a: "Ưu tiên **Alexayev** (bộ điểm mà $x_{p3} > 0$, như $5\\% - 50\\% - 95\\%$ hoặc $10\\% - 50\\% - 90\\%$), vì không cần dùng trực tiếp các giá trị $0$ ở đuôi." }
    ]
  },
  25: {
    chapter: "Chương 7",
    difficulty: 2,
    flashKeys: ["H₀ (giả thiết không) vs H₁ (giả thiết chệch)", "Mức ý nghĩa α = xác suất sai lầm loại 1; β = 1 - α", "Miền tới hạn (bác bỏ H₀) vs Miền tin cậy (chấp nhận H₀)", "5 bước kiểm định chuẩn"],
    intuition: "Hãy ví kiểm định giả thiết như **một phiên tòa**: **$H_0$** là *\"bị cáo vô tội\"* (chuỗi đồng nhất/ngẫu nhiên/phù hợp); **$H_1$** là *\"có tội\"*. Ta chỉ kết tội (bác bỏ $H_0$) khi bằng chứng quá rõ ràng (rơi vào **miền tới hạn**). **Sai lầm loại 1 ($\\alpha$)** là *kết oan người vô tội* (thường khống chế nhỏ $\\alpha = 5\\%$ hay $1\\%$). **Sai lầm loại 2** là *bỏ lọt tội phạm* (chấp nhận $H_0$ khi thực tế $H_0$ sai). Giảm $\\alpha$ càng nhỏ (VD $5\\% \\to 1\\%$) thì càng khó kết oan, nhưng lại càng dễ bỏ lọt!",
    keyTip: "Luôn nhớ: *\"Chấp nhận $H_0$\"* thực chất là *\"chưa đủ bằng chứng thống kê để bác bỏ $H_0$ ở mức ý nghĩa $\\alpha$\"* — không có nghĩa chứng minh $H_0$ đúng 100% tuyệt đối!",
    labLink: "ttest",
    probes: [
      { q: "Nếu giảm mức ý nghĩa $\\alpha$ từ $5\\%$ xuống $1\\%$ thì miền tin cậy rộng ra hay hẹp lại?", a: "**Rộng ra** (vì $\\beta = 1 - \\alpha$ tăng từ $95\\%$ lên $99\\%$, biên tới hạn dịch ra xa hơn — VD $Z_{\\text{th}}$ tăng từ $1{,}96$ lên $2{,}58$), do đó dễ chấp nhận $H_0$ hơn và xác suất sai lầm loại 2 tăng lên." }
    ]
  },
  26: {
    chapter: "Chương 7",
    difficulty: 2,
    flashKeys: ["Kiểm định đồng nhất TRỊ TRUNG BÌNH (mẫu ngắn)", "Điều kiện: phân bố chuẩn & phương sai đồng nhất", "t = |x̄ - ȳ|/Sd; bậc tự do ν = nₓ + nᵧ - 2", "|t| ≤ t_th ⇒ chấp nhận H₀"],
    intuition: "Ý nghĩa của $t = \\frac{|\\bar{x} - \\bar{y}|}{S_d}$ cực kỳ dễ hiểu: **tử số** là *độ chênh thực tế giữa 2 trung bình* (tín hiệu), **mẫu số** là *độ nhiễu tự nhiên do lấy mẫu* (sai số chuẩn). Nếu $|t|$ nhỏ (như BT3 Sơn Tây $t = 0{,}79 < 2{,}01$), nghĩa là chênh lệch $3533 - 3410 = 123\\text{ m}^3/\\text{s}$ chỉ là **nhiễu ngẫu nhiên**, chưa đủ kết luận dòng chảy thay đổi! Lưu ý hai công thức trên slide tr. 7 (1 cái chia $n$, 1 cái chia $n-1$) **cho ra kết quả $t$ giống hệt nhau 100%** — đã kiểm chứng trong file Excel Ch7!",
    keyTip: "Điều kiện tiên quyết trước khi dùng Student: **phải kiểm định phương sai đồng nhất trước bằng Fisher**, và chuỗi gần chuẩn! Nếu chuỗi lệch mạnh (không chuẩn), chuyển sang **Wilcoxon** (phi tham số).",
    labLink: "ttest",
    probes: [
      { q: "Tại sao trong Excel khi tra $t_{\\text{th}}$ ở $\\alpha = 5\\%$ lại dùng bảng 2 phía ($\\alpha/2 = 2{,}5\\%$)?", a: "Vì giả thiết đối $H_1: \\bar{x} \\ne \\bar{y}$ (chưa biết tăng hay giảm), nên miền tới hạn $\\alpha = 5\\%$ chia đều ra **hai đuôi**, mỗi đuôi $2{,}5\\%$." },
      { q: "Khi $n_x, n_y$ rất lớn ($\\nu \\to \\infty$), chỉ tiêu Student tiến về phân bố nào?", a: "Tiến về **phân bố chuẩn tắc $N(0, 1)$** ($t_{\\text{th}}(5\\%) \\to 1{,}96$)." }
    ]
  },
  29: {
    chapter: "Chương 7",
    difficulty: 1,
    flashKeys: ["Kiểm định tính NGẪU NHIÊN (Yule–Kendall)", "Điểm ngoặt = đỉnh hoặc đáy cục bộ", "E(P) = 2(n-2)/3; D(P) = (16n-29)/90", "Z = (P - E(P))/σ(P); |Z| ≤ 1,96 (α=5%) ⇒ ngẫu nhiên"],
    intuition: "Tại sao $E(P) = \\frac{2}{3}(n - 2)$? Lấy 3 số bất kỳ (1, 2, 3), có 6 cách xếp: chỉ có **2 cách** đi thẳng (`1-2-3` và `3-2-1`), còn **4 cách** bị gãy khúc (`1-3-2, 2-3-1, 2-1-3, 3-1-2`) → xác suất điểm ở giữa là điểm ngoặt đúng bằng $4/6 = 2/3$! Trừ đi 2 điểm đầu và cuối (không có hàng xóm 2 bên), còn $(n - 2)$ điểm. Nếu chuỗi **có xu thế tăng/giảm mạnh** thì ít gãy khúc ($P \\ll E(P)$, $Z$ âm lớn); nếu chuỗi **dao động răng cưa nhân tạo** thì quá nhiều gãy khúc ($P \\gg E(P)$, $Z$ dương lớn)!",
    keyTip: "Khi 2 năm liên tiếp **bằng nhau** (như BT5 Hà Nội: 1984 = 1985 = 2870), theo quy ước nghiêm ngặt cả 2 đều **không** là đỉnh/đáy (vì 2580 < 2870 = 2870 < 3070), và chuẩn hóa vẫn cho $Z = -0{,}35$ rất gần 0.",
    probes: [
      { q: "Chỉ tiêu điểm ngoặt có phát hiện được xu thế tăng nhẹ trên chuỗi rất ngắn không?", a: "Khá yếu với chuỗi ngắn hoặc xu thế nhỏ (TCVN 13615:2022 khuyến nghị $n > 30$); cần kết hợp thêm chỉ tiêu Mann–Kendall, Spearman hoặc Neyman." }
    ]
  },
  30: {
    chapter: "Chương 7",
    difficulty: 2,
    flashKeys: ["Kiểm định tính PHÙ HỢP phân bố (Karl Pearson)", "χ² = Σ(n'ᵢ - Eᵢ)²/Eᵢ = (k/N)Σ(n'ᵢ)² - N", "Bậc tự do ν = k - r - 1 (thủy văn r = 3)", "Eᵢ = N/k ≥ 5; χ² < χ²_th ⇒ phù hợp"],
    intuition: "Hãy tưởng tượng chia toàn bộ diện tích dưới đường cong lý luận thành $k$ \"chiếc hộp\" có xác suất bằng nhau (VD $k = 8$, mỗi hộp $12{,}5\\%$). Nếu dữ liệu thật đúng theo phân bố đó, mỗi hộp sẽ hứng xấp xỉ $E_i = N/k$ điểm (VD $47/8 = 5{,}875$ điểm). Ta đổ 47 điểm thật vào 8 hộp rồi đo tổng độ lệch bình phương $\\chi^2 = \\sum (n'_i - E_i)^2 / E_i$. **$\\chi^2$ càng nhỏ càng khớp!** Tại sao bậc tự do $\\nu = k - r - 1$? Trừ $1$ vì tổng $k$ hộp cố định bằng $N$; trừ $r$ vì đã \"tiêu\" $r$ tham số (VD 3 tham số $\\bar{x}, C_v, C_s$) để khớp đường lý luận!",
    keyTip: "**Bẫy hay gặp:** Nếu đề bài đã cho sẵn $N = 47$, không được chọn $k = 4$ (vì $\\nu = 4 - 3 - 1 = 0$!), cũng không nên chọn $k = 15$ (vì $E_i = 47/15 = 3{,}1 < 5$). **Chọn $k = 8$ là đẹp nhất** (vừa $E_i = 5{,}875 \\ge 5$, vừa khớp gợi ý $k = 8\\text{–}10$ trên slide tr. 22!).",
    probes: [
      { q: "Nếu so sánh P.III và Kritski–Menkel trên cùng 1 chuỗi, đường nào phù hợp hơn?", a: "Đường nào cho giá trị **$\\chi^2$ nhỏ hơn** (và đều $< \\chi^2_{\\text{th}}$) thì phù hợp hơn với chuỗi thực đo." },
      { q: "Nhược điểm chính của chỉ tiêu $\\chi^2$ trong thủy văn là gì?", a: "Với chuỗi ngắn ($N < 100$) nó **kém nhạy** (dễ chấp nhận cùng lúc nhiều dạng phân bố khác nhau) và kết quả có thể thay đổi nhẹ tùy cách chia số khoảng $k$." }
    ]
  },
  32: {
    chapter: "Chương 8",
    difficulty: 2,
    flashKeys: ["Đường hồi quy: giải tích (BPTT), có 2 đường y(x) và x(y) cắt tại (x̄, ȳ)", "Đường tương quan: đồ giải, 1 đường duy nhất ở giữa 2 đường hồi quy", "Chỉ trùng nhau khi |r| = 1", "Đường tương quan: chỉ căng, trọng tâm, đối ứng tần suất"],
    intuition: "Tại sao lại có **2 đường hồi quy**? Vì đường $y(x)$ tối thiểu hóa sai lệch theo **phương thẳng đứng** (trục $y$, coi $x$ biết trước), còn đường $x(y)$ tối thiểu hóa sai lệch theo **phương nằm ngang** (trục $x$, coi $y$ biết trước). Chúng tạo thành **hình chữ X** giao nhau tại $(\\bar{x}, \\bar{y})$: góc kẹp càng hẹp khi $|r|$ càng gần $1$, và mở thành chữ thập vuông góc khi $r = 0$! Đường **tương quan** là đường **duy nhất** nằm chính giữa hình chữ X (dùng được xuôi lẫn ngược, và giúp bảo toàn phương sai!).",
    keyTip: "Mở ngay **Phòng thí nghiệm Trực quan → 2 Đường hồi quy** để kéo thanh trượt $r$ và nhìn \"hình chữ X\" đóng mở!",
    labLink: "reg",
    probes: [
      { q: "Khi kéo dài chuỗi trạm $Y$ (thiếu số liệu) theo trạm $X$ (đủ số liệu), dùng đường hồi quy nào?", a: "Dùng đường hồi quy của **$Y$ theo $X$**: $y = ax + b$ (vì $X$ là biến đã biết/độc lập, $Y$ là biến cần dự báo/phụ thuộc)." },
      { q: "Tại sao kéo dài chuỗi bằng đường hồi quy làm nhỏ độ lệch chuẩn $\\sigma_y$ so với thực tế?", a: "Vì mọi điểm dự báo đều nằm trên đường thẳng (bỏ qua phần sai số ngẫu nhiên $\\varepsilon$ quanh đường thẳng): $\\sigma_{\\hat{y}} = |r|\\sigma_y < \\sigma_y$ khi $|r| < 1$." }
    ]
  },
  33: {
    chapter: "Chương 8",
    difficulty: 2,
    flashKeys: ["BPTT: S = Σ[yᵢ - (axᵢ + b)]² → min", "∂S/∂a = 0, ∂S/∂b = 0 → hệ PT chuẩn tắc", "a = Σ(x-x̄)(y-ȳ)/Σ(x-x̄)² = r·σᵧ/σₓ; b = ȳ - a·x̄", "r = ±√(a·a₁) = cov(x,y)/(σₓσᵧ), |r| ≤ 1"],
    intuition: "Chứng minh $a, b$ là bài toán đạo hàm cực tiểu lớp 12 cực dễ: lấy $\\frac{\\partial S}{\\partial b} = 0$ ra ngay $b = \\bar{y} - a\\bar{x}$ (chứng tỏ **đường hồi quy luôn đi qua tâm $(\\bar{x}, \\bar{y})$**!). Thay $b$ vào $\\frac{\\partial S}{\\partial a} = 0$ là ra ngay $a$. Còn $r = \\pm\\sqrt{a \\cdot a_1}$: khi $|r| = 1$ thì $a \\cdot a_1 = 1 \\Rightarrow a_1 = 1/a$, tức 2 đường hồi quy trùng nhau hoàn toàn!",
    keyTip: "Đừng quên $r = 0$ chỉ nói *không có tương quan **tuyến tính*** (vẫn có thể có quan hệ đường cong parabol $y = x^2$!).",
    labLink: "reg",
    probes: [
      { q: "Vì sao phải bình phương độ lệch $(y_i - y'_i)^2$ thay vì lấy tổng độ lệch $\\sum (y_i - y'_i)$?", a: "Vì độ lệch dương và âm sẽ **triệt tiêu lẫn nhau** (vô số đường đi qua $(\\bar{x}, \\bar{y})$ đều có tổng độ lệch bằng $0$!). Bình phương giúp mọi sai lệch đều dương, phạt nặng điểm lệch xa, và khả vi để lấy đạo hàm." }
    ]
  },
  34: {
    chapter: "Chương 9",
    difficulty: 2,
    flashKeys: ["TB nhiều năm gồm số nguyên chu kỳ trọn vẹn, ĐK địa lý & khai thác không đổi", "σₙ = ±(Cv/√n)·100% ⇒ n = Cv²·10⁴ / σₙ²", "Chỉ tính trực tiếp toàn chuỗi khi n > 50–60 năm", "Đường lũy tích Sₘ = Σ(Kᵢ-1); K_cp = 1 + (S_c - S_đ)/n"],
    intuition: "**Tại sao không phải cứ lấy hết tất cả các năm đo được để tính trung bình là tốt nhất?** Giả sử bạn có 25 năm: gồm 10 năm lũ + 10 năm hạn (1 chu kỳ trọn) + **5 năm lũ liên tiếp**. Nếu lấy cả 25 năm, bạn bị **dư 5 năm lũ** nên trung bình bị lệch cao hơn chuẩn! Đường lũy tích hiệu số $S_m = \\sum(K_i - 1)$ giúp **nhìn rõ chu kỳ** (nó giống như tổng số dư của bạn so với mức trung bình: đi lên = chuỗi năm nhiều nước, đi xuống = chuỗi năm ít nước). Chỉ cần nối 2 điểm đầu–cuối **ngang bằng nhau** ($S_c = S_{\\text{đ}} \\Rightarrow K_{cp} = 1$) là chọn được chu kỳ kín chuẩn nhất!",
    keyTip: "Lưu ý **2 lỗi in**: (1) $n = C_v^2 \\cdot 10^4 / \\sigma_n^2$ (slide quên mũ 2); (2) $d_{cp} = (S_c - S_{\\text{đ}})/n$ (sách NTS 2003 in ngược $l_d - l_c$).",
    labLink: "mass",
    probes: [
      { q: "Tại sao khi so sánh đường lũy tích hiệu số của nhiều sông lại phải chia cho $C_v$?", a: "Vì mỗi sông có biên độ dao động $C_v$ khác nhau (sông núi $C_v$ lớn sẽ nhấp nhô rất cao, che lấp sông đồng bằng $C_v$ nhỏ). Chia cho $C_v$ giúp đưa các sông về cùng quy mô biên độ để dễ so sánh tính đồng bộ chu kỳ." },
      { q: "Dùng công thức $\\sigma_n$, nếu $C_v = 0{,}20$ và yêu cầu sai số $\\sigma_n \\le 5\\%$ thì cần tối thiểu bao nhiêu năm?", a: "$n = \\frac{0{,}20^2 \\times 10^4}{5^2} = \\frac{400}{25} = 16$ năm." }
    ]
  },
  35: {
    chapter: "Chương 9",
    difficulty: 2,
    flashKeys: ["2 hướng: Mô hình toán mưa–DC & Phân tích tương quan LVTT", "7 tiêu chuẩn chọn LVTT (r ≥ 0,8; F ≤ 5–10 lần; n ≥ 6, hồi quy ≥ 10–15)", "Gián tiếp: M̄ = Mtb + r·(σₘ/σₘₐ)(M̄ₐ - Mtbₐ)", "Trực tiếp: yᵢ = b₁yₐᵢ + b₂ (bổ sung ≤ 1/3 n theo slide Ch9)"],
    intuition: "Phân biệt rõ **2 kiểu kéo dài**: **(1) Kéo dài trực tiếp:** tính từng năm thiếu $y_{(i)} = b_1 y_{a(i)} + b_2$ rồi ghép vào chuỗi. Nhược điểm: phương sai/độ lệch chuẩn $\\sigma$ bị **co nhỏ lại** (như bạn đã chứng minh trực tiếp ở BT Ch8 tr. 20: $\\sigma = 308$ so với thực đo $359$!). **(2) Kéo dài gián tiếp (ưu tiên khi tuyến tính):** dẫn thẳng chuẩn $\\overline{M}$ và $\\sigma_N, C_{vN}$ (Kritski–Menkel) mà không cần điền từng năm — vừa nhanh, vừa **không làm co phương sai**!",
    keyTip: "Chú ý giới hạn số năm bổ sung: **slide Ch9** ghi $\\le 1/3$ số năm thực đo; **TCVN 13615:2022** ghi không vượt quá số năm thực đo. Khi thi nói theo slide Ch9 và nhắc thêm TCVN sẽ cực kỳ ấn tượng!",
    probes: [
      { q: "Nếu ở sông tương tự, trung bình thời kỳ ngắn đúng bằng trung bình thời kỳ dài ($M_{tba} = \\overline{M}_a$) thì sao?", a: "Thì thời kỳ ngắn đó đã đại biểu (không bị thiên lệch), hiệu $(\\overline{M}_a - M_{tba}) = 0$ nên không cần/không dẫn chỉnh được trị trung bình (tuy nhiên vẫn có thể kiểm tra kéo dài $C_v$)." }
    ]
  },
  36: {
    chapter: "Chương 9",
    difficulty: 2,
    flashKeys: ["4 PP gián tiếp: Bản đồ đẳng trị | Nội suy & LVTT | CT kinh nghiệm | Cân bằng nước", "Bản đồ: M₀ = Σ[(M₀ᵢ+M₀,ᵢ₊₁)/2]·fᵢ / F", "Hiệu chỉnh F < 100 km² & hồ f_h > 5%", "CT kinh nghiệm: Y₀ = a(X₀-b) & Y₀ = {1-[1+(X₀/Z₀)ⁿ]^(-1/n)}X₀"],
    intuition: "Không có số liệu đo đạc thì phải \"đọc\" từ bản đồ và khí hậu xung quanh! **Mẹo nhớ:** Tại sao khi lưu vực có nhiều đường đẳng trị đi qua, phải dùng **bình quân gia quyền theo diện tích $f_i$** mà không cộng các đường rồi chia đều? Vì dải diện tích giữa đường `6` và `7` có thể rộng gấp 10 lần dải giữa `9` và `10` (nhìn Hình 4.2 slide 13 Ch9)! Còn khi có hồ $> 5\\%$, mặt hồ bốc hơi mạnh hơn mặt đất nên phải tách phần đất $M(1 - f_h)$ và phần mặt hồ $\\frac{(X - E)f_h}{31{,}5}$.",
    keyTip: "Đừng quên hiệu chỉnh **lưu vực nhỏ $F < 100\\text{ km}^2$** theo TCVN 13615:2022: $M_0 = M_{0\\text{Bđ}}(F/100)^n$ ($n = 0{,}20\\text{–}0{,}25$), vì sông nhỏ chưa cắt sâu tới tầng nước ngầm!",
    probes: [
      { q: "Trong công thức hiệu chỉnh hồ $M_1 = M(1-f_h) + \\frac{(X-E)f_h}{31{,}5}$, tại sao phải chia $31{,}5$ và $f_h$ ghi dạng nào?", a: "Chia $31{,}5$ để đổi lớp nước $(X - E)$ từ đơn vị $\\text{mm/năm}$ sang mô-đun $\\text{l/s}\\cdot\\text{km}^2$. $f_h$ phải nhập ở dạng **số thập phân** (VD hồ chiếm $10\\%$ thì $f_h = 0{,}10$)." }
    ]
  },
  37: {
    chapter: "Chương 9",
    difficulty: 2,
    flashKeys: ["8 nhóm: Khí hậu | Diện tích F | Địa hình | Địa chất–thổ nhưỡng | Rừng | Hồ | Đầm lầy | Con người", "Khí hậu quyết định 80–90% (trực tiếp); mặt đệm 10–20%", "F chỉ ảnh hưởng Ȳ trong khoảng F₁ < F < F₂ (lưu vực hở)", "Hồ luôn giảm Ȳ; rừng VN >500m tăng, <500m giảm nhẹ"],
    intuition: "Chỗ sinh viên **hay bí nhất** là **tại sao diện tích $F$ chỉ ảnh hưởng tới chuẩn $\\overline{Y}$ trong khoảng $F_1 < F < F_2$?** Hãy nghĩ về **độ sâu lòng suối**:\n- $F < F_1$: suối còn rất nông, *chưa chạm tới* tầng nước ngầm → chỉ có dòng chảy mặt ($\\overline{Y}_m = \\text{const}$).\n- $F_1 < F < F_2$: sông bắt đầu *cắt sâu* vào tầng nước ngầm → càng rộng càng hứng thêm nước ngầm → $\\overline{Y}$ tăng dần!\n- $F > F_2$: sông đã *cắt trọn* đáy tầng nước ngầm → mở rộng thêm cũng không hứng thêm được nữa → $\\overline{Y}$ lại đi ngang!",
    keyTip: "Đừng nói máy móc *\"rừng làm tăng dòng chảy năm\"* ở mọi nơi — bổ sung ngay thực tế Việt Nam: **đai $> 500\\text{ m}$ rừng làm tăng**, còn **đai $< 500\\text{ m}$ (nóng, bốc thoát hơi mạnh) rừng có xu hướng làm giảm nhẹ**!",
    labLink: "flood",
    probes: [
      { q: "Hồ chứa làm tăng hay giảm chuẩn dòng chảy năm? Còn mùa cạn thì sao?", a: "Hồ chứa làm **giảm chuẩn dòng chảy năm** (vì tăng diện tích bốc hơi mặt nước thoáng), nhưng lại làm **tăng dòng chảy mùa cạn** (vì trữ nước mùa lũ sang xả vào mùa cạn)." },
      { q: "Đá vôi (karst) và đất bazan ảnh hưởng thế nào?", a: "Ở VN, tỷ lệ đá vôi tăng $10\\%$ làm dòng chảy mặt giảm TB $8\\%$ (nước chui xuống hang ngầm); đất đỏ bazan tầng phong hóa sâu thấm rất mạnh nên hệ số dòng chảy mặt thấp ($0{,}40\\text{–}0{,}45$) nhưng giữ nước ngầm điều hòa mùa cạn tốt." }
    ]
  },
  39: {
    chapter: "Chương 4_2 & SGK Ch6",
    difficulty: 1,
    flashKeys: ["Chọn 1 năm thực đo làm mẫu (theo năm thủy văn)", "3 tiêu chí: đủ số liệu | đồng tần suất (±10–15%) | bất lợi dùng nước", "Thu phóng 1 tỷ số: K_p = Q_p / Q_đh", "Thu phóng 2 tỷ số: K_k (mùa kiệt) và K_l (mùa lũ)"],
    intuition: "Đã tính được tổng lượng năm thiết kế $W_{75\\%}$ (VD $100\\text{ triệu m}^3$), giờ phải chia 100 triệu đó ra **12 tháng** như thế nào? **PP năm điển hình** tìm trong lịch sử 1 năm thực tế có tổng lượng gần $100\\text{ triệu m}^3$ và có mùa khô bất lợi nhất, rồi **nhân co giãn (thu phóng)** 12 tháng của năm đó cho đúng bằng $100\\text{ triệu}$! Thu phóng **1 tỷ số** thì đơn giản nhưng có thể làm mùa kiệt chưa đúng tần suất $75\\%$; thu phóng **2 tỷ số** ($K_k$ và $K_l$) khống chế chính xác **cả năm lẫn mùa kiệt** cùng tần suất $75\\%$!",
    keyTip: "Khi thầy hỏi \"nếu chọn năm điển hình có $Q_{\\text{đh}}$ cách xa $Q_p$ quá (VD $K_p = 1{,}8$) thì có nên không?\" → **Không**, vì dạng phân phối của năm nhiều nước khác hẳn năm ít nước; nên chọn năm có $Q_{\\text{đh}} \\approx Q_p$ (sai lệch tần suất $\\le 10\\text{–}15\\%$).",
    probes: [
      { q: "Năm thủy văn khác năm lịch ở chỗ nào?", a: "Năm lịch từ tháng 1 đến tháng 12. **Năm thủy văn** dài 12 tháng tính từ **đầu mùa lũ** đến **cuối mùa cạn** năm kế tiếp (VD ở Bắc Bộ từ tháng V đến tháng IV năm sau), để không cắt đôi mùa cạn và giảm tối thiểu biến đổi trữ lượng $\\Delta U$ giữa hai năm." }
    ]
  },
  40: {
    chapter: "Chương 4_2 & SGK Ch6",
    difficulty: 2,
    flashKeys: ["PP tổ hợp thời đoạn mùa (cần n ≥ 10–15 năm)", "B1: Tính W_năm, W_cạn, W_3min cùng tần suất P → trừ ra mùa còn lại", "B2: Chia 3 nhóm năm (<33%, 33–66%, >66%)", "B3: Xếp giảm dần theo hàng → cộng cột → gán tên tháng hay gặp nhất"],
    intuition: "Tại sao **Ađrâyanov** không cộng thẳng tháng 1 với tháng 1, tháng 2 với tháng 2 của các năm? Vì nếu cộng thẳng theo tháng lịch (VD năm nay tháng kiệt nhất là tháng II, năm sau là tháng III), khi lấy trung bình sẽ bị **\"san phẳng\"** — mất đi độ cực đoan tự nhiên của dòng chảy! Mẹo thiên tài của Ađrâyanov là: **xếp giảm dần từng tháng trong mỗi mùa** (lớn nhất vào cột 1, nhỏ nhất vào cột cuối) rồi mới cộng cột để **giữ nguyên độ tương phản**, sau đó **gán % mỗi cột cho tên tháng lịch xuất hiện nhiều nhất ở cột đó**!",
    keyTip: "So sánh với PP năm điển hình: Ađrâyanov **khách quan hơn, khai thác hết thông tin toàn chuỗi** (nhưng tính nhiều hơn); lưu ý TCVN 13615:2022 hiện không quy định PP này mà dùng PP năm điển hình thu phóng.",
    probes: [
      { q: "Nếu trong bước gán tên tháng lịch, có 2 cột cùng có tháng III xuất hiện nhiều nhất thì xử lý sao?", a: "Ưu tiên gán cho cột có tần số (hoặc chênh lệch tần số) cao hơn trước, cột còn lại gán cho tháng có tần số cao thứ hai chưa được chọn, đảm bảo mỗi tháng lịch trong mùa chỉ xuất hiện đúng 1 lần." }
    ]
  },
  41: {
    chapter: "Chương 9",
    difficulty: 3,
    flashKeys: ["7 bước mục 9.7.2 (slide 18–19)", "Quy về M₀ hoặc Y₀ (không dùng Q₀!)", "Đặt tại TRUNG TÂM HÌNH HỌC lưu vực (không phải vị trí trạm đo!)", "Tham khảo bản đồ mưa năm; KHÔNG cắt ngang đường phân lưu"],
    intuition: "Đây là **câu lý thuyết gắn chặt nhất với slide 21–23 Chương 9**! Chỉ cần nhớ **3 lỗi chết người** khi vẽ bản đồ chuẩn dòng chảy năm (thầy cực kỳ thích hỏi vặn): **(1)** Dùng $Q_0$ ($\\text{m}^3/\\text{s}$) để vẽ → **SAI**, vì $Q_0$ phụ thuộc diện tích $F$, không có tính địa đới; phải dùng $M_0$ hoặc $Y_0$. **(2)** Chấm giá trị ngay tại *trạm đo cửa ra* → **SAI**, vì nước ở trạm đo gom từ *toàn bộ lưu vực* phía trên nó, nên phải chấm tại **trung tâm hình học (trọng tâm)** lưu vực! **(3)** Không xem địa hình/bản đồ mưa, vẽ đường đẳng trị cắt ngang sống núi phân lưu hoặc để 2 đường cắt nhau → **SAI**!",
    keyTip: "Nhớ thuộc lòng **7 bước** theo mạch logic: *(1) Đánh giá & chọn thời kỳ → (2) Kiểm tra đồng nhất → (3) Kiểm tra đại biểu → (4) Tính & hiệu chỉnh, quy về $M_0/Y_0$ → (5) Đặt tại tâm hình học → (6) Vẽ đường đẳng trị nội/ngoại suy → (7) Viết thuyết minh & trang trí đúng quy phạm.*",
    probes: [
      { q: "Nếu chuỗi số liệu chỉ dài 15 năm (chưa đủ điều kiện tính chuẩn) thì có vẽ bản đồ được không?", a: "Vẫn vẽ được, nhưng chỉ được gọi là **bản đồ dòng chảy trung bình nhiều năm** và **bắt buộc phải ghi rõ thời đoạn tính toán** (VD 1990–2004) trên bản đồ." },
      { q: "Trên slide 23 Chương 9, tại sao lại phải vẽ kèm bản đồ mưa năm ở slide 22?", a: "Vì mạng lưới trạm đo mưa thường dày hơn nhiều so với trạm thủy văn; bản đồ mưa giúp **kiểm chứng và hướng dẫn nội suy** các đường đẳng trị dòng chảy ở những vùng thưa trạm thủy văn, đồng thời phát hiện và lý giải các điểm bất hợp lý (như $Y_0 > X_0$ hay vùng karst)." }
    ]
  },
  42: {
    chapter: "QP-77 & TCVN 13615:2022",
    difficulty: 3,
    flashKeys: ["Đủ số liệu: n ≥ 20 năm, liên tục, bắt được đỉnh lũ", "3 nội dung: Đỉnh lũ Q_max,p | Tổng lượng W_p | Quá trình lũ", "Weibull P = m/(n+1); lũ lịch sử chuyển hóa Q̄_N, C_vN; ΔQ_p ≤ 20%", "Thu phóng: 1 đỉnh (k_Q, k_t) | nhiều đỉnh (k₁, k₂, k₃ giữ nguyên t)"],
    intuition: "Một con lũ thiết kế cần đủ **3 yếu tố**: *cao bao nhiêu* ($Q_{\\max p}$ — thiết kế tràn xả lũ), *to/nhiều nước bao nhiêu* ($W_p$ — thiết kế dung tích phòng lũ hồ chứa), và *hình dáng ra sao* (đường quá trình lũ — diễn toán qua hồ). **Tại sao phải xử lý lũ lịch sử?** Nếu trong 20 năm đo tình cờ dính 1 trận lũ 100 năm mới có 1 lần (như lũ 1971 sông Hồng), mà bạn cứ tính tần suất $1/21 \\approx 4{,}8\\%$ thì sẽ **thổi phồng quá mức** $Q_{1\\%}$, làm tốn kém xây đập! Chuyển hóa thông số theo chu kỳ điều tra $N = 100$ năm giúp đặt nó về đúng vị trí $1/101 \\approx 1\\%$!",
    keyTip: "Khi thu phóng **lũ nhiều đỉnh**, **giữ nguyên trục thời gian $t$** và nhân tung độ theo 3 hệ số $k_1, k_2, k_3$ (bảo toàn 1 ngày lớn nhất, sóng lũ chính và tổng lượng cả trận), rồi làm trơn mối nối!",
    probes: [
      { q: "Trong công thức lũ 1 đỉnh $k_t = \\frac{W_p}{W_{\\text{đh}}}\\cdot\\frac{Q_{\\max\\text{đh}}}{Q_{\\max p}}$, kiểm tra xem diện tích dưới đường quá trình có đúng bằng $W_p$ không?", a: "Có! Vì diện tích tỷ lệ với $Q \\times t$, nên $W_{\\text{mới}} = W_{\\text{đh}} \\cdot k_Q \\cdot k_t = W_{\\text{đh}} \\cdot \\frac{Q_{\\max p}}{Q_{\\max\\text{đh}}} \\cdot \\frac{W_p Q_{\\max\\text{đh}}}{W_{\\text{đh}} Q_{\\max p}} = W_p$." },
      { q: "Khi tính tổng lượng lũ để phân tích tần suất, có cần cắt nước ngầm không?", a: "Theo QP-77 và TCVN 13615:2022 thì **không cần cắt** (giữ nguyên toàn phần để bảo đảm an toàn tổng lượng); chỉ khi tính hệ số dòng chảy trận lũ hoặc thu phóng chi tiết theo giáo trình NTS (2003) mới cắt trước rồi cộng lại sau." }
    ]
  },
  46: {
    chapter: "SGK Ch7 & TCVN 13615",
    difficulty: 1,
    flashKeys: ["2 nhóm tự nhiên: Khí tượng (nguồn) & Mặt đệm (tổn thất + tập trung)", "Cường độ mưa quyết định đỉnh lũ; lưu vực nhỏ (mưa rào) vs lớn (tổ hợp hình thế)", "Thấm là tổn thất chính; rừng/hồ cắt giảm đỉnh & kéo dài thời gian lũ", "Cơ chế: a_t < K_t (H₀) → a_t > K_t (T_cn) → rút nước (τ)"],
    intuition: "Cấu trúc trả lời cực dễ nhớ theo **3 chữ: Nguồn — Tổn thất — Tập trung**:\n- **Nguồn (Khí tượng):** Mưa rào (tổng lượng + cường độ + phân bố không gian/thời gian).\n- **Tổn thất (Mặt đệm):** Tán lá + điền trũng (chỉ quan trọng lúc đầu) và **thấm** (tổn thất **chính**, kéo dài suốt trận mưa; phụ thuộc loại đất & độ ẩm trước lũ!).\n- **Tập trung (Mặt đệm + Con người):** Độ dốc, chiều dài, diện tích $F$ (lớn → giảm mô-đun đỉnh $q_{\\max}$), hình dạng (nan quạt dễ **trùng đỉnh lũ**), rừng, ao hồ, đô thị hóa, hồ chứa.",
    keyTip: "Dẫn chứng thực tế Việt Nam ăn điểm: **lũ lịch sử sông Hồng tháng VIII/1971** (xoáy thấp dải hội tụ nhiệt đới + bão, mưa 100–300 mm phủ 85% lưu vực, tâm mưa 400–500 mm) và **Biển Hồ / Đồng Tháp Mười** điều tiết lũ ĐBSCL.",
    labLink: "flood",
    probes: [
      { q: "Tại sao hai trận mưa có tổng lượng như nhau (cùng 200 mm) nhưng đầu mùa lũ lại sinh lũ nhỏ hơn cuối mùa lũ?", a: "Vì đầu mùa lũ đất còn khô, độ ẩm ban đầu thấp nên cường độ thấm $K_t$ lớn, tán rừng và điền trũng còn trống → tổn thất $H_0$ lớn. Cuối mùa lũ đất đã ẩm/bão hòa nên $K_t$ nhỏ, hầu hết mưa chuyển thành dòng chảy mặt." },
      { q: "Phân biệt dòng chảy hoàn toàn và không hoàn toàn theo $T_{cn}$ và $\\tau$?", a: "Nếu thời gian cấp nước $T_{cn} \\ge \\tau$ (thời gian chảy tụ toàn lưu vực) → **dòng chảy hoàn toàn** (toàn bộ diện tích lưu vực cùng lúc góp nước về cửa ra). Nếu $T_{cn} < \\tau$ → **dòng chảy không hoàn toàn** (mưa ngừng trước khi nước từ đầu nguồn chảy kịp về cửa ra)." }
    ]
  }
};
