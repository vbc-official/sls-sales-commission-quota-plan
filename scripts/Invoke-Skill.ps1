<#
.SYNOPSIS
PowerShell runner for standalone skill repository sls-sales-commission-quota-plan.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/sls-sales-commission-quota-plan'
)

$ErrorActionPreference = 'Stop'
$SkillId = '187'
$SkillSlug = 'sls-sales-commission-quota-plan'
$RepoUrl = 'https://github.com/vbc-official/sls-sales-commission-quota-plan.git'

$RequiredInputs = @(
    @{ Field = 'Mục tiêu doanh thu & Ngân sách lương Sales'; Detail = 'Doanh thu kế hoạch năm/quý và tỷ lệ chi phí nhân sự bán hàng cho phép trên tổng doanh thu.' },
    @{ Field = 'Cơ cấu vai trò đội Sales'; Detail = 'Phân biệt rõ SDR (tạo lịch hẹn), AE (chốt đơn mới), AM/KAM (gia hạn và mở rộng) để gắn đúng chỉ số.' },
    @{ Field = 'Dữ liệu năng suất lịch sử'; Detail = 'Doanh số trung bình mỗi nhân viên, chu kỳ bán hàng và tỷ lệ khách hàng rời bỏ sớm trong 3 tháng đầu.' },
    @{ Field = 'Mức lương cạnh tranh thị trường'; Detail = 'Thu nhập mục tiêu (OTE) theo từng vị trí để thu hút và giữ chân nhân sự giỏi.' }
)
$Checklist = @(
    'Văn bản Quy chế KPI, Quota và Chính sách hoa hồng cho từng vị trí (SDR, AE, KAM).',
    'File Excel mô phỏng kịch bản chi phí lương thưởng theo các mức hoàn thành Quota (50% - 150%).',
    'Lộ trình Ramp-up Quota 3 tháng cho nhân sự Sales mới gia nhập.',
    'Điều khoản Payment Trigger và Clawback bảo vệ dòng tiền.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Thiết kế Cơ chế KPI, hạn mức doanh số (Quota) và hoa hồng đội Sales'
            Category = 'Bán hàng B2B/B2C, CRM & Chăm sóc Khách hàng'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
