#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="187"
SKILL_SLUG="sls-sales-commission-quota-plan"
REPO_URL="https://github.com/vbc-official/sls-sales-commission-quota-plan.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Mục tiêu doanh thu & Ngân sách lương Sales" "Doanh thu kế hoạch năm/quý và tỷ lệ chi phí nhân sự bán hàng cho phép trên tổng doanh thu."
  printf '  - %s: %s\n' "Cơ cấu vai trò đội Sales" "Phân biệt rõ SDR (tạo lịch hẹn), AE (chốt đơn mới), AM/KAM (gia hạn và mở rộng) để gắn đúng chỉ số."
  printf '  - %s: %s\n' "Dữ liệu năng suất lịch sử" "Doanh số trung bình mỗi nhân viên, chu kỳ bán hàng và tỷ lệ khách hàng rời bỏ sớm trong 3 tháng đầu."
  printf '  - %s: %s\n' "Mức lương cạnh tranh thị trường" "Thu nhập mục tiêu (OTE) theo từng vị trí để thu hút và giữ chân nhân sự giỏi."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Văn bản Quy chế KPI, Quota và Chính sách hoa hồng cho từng vị trí (SDR, AE, KAM)."
  printf '%s\n' "2. [ ] File Excel mô phỏng kịch bản chi phí lương thưởng theo các mức hoàn thành Quota (50% - 150%)."
  printf '%s\n' "3. [ ] Lộ trình Ramp-up Quota 3 tháng cho nhân sự Sales mới gia nhập."
  printf '%s\n' "4. [ ] Điều khoản Payment Trigger và Clawback bảo vệ dòng tiền."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
