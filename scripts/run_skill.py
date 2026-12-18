#!/usr/bin/env python3
"""Python runner and input validator for sls-sales-commission-quota-plan."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "187",
  "slug": "sls-sales-commission-quota-plan",
  "title": "Thiết kế Cơ chế KPI, hạn mức doanh số (Quota) và hoa hồng đội Sales",
  "description": "Xây dựng hệ thống chỉ tiêu KPI hoạt động, hạn mức doanh số (Quota) công bằng và cơ cấu lương thưởng hoa hồng (OTE, Commission Tiers, Accelerator, Clawback) nhằm thúc đẩy đội ngũ Sales vượt chỉ tiêu bền vững.",
  "category": "Bán hàng B2B/B2C, CRM & Chăm sóc Khách hàng",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Mục tiêu doanh thu & Ngân sách lương Sales",
      "detail": "Doanh thu kế hoạch năm/quý và tỷ lệ chi phí nhân sự bán hàng cho phép trên tổng doanh thu."
    },
    {
      "field": "Cơ cấu vai trò đội Sales",
      "detail": "Phân biệt rõ SDR (tạo lịch hẹn), AE (chốt đơn mới), AM/KAM (gia hạn và mở rộng) để gắn đúng chỉ số."
    },
    {
      "field": "Dữ liệu năng suất lịch sử",
      "detail": "Doanh số trung bình mỗi nhân viên, chu kỳ bán hàng và tỷ lệ khách hàng rời bỏ sớm trong 3 tháng đầu."
    },
    {
      "field": "Mức lương cạnh tranh thị trường",
      "detail": "Thu nhập mục tiêu (OTE) theo từng vị trí để thu hút và giữ chân nhân sự giỏi."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Xác định tỷ lệ Lương cứng / Lương biến đổi (Pay Mix) và OTE",
      "actions": [
        "Thiết lập tỷ lệ Pay Mix phù hợp với tính chất công việc (ví dụ: SDR 70/30, AE săn mới 50/50 hoặc 60/40, KAM giữ khách 70/30).",
        "Đảm bảo mức lương cứng đáp ứng tối thiểu lương tối thiểu vùng và mức sống cơ bản theo quy định pháp luật."
      ]
    },
    {
      "stepTitle": "Thiết lập Hạn mức doanh số (Quota) khả thi",
      "actions": [
        "Tính Quota dựa trên tỷ lệ OTE (thông thường Quota năm = 4 đến 6 lần OTE đối với B2B SaaS/dịch vụ, tùy biên lợi nhuận ngành).",
        "Áp dụng giai đoạn làm quen (Ramp-up Period) 2-3 tháng đầu cho nhân viên mới (ví dụ: tháng 1 đạt 30% Quota, tháng 2 đạt 60%, tháng 3 đạt 100%)."
      ]
    },
    {
      "stepTitle": "Thiết kế Bậc thang hoa hồng (Tiers), Ngưỡng sàn và Gia tốc",
      "actions": [
        "Đặt ngưỡng sàn kích hoạt hoa hồng (Threshold/Cliff, ví dụ: đạt < 50% Quota không hưởng hoặc hưởng tỷ lệ thấp) để tránh tâm lý ỷ lại.",
        "Thiết kế bậc gia tốc (Accelerator) khi vượt 100% Quota (ví dụ: từ 100-120% nhân hệ số 1.25x, > 120% nhân 1.5x) và KHÔNG đặt trần thu nhập (Uncapped Commission) cho nhóm vượt chỉ tiêu."
      ]
    },
    {
      "stepTitle": "Bổ sung điều khoản bảo vệ chất lượng (Payment Trigger & Clawback)",
      "actions": [
        "Quy định thời điểm tính hoa hồng là khi tiền đã về tài khoản công ty (Cash Collected) thay vì chỉ lúc mới ký hợp đồng giấy.",
        "Áp dụng điều khoản thu hồi/cấn trừ hoa hồng (Clawback) nếu khách hàng hủy hợp đồng hoặc không thanh toán kỳ tiếp theo trong vòng 60-90 ngày đầu."
      ]
    },
    {
      "stepTitle": "Mô phỏng kịch bản tài chính và ban hành quy chế minh bạch",
      "actions": [
        "Chạy thử bảng tính trên 3 kịch bản (Đạt 60%, 100%, 150% kế hoạch) để kiểm tra tổng quỹ lương thưởng không phá vỡ biên lợi nhuận công ty.",
        "Ban hành Quy chế lương thưởng rõ ràng bằng văn bản, kèm bảng tính tự động giúp Sales tự theo dõi hoa hồng hàng ngày."
      ]
    }
  ],
  "rules": [
    "Công thức Thu nhập mục tiêu: OTE = Lương cơ bản (Base) + Hoa hồng khi đạt 100% Quota (Target Variable).",
    "Quy tắc 3 chỉ số tối đa: Mỗi vị trí Sales chỉ nên gắn tối đa 3 chỉ số tính thưởng (1 chỉ số chính chiếm >= 70% trọng số, 1-2 chỉ số phụ về chất lượng/KPI hoạt động).",
    "Thời điểm chi trả: Tính hoa hồng theo tháng hoặc quý dựa trên doanh thu thực thu (Cash-in) để đảm bảo dòng tiền doanh nghiệp."
  ],
  "pitfalls": [
    "Đặt trần hoa hồng (Cap) khiến nhân viên giỏi sau khi đạt 100% chỉ tiêu ở tuần thứ 3 liền cố tình giữ hợp đồng sang tháng sau mới ký.",
    "Trả hoa hồng ngay khi ký hợp đồng mà không kiểm soát công nợ, dẫn đến Sales bán cho khách nợ xấu không thu được tiền.",
    "Thay đổi công thức tính thưởng liên tục giữa kỳ làm mất niềm tin của đội ngũ kinh doanh."
  ],
  "checklist": [
    "Văn bản Quy chế KPI, Quota và Chính sách hoa hồng cho từng vị trí (SDR, AE, KAM).",
    "File Excel mô phỏng kịch bản chi phí lương thưởng theo các mức hoàn thành Quota (50% - 150%).",
    "Lộ trình Ramp-up Quota 3 tháng cho nhân sự Sales mới gia nhập.",
    "Điều khoản Payment Trigger và Clawback bảo vệ dòng tiền."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
