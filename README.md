# Thiết kế Cơ chế KPI, hạn mức doanh số (Quota) và hoa hồng đội Sales

> **Nhóm chuyên môn:** Bán hàng B2B/B2C, CRM & Chăm sóc Khách hàng | **Kho độc lập:** `vbc-official/sls-sales-commission-quota-plan` | **Giấy phép:** MIT

Xây dựng hệ thống chỉ tiêu KPI hoạt động, hạn mức doanh số (Quota) công bằng và cơ cấu lương thưởng hoa hồng (OTE, Commission Tiers, Accelerator, Clawback) nhằm thúc đẩy đội ngũ Sales vượt chỉ tiêu bền vững.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Thiết kế Cơ chế KPI, hạn mức doanh số (Quota) và hoa hồng đội Sales** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Chính sách hoa hồng hiện tại quá phức tạp khiến nhân viên không tính được thu nhập của mình, hoặc quá dễ dãi khiến chi phí bán hàng vượt ngân sách.
- Đội Sales chỉ tập trung chốt các đơn hàng nhỏ dễ ăn hoặc bán bất chấp cho khách hàng kém chất lượng rồi để mặc CSKH xử lý hủy hợp đồng.
- Chuẩn bị bước vào năm tài chính mới hoặc mở rộng quy mô đội ngũ cần thiết lập OTE (On-Target Earnings) và Quota chuẩn.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `sls-sales-commission-quota-plan` để thực hiện: Thiết kế Cơ chế KPI, hạn mức doanh số (Quota) và hoa hồng đội Sales."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Thiết kế Cơ chế KPI, hạn mức doanh số (Quota) và hoa hồng đội Sales."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Thiết kế Cơ chế KPI, hạn mức doanh số (Quota) và hoa hồng đội Sales."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Bộ luật Lao động 45/2019/QH14 (quy định về tiền lương, thưởng, quy chế thưởng công khai tại nơi làm việc và tham khảo ý kiến đại diện người lao động).
- Luật Thuế Thu nhập cá nhân (nghĩa vụ khấu trừ thuế TNCN đối với khoản lương và hoa hồng kinh doanh).
- Nguyên tắc thiết kế Sales Compensation: Mô hình OTE (Base Salary / Variable Pay), Accelerator (thưởng gia tốc vượt mốc), Decelerator (giảm tỷ lệ dưới ngưỡng sàn) và Clawback (thu hồi hoa hồng).

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Mục tiêu doanh thu & Ngân sách lương Sales** | Doanh thu kế hoạch năm/quý và tỷ lệ chi phí nhân sự bán hàng cho phép trên tổng doanh thu. |
| **Cơ cấu vai trò đội Sales** | Phân biệt rõ SDR (tạo lịch hẹn), AE (chốt đơn mới), AM/KAM (gia hạn và mở rộng) để gắn đúng chỉ số. |
| **Dữ liệu năng suất lịch sử** | Doanh số trung bình mỗi nhân viên, chu kỳ bán hàng và tỷ lệ khách hàng rời bỏ sớm trong 3 tháng đầu. |
| **Mức lương cạnh tranh thị trường** | Thu nhập mục tiêu (OTE) theo từng vị trí để thu hút và giữ chân nhân sự giỏi. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Mục tiêu doanh thu & Ngân sách lương Sales": "<Doanh thu kế hoạch năm/quý và tỷ lệ chi phí nhân>",
  "Cơ cấu vai trò đội Sales": "<Phân biệt rõ SDR (tạo lịch hẹn), AE (chốt đơn mớ>",
  "Dữ liệu năng suất lịch sử": "<Doanh số trung bình mỗi nhân viên, chu kỳ bán hà>",
  "Mức lương cạnh tranh thị trường": "<Thu nhập mục tiêu (OTE) theo từng vị trí để thu >"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Xác định tỷ lệ Lương cứng / Lương biến đổi (Pay Mix) và OTE
  - Thiết lập tỷ lệ Pay Mix phù hợp với tính chất công việc (ví dụ: SDR 70/30, AE săn mới 50/50 hoặc 60/40, KAM giữ khách 70/30).
  - Đảm bảo mức lương cứng đáp ứng tối thiểu lương tối thiểu vùng và mức sống cơ bản theo quy định pháp luật.

### Bước 2: Thiết lập Hạn mức doanh số (Quota) khả thi
  - Tính Quota dựa trên tỷ lệ OTE (thông thường Quota năm = 4 đến 6 lần OTE đối với B2B SaaS/dịch vụ, tùy biên lợi nhuận ngành).
  - Áp dụng giai đoạn làm quen (Ramp-up Period) 2-3 tháng đầu cho nhân viên mới (ví dụ: tháng 1 đạt 30% Quota, tháng 2 đạt 60%, tháng 3 đạt 100%).

### Bước 3: Thiết kế Bậc thang hoa hồng (Tiers), Ngưỡng sàn và Gia tốc
  - Đặt ngưỡng sàn kích hoạt hoa hồng (Threshold/Cliff, ví dụ: đạt < 50% Quota không hưởng hoặc hưởng tỷ lệ thấp) để tránh tâm lý ỷ lại.
  - Thiết kế bậc gia tốc (Accelerator) khi vượt 100% Quota (ví dụ: từ 100-120% nhân hệ số 1.25x, > 120% nhân 1.5x) và KHÔNG đặt trần thu nhập (Uncapped Commission) cho nhóm vượt chỉ tiêu.

### Bước 4: Bổ sung điều khoản bảo vệ chất lượng (Payment Trigger & Clawback)
  - Quy định thời điểm tính hoa hồng là khi tiền đã về tài khoản công ty (Cash Collected) thay vì chỉ lúc mới ký hợp đồng giấy.
  - Áp dụng điều khoản thu hồi/cấn trừ hoa hồng (Clawback) nếu khách hàng hủy hợp đồng hoặc không thanh toán kỳ tiếp theo trong vòng 60-90 ngày đầu.

### Bước 5: Mô phỏng kịch bản tài chính và ban hành quy chế minh bạch
  - Chạy thử bảng tính trên 3 kịch bản (Đạt 60%, 100%, 150% kế hoạch) để kiểm tra tổng quỹ lương thưởng không phá vỡ biên lợi nhuận công ty.
  - Ban hành Quy chế lương thưởng rõ ràng bằng văn bản, kèm bảng tính tự động giúp Sales tự theo dõi hoa hồng hàng ngày.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Công thức Thu nhập mục tiêu: OTE = Lương cơ bản (Base) + Hoa hồng khi đạt 100% Quota (Target Variable).
- Quy tắc 3 chỉ số tối đa: Mỗi vị trí Sales chỉ nên gắn tối đa 3 chỉ số tính thưởng (1 chỉ số chính chiếm >= 70% trọng số, 1-2 chỉ số phụ về chất lượng/KPI hoạt động).
- Thời điểm chi trả: Tính hoa hồng theo tháng hoặc quý dựa trên doanh thu thực thu (Cash-in) để đảm bảo dòng tiền doanh nghiệp.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Đặt trần hoa hồng (Cap) khiến nhân viên giỏi sau khi đạt 100% chỉ tiêu ở tuần thứ 3 liền cố tình giữ hợp đồng sang tháng sau mới ký.
- [!] Trả hoa hồng ngay khi ký hợp đồng mà không kiểm soát công nợ, dẫn đến Sales bán cho khách nợ xấu không thu được tiền.
- [!] Thay đổi công thức tính thưởng liên tục giữa kỳ làm mất niềm tin của đội ngũ kinh doanh.

### Checklist đầu ra bắt buộc
- [ ] Văn bản Quy chế KPI, Quota và Chính sách hoa hồng cho từng vị trí (SDR, AE, KAM).
- [ ] File Excel mô phỏng kịch bản chi phí lương thưởng theo các mức hoàn thành Quota (50% - 150%).
- [ ] Lộ trình Ramp-up Quota 3 tháng cho nhân sự Sales mới gia nhập.
- [ ] Điều khoản Payment Trigger và Clawback bảo vệ dòng tiền.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/sls-sales-commission-quota-plan.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\sls-sales-commission-quota-plan` (Windows) hoặc `~/.gemini/config/plugins/sls-sales-commission-quota-plan` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/sls-sales-commission-quota-plan/` vào `.agents/skills/sls-sales-commission-quota-plan` hoặc `.claude/skills/sls-sales-commission-quota-plan`.

### Cấu trúc tệp trong Repository
```text
sls-sales-commission-quota-plan/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/sls-sales-commission-quota-plan/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
