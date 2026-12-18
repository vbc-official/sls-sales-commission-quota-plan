import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
