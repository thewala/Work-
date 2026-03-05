import { useState } from "react";

// ─── CONSTANTS ────────────────────────────────────────────────────────────────

const REVIEW_CATEGORIES = [
  { id: "social_security",   label: "Social Security Enrolled",  desc: "Company registers you for social security",        icon: "🛡️" },
  { id: "health_insurance",  label: "Health Insurance Provided", desc: "Medical coverage included in contract",            icon: "🏥" },
  { id: "overtime",          label: "Overtime Properly Paid",    desc: "Extra hours compensated at legal rate",            icon: "💰" },
  { id: "working_hours",     label: "Working Hours Respected",   desc: "Shifts match your contract hours",                icon: "⏱️" },
  { id: "workplace_respect", label: "Respectful Workplace",      desc: "No harassment, discrimination or abuse",          icon: "🤝" },
  { id: "contract_honored",  label: "Contract Terms Honored",    desc: "Employer follows what was signed",                icon: "📄" },
  { id: "safety_standards",  label: "Safety Standards Met",      desc: "Proper safety equipment and procedures",          icon: "⚠️" },
  { id: "leaves_granted",    label: "Leaves & Holidays Granted", desc: "Annual and sick leave given as agreed",           icon: "🌿" },
  { id: "salary_on_time",    label: "Salary Paid on Time",       desc: "Payday is consistent and never delayed",          icon: "📅" },
  { id: "promotions_fair",   label: "Fair Promotions",           desc: "Advancement based on merit, not favoritism",      icon: "📈" },
];

const SALARY_RANGES   = ["Under 300 JD","300–500 JD","500–800 JD","800–1,200 JD","1,200–2,000 JD","2,000 JD+"];
const HIERARCHY       = ["Intern","Junior","Mid-level","Senior","Team Lead","Manager","Director","C-Level / Executive"];
const SECTORS         = ["Technology","Healthcare","Construction","Education","Finance","Retail","Manufacturing","Hospitality","Transportation","Legal"];
const COMPANY_SIZES   = ["1–10","11–50","51–200","201–500","500+"];
const WORK_ENV_FIELDS = ["Office Type","Remote Policy","Equipment Provided","Dress Code","Parking","Cafeteria / Kitchen","Prayer Room","Disability Access","Nursing Room","Team Bonding Activities"];

// ─── AUTH CODE GENERATOR ─────────────────────────────────────────────────────

const generateContractCode = (nationalId, companyId, role) => {
  const year  = new Date().getFullYear();
  const seg1  = nationalId.replace(/\D/g,"").slice(-4);
  const seg2  = String(companyId).padStart(2,"0");
  const seg3  = String(Math.floor(Math.random()*9000)+1000);
  return `EMP-${year}-${seg2}${seg3}`;
};

const generateAuthCode = () => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({length:16},(_,i)=>(i>0&&i%4===0?"-":"")+chars[Math.floor(Math.random()*chars.length)]).join("").replace(/^-/,"");
};

// ─── MOCK DATA ────────────────────────────────────────────────────────────────

const MOCK_COMPANIES = [
  {
    id: 1, name: "TechCorp Solutions", sector: "Technology", size: "201–500",
    verified: true, reviews: 87, registeredDate: "2021-03-14",
    crn: "CRN-10012", adminEmail: "admin@techcorp.jo",
    contractsUploaded: 143, registeredEmployees: 210, lastContractUpload: "2025-02-28",
    contractUploadRate: 68, // % of employees with uploaded contracts
    workEnv: { "Office Type":"Open-plan","Remote Policy":"Hybrid 3 days","Equipment Provided":"Laptop + monitor","Dress Code":"Smart casual","Parking":"Free underground","Cafeteria / Kitchen":"Full cafeteria","Prayer Room":"Yes – 2 rooms","Disability Access":"Partial","Nursing Room":"Yes","Team Bonding Activities":"Quarterly" },
    answers: { social_security:[72,15], health_insurance:[68,19], overtime:[28,59], working_hours:[31,56], workplace_respect:[70,17], contract_honored:[74,13], safety_standards:[80,7], leaves_granted:[55,32], salary_on_time:[60,27], promotions_fair:[40,47] },
    salaryData: { "300–500 JD":8,"500–800 JD":29,"800–1,200 JD":35,"1,200–2,000 JD":15 },
    flag: "⚠️ Overtime violations flagged",
    vacancies: [
      { id:"v1", title:"Senior Frontend Developer", level:"Senior",  salary:"1,200–2,000 JD", type:"Full-time", contact:"careers@techcorp.jo", posted:"3 days ago" },
      { id:"v2", title:"Product Manager",           level:"Manager", salary:"1,200–2,000 JD", type:"Full-time", contact:"careers@techcorp.jo", posted:"1 week ago" },
    ],
    improvements: [
      { cat:"overtime",       priority:"High",   action:"Review overtime policy and ensure legal rate payment", status:"In Progress" },
      { cat:"working_hours",  priority:"High",   action:"Audit shift schedules against contracted hours",       status:"Planned" },
      { cat:"promotions_fair",priority:"Medium", action:"Introduce structured promotion review process",        status:"Planned" },
    ],
  },
  {
    id: 2, name: "MediCare Clinic Group", sector: "Healthcare", size: "51–200",
    verified: true, reviews: 54, registeredDate: "2020-07-22",
    crn: "CRN-20044", adminEmail: "admin@medicare.jo",
    contractsUploaded: 54, registeredEmployees: 60, lastContractUpload: "2025-02-20",
    contractUploadRate: 90,
    workEnv: { "Office Type":"Medical facility","Remote Policy":"On-site only","Equipment Provided":"All medical gear","Dress Code":"Uniform provided","Parking":"Staff lot","Cafeteria / Kitchen":"Shared kitchen","Prayer Room":"Yes","Disability Access":"Full","Nursing Room":"Yes","Team Bonding Activities":"Monthly" },
    answers: { social_security:[52,2], health_insurance:[53,1], overtime:[44,10], working_hours:[40,14], workplace_respect:[50,4], contract_honored:[51,3], safety_standards:[53,1], leaves_granted:[48,6], salary_on_time:[50,4], promotions_fair:[44,10] },
    salaryData: { "500–800 JD":18,"800–1,200 JD":24,"1,200–2,000 JD":12 },
    flag: null,
    vacancies: [{ id:"v3", title:"Registered Nurse", level:"Mid-level", salary:"500–800 JD", type:"Full-time", contact:"hr@medicare.jo", posted:"2 days ago" }],
    improvements: [],
  },
  {
    id: 3, name: "BuildRight Construction", sector: "Construction", size: "201–500",
    verified: false, reviews: 31, registeredDate: "2022-01-05",
    crn: "CRN-30091", adminEmail: "admin@buildright.jo",
    contractsUploaded: 4, registeredEmployees: 280, lastContractUpload: "2024-06-10",
    contractUploadRate: 1, // nearly zero — major red flag
    workEnv: { "Office Type":"Site-based","Remote Policy":"None","Equipment Provided":"Safety gear","Dress Code":"PPE required","Parking":"Open yard","Cafeteria / Kitchen":"None","Prayer Room":"Temporary","Disability Access":"None","Nursing Room":"None","Team Bonding Activities":"None" },
    answers: { social_security:[8,23], health_insurance:[9,22], overtime:[5,26], working_hours:[7,24], workplace_respect:[12,19], contract_honored:[6,25], safety_standards:[4,27], leaves_granted:[10,21], salary_on_time:[9,22], promotions_fair:[8,23] },
    salaryData: { "Under 300 JD":5,"300–500 JD":18,"500–800 JD":8 },
    flag: "🔴 Under labor ministry investigation",
    vacancies: [],
    improvements: [
      { cat:"safety_standards", priority:"Critical", action:"Immediately audit all site safety equipment",        status:"Overdue" },
      { cat:"social_security",  priority:"Critical", action:"Enroll all employees in social security within 7d", status:"Overdue" },
    ],
  },
  {
    id: 4, name: "RetailMax Jordan", sector: "Retail", size: "51–200",
    verified: true, reviews: 12, registeredDate: "2023-05-01",
    crn: "CRN-40018", adminEmail: "admin@retailmax.jo",
    contractsUploaded: 0, registeredEmployees: 95, lastContractUpload: null,
    contractUploadRate: 0, // zero contracts — auto red-flagged
    workEnv: {},
    answers: { social_security:[5,7], health_insurance:[4,8], overtime:[3,9], working_hours:[4,8], workplace_respect:[6,6], contract_honored:[2,10], safety_standards:[5,7], leaves_granted:[3,9], salary_on_time:[6,6], promotions_fair:[4,8] },
    salaryData: { "Under 300 JD":20, "300–500 JD":35 },
    flag: "🔴 No contracts uploaded — employees unprotected",
    vacancies: [],
    improvements: [],
  },
];

// Each employee has multiple contract "jobs"
const MOCK_EMPLOYEES = {
  "9-123456789": {
    nationalId: "9-123456789",
    name: "Ahmad Al-Rashid",
    contracts: [
      {
        contractCode: "EMP-2024-0192", companyId: 1, company: "TechCorp Solutions",
        role: "Senior Engineer", level: "Senior", salary: "800–1,200 JD", type: "Full-time",
        startDate: "2022-03-01", status: "Active", reviewed: true, reviewDate: "2025-01-14",
        contractText: `EMPLOYMENT CONTRACT

Employer: TechCorp Solutions LLC, registered under Commercial Registration No. CRN-10012, Amman, Jordan.
Employee: Ahmad Al-Rashid, National ID 9-123456789.
Position: Senior Software Engineer, Technology Department.
Contract Type: Full-time, Permanent.
Commencement Date: 1 March 2022.

1. WORKING HOURS
The Employee shall work 9 hours per day, 6 days per week, totalling 54 hours per week. Work hours are from 8:00 AM to 5:00 PM, Saturday through Thursday. No additional compensation shall be provided for hours worked beyond 48 hours per week as these are considered part of the standard role requirements.

2. REMUNERATION
The Employee shall receive a monthly gross salary of 950 JD. Salary shall be paid within the first 10 working days of the following month. The company reserves the right to delay salary payment for up to 30 additional days in cases of financial hardship without prior notice.

3. SOCIAL SECURITY
The Employee is responsible for arranging their own social security enrollment. The Employer shall deduct the employee's social security contribution from the gross salary if enrollment occurs, but shall bear no obligation to initiate enrollment.

4. ANNUAL LEAVE
The Employee is entitled to 10 days of paid annual leave per year for the first 3 years of service. Leave must be approved 30 days in advance and cannot be carried forward to the following year under any circumstances.

5. OVERTIME
Any work beyond standard hours shall be compensated at the regular hourly rate with no premium. Overtime is mandatory upon employer request and refusal may result in disciplinary action.

6. HEALTH INSURANCE
The Employer may, at its sole discretion, provide health insurance coverage. There is no contractual obligation to do so, and coverage may be withdrawn at any time without notice.

7. TERMINATION
Either party may terminate this contract with 7 days written notice. Upon termination by the employer, no end-of-service gratuity is payable if the employee has served fewer than 5 years.

8. NON-COMPETE
The Employee agrees not to work for any competitor company within Jordan for a period of 3 years following termination of this contract.

9. CONFIDENTIALITY
All company information, code, client data, and business processes are strictly confidential and remain the sole property of TechCorp Solutions in perpetuity.

Signed on behalf of TechCorp Solutions: _______________ Date: 1 March 2022
Employee Signature: _______________ Date: 1 March 2022`,
      },
      {
        contractCode: "EMP-2023-0088", companyId: 2, company: "MediCare Clinic Group",
        role: "IT Consultant", level: "Mid-level", salary: "300–500 JD", type: "Part-time",
        startDate: "2021-07-15", status: "Active", reviewed: false, reviewDate: null,
        contractText: `PART-TIME CONSULTANCY AGREEMENT

Employer: MediCare Clinic Group, Registration No. CRN-20044, Amman, Jordan.
Consultant: Ahmad Al-Rashid, National ID 9-123456789.
Role: IT Systems Consultant.
Contract Type: Part-time, Fixed Term — renewable annually.
Start Date: 15 July 2021.

1. SCOPE OF WORK
The Consultant shall provide IT support services for 20 hours per week, scheduled mutually. Tasks include system maintenance, network support, and staff training on internal software.

2. COMPENSATION
A monthly retainer of 400 JD shall be paid by the 5th of each following month. No additional benefits, insurance, or allowances are included in this agreement.

3. SOCIAL SECURITY & TAXES
As a part-time consultant, enrollment in social security is not provided by the Employer. The Consultant bears full responsibility for tax declarations and any government contributions.

4. LEAVE
No paid leave entitlement applies under this part-time agreement. The Consultant may take unpaid breaks by mutual agreement.

5. INTELLECTUAL PROPERTY
All software, scripts, configurations, and documentation produced during the engagement are the exclusive property of MediCare Clinic Group.

6. TERMINATION
Either party may terminate this agreement with 14 days written notice. No gratuity or severance is applicable under this contract.

7. CONFIDENTIALITY
Patient data, clinic operations, and all proprietary systems must be kept strictly confidential. Breach of this clause will result in immediate termination and potential legal action.

Signed: MediCare Clinic Group _______________ Date: 15 July 2021
Consultant Signature: _______________ Date: 15 July 2021`,
      },
      {
        contractCode: "EMP-2021-0031", companyId: 3, company: "BuildRight Construction",
        role: "Systems Analyst", level: "Junior", salary: "300–500 JD", type: "Contract",
        startDate: "2021-01-10", status: "Ended", reviewed: true, reviewDate: "2022-08-20",
        contractText: `FIXED-TERM EMPLOYMENT CONTRACT

Employer: BuildRight Construction Co., CRN-30091, Zarqa, Jordan.
Employee: Ahmad Al-Rashid, National ID 9-123456789.
Position: Junior Systems Analyst.
Contract Duration: 12 months from 10 January 2021 to 9 January 2022.

1. WORKING HOURS
The Employee shall work 10 hours per day, 6 days per week. Site hours begin at 6:30 AM. No overtime compensation is provided as extended hours are inherent to construction project work.

2. SALARY
Monthly gross salary of 380 JD, paid in cash on the last day of each month. The company may make deductions for equipment damage or safety violations.

3. SOCIAL SECURITY
The Employer shall register the Employee with the Social Security Corporation within 60 days of the start date, subject to project budget availability.

4. SAFETY
The Employee is responsible for sourcing their own personal protective equipment (PPE). The company will reimburse up to 15 JD per month for PPE costs upon presentation of receipts.

5. ACCOMMODATION
The Employee may use company-provided site accommodation. Accommodation costs of 50 JD per month will be deducted from the monthly salary.

6. LEAVE
The Employee is entitled to 7 days unpaid leave per contract year. No paid annual leave applies under this fixed-term arrangement.

7. CONTRACT RENEWAL
Renewal is at the sole discretion of the Employer. The Employee has no right to renewal or permanent employment.

8. TERMINATION
The Employer may terminate this contract immediately and without notice if project requirements change, funding is reduced, or the Employee is deemed unsatisfactory.

Signed: BuildRight Construction _______________ Date: 10 January 2021
Employee Signature: _______________ Date: 10 January 2021`,
      },
    ],
  },
};

const MOCK_NOTIFICATIONS = [
  { id:1, type:"critical", company:"BuildRight Construction", message:"Safety Standards compliance dropped to 13% — 27 employees reported violations", time:"2 hours ago", read:false, action:"Open Investigation" },
  { id:2, type:"warning",  company:"TechCorp Solutions",      message:"Overtime violations reported by 59 employees (68% No rate)",                   time:"5 hours ago", read:false, action:"Review Reports" },
  { id:3, type:"info",     company:"MediCare Clinic Group",   message:"New contract batch uploaded — 12 employee records added",                       time:"1 day ago",   read:true,  action:"View Contracts" },
  { id:4, type:"critical", company:"BuildRight Construction", message:"Social Security enrollment compliance at 26% — potential legal violation",       time:"1 day ago",   read:false, action:"Issue Warning" },
  { id:5, type:"success",  company:"MediCare Clinic Group",   message:"Compliance score improved from 82% to 91% this month",                         time:"2 days ago",  read:true,  action:"View Report" },
];

const MOCK_FINES = [
  { id:1, company:"BuildRight Construction", violation:"Safety Standards Non-Compliance",  amount:15000, currency:"JD", status:"Unpaid",   issued:"2025-01-15", due:"2025-03-15", caseRef:"LM-2025-0031" },
  { id:2, company:"BuildRight Construction", violation:"Social Security Enrollment Failure",amount:8500,  currency:"JD", status:"Unpaid",   issued:"2025-01-20", due:"2025-03-20", caseRef:"LM-2025-0032" },
  { id:3, company:"TechCorp Solutions",      violation:"Overtime Payment Violations",       amount:4200,  currency:"JD", status:"Disputed", issued:"2025-02-01", due:"2025-04-01", caseRef:"LM-2025-0041" },
  { id:4, company:"TechCorp Solutions",      violation:"Working Hours Breach",              amount:2800,  currency:"JD", status:"Paid",     issued:"2024-11-10", due:"2025-01-10", caseRef:"LM-2024-0198" },
];

const RIGHTS_GUIDE = [
  { category:"Social Security", icon:"🛡️", color:"#3b82f6", rights:[
    { title:"Mandatory Enrollment",    detail:"Your employer must register you within 30 days of your first working day.",      law:"Social Security Law No. 1 of 2014, Art. 13" },
    { title:"Employer Contribution",   detail:"Employer must pay 14.25% of your salary. Cannot be deducted from your wages.",   law:"Article 31 — Contribution Rates" },
    { title:"Your Entitlements",       detail:"Covers: old-age pension, work injuries, maternity leave, disability benefits.",   law:"Article 7 — Coverage Scope" },
  ]},
  { category:"Working Hours", icon:"⏱️", color:"#10b981", rights:[
    { title:"Maximum Hours",           detail:"Max 8 hours/day, 48 hours/week. Ramadan reduced by 2 hours daily.",              law:"Labour Law No. 8 of 1996, Art. 57" },
    { title:"Rest Periods",            detail:"At least 1 hour rest after every 5 consecutive working hours.",                  law:"Article 58 — Daily Rest" },
    { title:"Weekly Rest",             detail:"Full day off per week. Working on rest day requires 150% pay.",                  law:"Article 61 — Weekly Rest" },
  ]},
  { category:"Overtime", icon:"💰", color:"#f59e0b", rights:[
    { title:"Overtime Rate",           detail:"Work beyond 8hrs/day must be paid at 125% of regular hourly wage.",              law:"Labour Law Article 59 — Overtime" },
    { title:"Night Shift Premium",     detail:"Work between 10 PM and 6 AM: minimum 125% of regular pay.",                     law:"Article 60 — Night Work" },
    { title:"Cannot Be Forced",        detail:"You cannot be forced into overtime except in legal emergencies.",                law:"Article 59(b) — Consent Requirement" },
  ]},
  { category:"Leave & Holidays", icon:"🌿", color:"#6366f1", rights:[
    { title:"Annual Leave",            detail:"After 1 year: 14 days/year. After 5 years: 21 days/year.",                      law:"Labour Law Article 61 — Annual Leave" },
    { title:"Sick Leave",              detail:"14 days fully paid sick leave/year with medical certification.",                 law:"Article 65 — Sick Leave" },
    { title:"Maternity Leave",         detail:"10 weeks fully paid. Cannot be terminated during or 6 months after.",           law:"Article 70 — Maternity Leave" },
  ]},
  { category:"Safety", icon:"⚠️", color:"#ef4444", rights:[
    { title:"Safe Environment",        detail:"Employer must provide safe workplace, equipment at no cost to you.",             law:"Labour Law Articles 77–83" },
    { title:"Right to Refuse",         detail:"You may refuse work posing serious risk to life without disciplinary action.",   law:"Article 80 — Right to Refuse" },
    { title:"Injury Compensation",     detail:"Employer covers all medical costs and disability compensation.",                 law:"Social Security Law — Work Injuries" },
  ]},
  { category:"Contracts", icon:"📄", color:"#8b5cf6", rights:[
    { title:"Written Contract",        detail:"Every job must have a written Arabic contract signed by both parties.",          law:"Labour Law Article 25" },
    { title:"Termination Notice",      detail:"30 days notice required (60 days for 5+ years service).",                       law:"Article 28 — Notice Period" },
    { title:"End of Service",          detail:"Upon termination: one month salary per year of service.",                       law:"Article 32 — End of Service" },
  ]},
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────

const complianceScore = (answers) => {
  const cats = Object.values(answers);
  const yes = cats.reduce((s,[y])=>s+y,0);
  const all = cats.reduce((s,[y,n])=>s+y+n,0);
  return all ? Math.round((yes/all)*100) : 0;
};

const complianceInfo = (score) => {
  if (score>=75) return { label:"Compliant",      color:"#10b981", bg:"rgba(16,185,129,0.12)", border:"rgba(16,185,129,0.3)"  };
  if (score>=50) return { label:"Needs Review",   color:"#f59e0b", bg:"rgba(245,158,11,0.12)", border:"rgba(245,158,11,0.3)"  };
  return           { label:"Non-Compliant",  color:"#ef4444", bg:"rgba(239,68,68,0.12)",  border:"rgba(239,68,68,0.3)"   };
};

const catScore = (co, catId) => {
  const [y,n] = co.answers[catId];
  return Math.round((y/(y+n))*100);
};

const contractStatus = (co) => {
  const rate = co.contractUploadRate ?? 0;
  if (rate === 0)   return { level: "CRITICAL", label: "No Contracts Uploaded",    color: "#ef4444", bg: "rgba(239,68,68,0.12)",  border: "rgba(239,68,68,0.35)",  icon: "🚫" };
  if (rate < 30)    return { level: "CRITICAL", label: "Critically Under-Reported", color: "#ef4444", bg: "rgba(239,68,68,0.10)",  border: "rgba(239,68,68,0.30)",  icon: "🔴" };
  if (rate < 60)    return { level: "WARNING",  label: "Partially Reported",        color: "#f59e0b", bg: "rgba(245,158,11,0.10)", border: "rgba(245,158,11,0.30)", icon: "⚠️" };
  if (rate < 85)    return { level: "CAUTION",  label: "Mostly Reported",           color: "#f97316", bg: "rgba(249,115,22,0.08)", border: "rgba(249,115,22,0.25)", icon: "🟡" };
  return              { level: "OK",       label: "Fully Reported",            color: "#10b981", bg: "rgba(16,185,129,0.10)", border: "rgba(16,185,129,0.30)", icon: "✅" };
};

const autoRedFlags = (co) => {
  const flags = [];
  const rate = co.contractUploadRate ?? 0;
  const daysSinceUpload = co.lastContractUpload
    ? Math.floor((Date.now() - new Date(co.lastContractUpload)) / 86400000)
    : 999;
  if (rate === 0)              flags.push({ severity:"CRITICAL", msg:`Zero contracts uploaded for ${co.registeredEmployees} registered employees` });
  else if (rate < 30)          flags.push({ severity:"CRITICAL", msg:`Only ${rate}% of employees have uploaded contracts (${co.contractsUploaded}/${co.registeredEmployees})` });
  else if (rate < 60)          flags.push({ severity:"WARNING",  msg:`${100-rate}% of employees have no contract on file (${co.registeredEmployees - co.contractsUploaded} missing)` });
  if (daysSinceUpload > 180)   flags.push({ severity:"WARNING",  msg:`No contract uploaded in ${Math.floor(daysSinceUpload/30)} months — possible off-books hiring` });
  if (complianceScore(co.answers) < 40) flags.push({ severity:"CRITICAL", msg:`Compliance score critically low at ${complianceScore(co.answers)}%` });
  return flags;
};

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────

const C = {
  bg:"#060b14", surface:"#0c1424", surfaceHigh:"#111d30",
  border:"#1a2540", borderMid:"#243350",
  text:"#e2e8f0", muted:"#64748b", subtle:"#94a3b8",
  accent:"#3b82f6", accentDim:"rgba(59,130,246,0.15)", accentBorder:"rgba(59,130,246,0.3)",
  green:"#10b981", amber:"#f59e0b", red:"#ef4444", indigo:"#6366f1", violet:"#8b5cf6",
};

const S = {
  app:       { fontFamily:"'DM Sans','Segoe UI',sans-serif", background:C.bg, minHeight:"100vh", color:C.text },
  nav:       { background:"rgba(6,11,20,0.97)", borderBottom:`1px solid ${C.border}`, padding:"0 28px", display:"flex", alignItems:"center", justifyContent:"space-between", height:62, position:"sticky", top:0, zIndex:200, backdropFilter:"blur(16px)" },
  logo:      { fontSize:17, fontWeight:900, letterSpacing:-0.5, color:"#f8fafc", display:"flex", alignItems:"center", gap:8 },
  card:      { background:C.surface, border:`1px solid ${C.border}`, borderRadius:14, padding:22 },
  cardHigh:  { background:C.surfaceHigh, border:`1px solid ${C.borderMid}`, borderRadius:14, padding:22 },
  section:   { maxWidth:1100, margin:"0 auto", padding:"36px 24px" },
  input:     { background:"#0a1020", border:`1px solid ${C.border}`, color:C.text, padding:"11px 14px", borderRadius:9, fontSize:14, outline:"none", width:"100%", boxSizing:"border-box" },
  textarea:  { background:"#0a1020", border:`1px solid ${C.border}`, color:C.text, padding:"11px 14px", borderRadius:9, fontSize:14, outline:"none", width:"100%", boxSizing:"border-box", resize:"vertical", minHeight:90, lineHeight:1.7 },
  btnPrimary:{ background:"linear-gradient(135deg,#2563eb,#1d4ed8)", color:"#fff", border:"none", padding:"11px 24px", borderRadius:9, fontSize:14, fontWeight:700, cursor:"pointer" },
  btnGhost:  { background:"rgba(255,255,255,0.04)", color:"#cbd5e1", border:`1px solid ${C.border}`, padding:"11px 22px", borderRadius:9, fontSize:14, fontWeight:600, cursor:"pointer" },
  btnDanger: { background:"rgba(239,68,68,0.12)", color:"#f87171", border:"1px solid rgba(239,68,68,0.3)", padding:"10px 20px", borderRadius:9, fontSize:13, fontWeight:700, cursor:"pointer" },
  btnSuccess:{ background:"rgba(16,185,129,0.12)", color:"#34d399", border:"1px solid rgba(16,185,129,0.3)", padding:"10px 20px", borderRadius:9, fontSize:13, fontWeight:700, cursor:"pointer" },
  navBtn:    (a)=>({ background:a?C.accentDim:"transparent", color:a?"#60a5fa":C.muted, border:`1px solid ${a?C.accentBorder:"transparent"}`, padding:"6px 12px", borderRadius:8, fontSize:12, fontWeight:600, cursor:"pointer" }),
  tag:       (s)=>{ const m={Technology:["rgba(99,102,241,0.15)","#818cf8"],Healthcare:["rgba(16,185,129,0.15)","#34d399"],Construction:["rgba(245,158,11,0.15)","#fbbf24"]}; const [bg,col]=m[s]||["rgba(148,163,184,0.12)","#94a3b8"]; return{background:bg,color:col,fontSize:11,fontWeight:700,padding:"3px 10px",borderRadius:20}; },
  pill:      (col)=>({ background:`${col}18`, color:col, border:`1px solid ${col}35`, fontSize:11, fontWeight:800, padding:"3px 10px", borderRadius:20, whiteSpace:"nowrap" }),
  tab:       (a)=>({ padding:"9px 18px", borderRadius:8, fontSize:13, fontWeight:700, cursor:"pointer", border:"none", background:a?C.accentDim:"transparent", color:a?"#60a5fa":C.muted, borderBottom:a?`2px solid ${C.accent}`:"2px solid transparent" }),
};

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────

const YesNoBar = ({ yes, no, size="md" }) => {
  const total = yes+no; if (!total) return null;
  const yPct  = Math.round((yes/total)*100);
  const h     = size==="sm"?6:10;
  return (
    <div>
      <div style={{ height:h, borderRadius:h, overflow:"hidden", background:"#1e293b", display:"flex" }}>
        <div style={{ width:`${yPct}%`, background:"linear-gradient(90deg,#10b981,#059669)", transition:"width 0.6s ease" }}/>
        <div style={{ width:`${100-yPct}%`, background:"linear-gradient(90deg,#ef4444,#dc2626)" }}/>
      </div>
      {size!=="sm" && (
        <div style={{ display:"flex", justifyContent:"space-between", marginTop:4, fontSize:11, color:C.muted }}>
          <span style={{ color:C.green, fontWeight:700 }}>✓ {yPct}% Yes ({yes})</span>
          <span style={{ color:C.red,   fontWeight:700 }}>✗ {100-yPct}% No ({no})</span>
        </div>
      )}
    </div>
  );
};

const ComplianceBadge = ({ score }) => {
  const { label, color, bg, border } = complianceInfo(score);
  return <span style={{ background:bg, color, border:`1px solid ${border}`, fontSize:11, fontWeight:800, padding:"3px 10px", borderRadius:20, letterSpacing:0.5, whiteSpace:"nowrap" }}>{label} · {score}%</span>;
};

const ScorePill = ({ score }) => {
  const col = score>=70?C.green:score>=50?C.amber:C.red;
  return <span style={{ color:col, fontWeight:900, fontSize:15 }}>{score}%</span>;
};

const Divider = () => <div style={{ height:1, background:C.border, margin:"18px 0" }}/>;

// ─── APP ROOT ─────────────────────────────────────────────────────────────────

export default function App() {
  // Portal state
  const [portal,        setPortal]        = useState("public");
  const [view,          setView]          = useState("home");

  // Auth modals
  const [authModal,     setAuthModal]     = useState(null);
  const [empAuthStep,   setEmpAuthStep]   = useState(0); // 0=nationalId, 1=contractCode, 2=verified
  const [empIdInput,    setEmpIdInput]    = useState("");
  const [empCodeInput,  setEmpCodeInput]  = useState("");
  const [empAuthError,  setEmpAuthError]  = useState("");
  // Use a plain variable (ref pattern) to avoid stale state in tryEmpCode
  const empFoundRef = { current: null };
  const [empFoundDisplay, setEmpFoundDisplay] = useState(null); // for rendering only

  const [coAuthStep,    setCoAuthStep]    = useState(0);
  const [coAuthCrn,     setCoAuthCrn]     = useState("");
  const [coAuthEmail,   setCoAuthEmail]   = useState("");
  const [coAuthError,   setCoAuthError]   = useState("");
  const [regStep,       setRegStep]       = useState(0);

  // Logged-in data
  const [empData,       setEmpData]       = useState(null);
  const [empActiveJob,  setEmpActiveJob]  = useState(0);
  const [companyData,   setCompanyData]   = useState(null);

  // Company self-assessment editing
  const [envEditing,    setEnvEditing]    = useState(false);
  const [envDraft,      setEnvDraft]      = useState({});
  const [envSaved,      setEnvSaved]      = useState(false);

  // Contract upload flow
  const [uploadStep,    setUploadStep]    = useState(0); // 0=form, 1=review, 2=done
  const [uploadForm,    setUploadForm]    = useState({ nationalId:"", role:"", level:"", salary:"", contractType:"Full-time" });
  const [uploadFile,    setUploadFile]    = useState(null);
  const [generatedCode, setGeneratedCode] = useState(null); // { contractCode, authCode }
  const [uploadedContracts, setUploadedContracts] = useState([]);

  // Contract viewer + AI analysis
  const [contractViewIdx, setContractViewIdx] = useState(0);
  const [aiAnalysis,      setAiAnalysis]      = useState({}); // keyed by contractCode
  const [aiLoading,       setAiLoading]       = useState({});
  const [aiError,         setAiError]         = useState({});
  const [activeRightsTab, setActiveRightsTab] = useState("all"); // all | violations | good | questions

  // Review flow
  const [reviewStep,    setReviewStep]    = useState(0);
  const [reviewAnswers, setReviewAnswers] = useState({});
  const [reviewSalary,  setReviewSalary]  = useState("");
  const [reviewLevel,   setReviewLevel]   = useState("");
  const [reviewText,    setReviewText]    = useState("");
  const [reviewDone,    setReviewDone]    = useState(false);

  // Misc
  const [selectedCompany,setSelectedCompany]=useState(null);
  const [emailModal,    setEmailModal]    = useState(null);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const [fines,         setFines]         = useState(MOCK_FINES);
  const [showNotif,     setShowNotif]     = useState(false);
  const [newFineModal,  setNewFineModal]  = useState(false);
  const [issueFineData, setIssueFineData] = useState({ company:"", violation:"", amount:"", due:"" });
  const [search,        setSearch]        = useState("");
  const [vacSearch,     setVacSearch]     = useState("");
  const [rightsOpen,    setRightsOpen]    = useState(null);
  const [copiedCode,    setCopiedCode]    = useState("");

  const unread = notifications.filter(n=>!n.read).length;
  const loggedIn = { employee:!!empData, company:!!companyData, ministry: portal==="ministry" };

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text).catch(()=>{});
    setCopiedCode(key);
    setTimeout(()=>setCopiedCode(""), 2000);
  };

  const closeAuth = () => {
    setAuthModal(null); setEmpAuthStep(0); setEmpIdInput(""); setEmpCodeInput("");
    setEmpAuthError(""); setEmpFoundDisplay(null);
    setCoAuthStep(0); setCoAuthCrn(""); setCoAuthEmail(""); setCoAuthError(""); setRegStep(0);
  };
  const doLogout = (type) => {
    if(type==="employee"){ setEmpData(null); setEmpActiveJob(0); }
    if(type==="company"){ setCompanyData(null); }
    setPortal("public"); setView("home");
  };

  // ── AI CONTRACT ANALYSIS ────────────────────────────────────────────────────

  const analyzeContract = async (contract) => {
    const code = contract.contractCode;
    if (aiAnalysis[code] || aiLoading[code]) return;
    setAiLoading(l => ({ ...l, [code]: true }));
    setAiError(e => ({ ...e, [code]: null }));

    try {
      // Route through our Express proxy — keeps ANTHROPIC_API_KEY server-side only
      const res = await fetch('/api/analyze-contract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contractText: contract.contractText,
          contractCode: code,
        }),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Server error ${res.status}`);
      }
      const data = await res.json();
      setAiAnalysis(a => ({ ...a, [code]: data.analysis }));
    } catch (err) {
      setAiError(e => ({ ...e, [code]: "Could not analyze contract. Please try again." }));
    } finally {
      setAiLoading(l => ({ ...l, [code]: false }));
    }
  };

  // ── EMPLOYEE AUTH FLOW ──────────────────────────────────────────────────────
  // Key fix: store found employee in a module-level variable so tryEmpCode
  // always has the fresh reference regardless of React state batching.
  let _empFoundForAuth = null;

  const tryEmpNatId = () => {
    const emp = MOCK_EMPLOYEES[empIdInput.trim()];
    if (!emp) { setEmpAuthError("National ID not found. Check your ID or contact your employer."); return; }
    _empFoundForAuth = emp;
    setEmpFoundDisplay(emp);
    setEmpAuthError("");
    setEmpAuthStep(1);
  };

  const tryEmpCode = () => {
    // Look up directly from MOCK_EMPLOYEES using the ID we already know is valid
    const emp = MOCK_EMPLOYEES[empIdInput.trim()];
    if (!emp) { setEmpAuthError("Session expired. Please start again."); return; }
    const code = empCodeInput.trim();
    const match = emp.contracts.find(c => c.contractCode === code);
    if (!match) {
      setEmpAuthError(`Contract code "${code}" not found. Try: EMP-2024-0192, EMP-2023-0088, or EMP-2021-0031`);
      return;
    }
    setEmpAuthError(""); setEmpAuthStep(2);
    setTimeout(() => { setEmpData(emp); setPortal("employee"); setView("employee_dashboard"); closeAuth(); }, 1200);
  };

  // ── COMPANY AUTH FLOW ───────────────────────────────────────────────────────

  const tryCompanyLogin = () => {
    const co = MOCK_COMPANIES.find(c => c.crn===coAuthCrn.trim() && c.adminEmail===coAuthEmail.trim());
    if (!co) { setCoAuthError("Company Registration Number or email not found."); return; }
    setCoAuthError(""); setCoAuthStep(1);
  };

  const tryCompanyPassword = () => {
    // Demo: any non-empty password works
    const co = MOCK_COMPANIES.find(c => c.crn===coAuthCrn.trim());
    setCoAuthStep(2);
    setTimeout(() => { setCompanyData(co); setPortal("company"); setView("company_dashboard"); setEnvDraft({...co.workEnv}); closeAuth(); }, 1200);
  };

  // ─── NAVBARS ───────────────────────────────────────────────────────────────

  const LogoMark = ({ color="#3b82f6" }) => (
    <div style={S.logo}>
      <span style={{ background:`linear-gradient(135deg,${color},${color}99)`, borderRadius:8, width:28, height:28, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:900 }}>W</span>
      Work<span style={{ color }}>Auth</span>
    </div>
  );

  const PublicNav = () => (
    <nav style={S.nav}>
      <LogoMark/>
      <div style={{ display:"flex", gap:4 }}>
        {[["home","Home"],["companies","Companies"],["vacancies","Jobs"],["stats","Statistics"],["rights","Rights Guide"]].map(([v,l])=>(
          <button key={v} style={S.navBtn(view===v)} onClick={()=>setView(v)}>{l}</button>
        ))}
      </div>
      <div style={{ display:"flex", gap:8 }}>
        <button style={{ ...S.btnGhost, padding:"7px 14px", fontSize:13 }} onClick={()=>setAuthModal("employee")}>Employee Login</button>
        <button style={{ ...S.btnPrimary, padding:"7px 14px", fontSize:13 }} onClick={()=>setAuthModal("company")}>Company Login</button>
      </div>
    </nav>
  );

  const PortalNav = ({ type, items }) => {
    const cfg = { company:{label:"Company",icon:"🏢",color:C.indigo}, employee:{label:"Employee",icon:"👤",color:C.green}, ministry:{label:"Ministry",icon:"⚖️",color:C.amber} }[type];
    return (
      <nav style={{ ...S.nav, borderBottom:`1px solid ${cfg.color}28` }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <LogoMark color={cfg.color}/>
          <span style={{ fontSize:11, color:cfg.color, fontWeight:700, background:`${cfg.color}18`, padding:"2px 8px", borderRadius:6 }}>{cfg.label}</span>
          {type==="employee" && empData && <span style={{ fontSize:12, color:C.muted }}>· {empData.name}</span>}
          {type==="company" && companyData && <span style={{ fontSize:12, color:C.muted }}>· {companyData.name}</span>}
        </div>
        <div style={{ display:"flex", gap:4 }}>
          {items.map(([v,l])=><button key={v} style={S.navBtn(view===v)} onClick={()=>setView(v)}>{l}</button>)}
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          {type==="ministry" && (
            <button onClick={()=>setShowNotif(p=>!p)} style={{ position:"relative", background:unread>0?"rgba(245,158,11,0.1)":"rgba(255,255,255,0.04)", border:`1px solid ${unread>0?"rgba(245,158,11,0.3)":C.border}`, borderRadius:8, padding:"7px 12px", cursor:"pointer", color:unread>0?C.amber:C.muted, fontSize:13 }}>
              🔔 {unread>0&&<span style={{ background:C.red, color:"#fff", borderRadius:10, fontSize:10, fontWeight:900, padding:"1px 5px", marginLeft:4 }}>{unread}</span>}
            </button>
          )}
          <button style={{ ...S.btnGhost, padding:"7px 14px", fontSize:13 }} onClick={()=>doLogout(type)}>Sign Out</button>
        </div>
      </nav>
    );
  };

  // ─── AUTH MODALS ───────────────────────────────────────────────────────────

  const Overlay = ({ children }) => (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.8)", zIndex:500, display:"flex", alignItems:"center", justifyContent:"center", backdropFilter:"blur(8px)" }}>
      {children}
    </div>
  );

  const ModalCard = ({ children, width=440 }) => (
    <div style={{ ...S.card, width, maxWidth:"95vw", padding:36, position:"relative", maxHeight:"92vh", overflowY:"auto" }}>
      <button onClick={closeAuth} style={{ position:"absolute", top:14, right:16, background:"none", border:"none", color:C.muted, cursor:"pointer", fontSize:24, lineHeight:1 }}>×</button>
      {children}
    </div>
  );

  // Employee Auth Modal — National ID → Contract Code → Verified
  const EmployeeAuthModal = () => (
    <Overlay>
      <ModalCard>
        {/* Step indicator */}
        <div style={{ display:"flex", gap:6, marginBottom:28 }}>
          {["National ID","Contract Code","Verified"].map((s,i)=>(
            <div key={i} style={{ flex:1 }}>
              <div style={{ height:3, borderRadius:2, background:i<=empAuthStep?C.green:C.border, marginBottom:5, transition:"background 0.3s" }}/>
              <div style={{ fontSize:10, color:i===empAuthStep?"#34d399":C.muted, fontWeight:i===empAuthStep?700:400 }}>{s}</div>
            </div>
          ))}
        </div>

        {empAuthStep===0 && (
          <>
            <div style={{ fontSize:32, marginBottom:10 }}>👤</div>
            <h2 style={{ fontSize:18, fontWeight:900, marginBottom:4 }}>Employee Login</h2>
            <p style={{ fontSize:13, color:C.muted, marginBottom:22, lineHeight:1.6 }}>Enter your National ID. Your employer linked you when they uploaded your contract.</p>
            <div style={{ marginBottom:14 }}>
              <label style={{ fontSize:12, fontWeight:700, display:"block", marginBottom:6, color:C.subtle }}>National ID Number</label>
              <input style={S.input} placeholder="e.g. 9-123456789" value={empIdInput} onChange={e=>setEmpIdInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&tryEmpNatId()} />
            </div>
            {empAuthError && <div style={{ fontSize:12, color:C.red, background:"rgba(239,68,68,0.08)", borderRadius:8, padding:"8px 12px", marginBottom:12 }}>⚠ {empAuthError}</div>}
            <button style={{ ...S.btnPrimary, background:`linear-gradient(135deg,${C.green},#059669)`, width:"100%" }} onClick={tryEmpNatId}>Continue →</button>
            <div style={{ marginTop:16, padding:12, background:"rgba(59,130,246,0.05)", borderRadius:10, fontSize:12, color:C.muted, lineHeight:1.7 }}>
              🔒 <strong style={{ color:C.subtle }}>Demo:</strong> Use National ID <strong style={{ color:"#60a5fa" }}>9-123456789</strong>
            </div>
          </>
        )}

        {empAuthStep===1 && (
          <>
            <div style={{ fontSize:32, marginBottom:10 }}>🔑</div>
            <h2 style={{ fontSize:18, fontWeight:900, marginBottom:4 }}>Enter Contract Code</h2>
            <p style={{ fontSize:13, color:C.muted, marginBottom:8, lineHeight:1.6 }}>
              Welcome, <strong style={{ color:C.text }}>{empFoundDisplay?.name}</strong>. You have <strong>{empFoundDisplay?.contracts.length}</strong> contract(s) on file.
            </p>
            <p style={{ fontSize:13, color:C.muted, marginBottom:22, lineHeight:1.6 }}>Enter any contract code given to you by your employer to access all your jobs.</p>
            <div style={{ marginBottom:14 }}>
              <label style={{ fontSize:12, fontWeight:700, display:"block", marginBottom:6, color:C.subtle }}>Contract Code</label>
              <input style={S.input} placeholder="e.g. EMP-2024-0192" value={empCodeInput} onChange={e=>setEmpCodeInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&tryEmpCode()} />
            </div>
            {empAuthError && <div style={{ fontSize:12, color:C.red, background:"rgba(239,68,68,0.08)", borderRadius:8, padding:"8px 12px", marginBottom:12 }}>⚠ {empAuthError}</div>}
            <button style={{ ...S.btnPrimary, background:`linear-gradient(135deg,${C.green},#059669)`, width:"100%" }} onClick={tryEmpCode}>Verify →</button>
            <div style={{ marginTop:16, padding:12, background:"rgba(59,130,246,0.05)", borderRadius:10, fontSize:12, color:C.muted, lineHeight:1.7 }}>
              🔒 <strong style={{ color:C.subtle }}>Demo codes:</strong> <span style={{ color:"#60a5fa" }}>EMP-2024-0192</span> · <span style={{ color:"#60a5fa" }}>EMP-2023-0088</span> · <span style={{ color:"#60a5fa" }}>EMP-2021-0031</span>
            </div>
          </>
        )}

        {empAuthStep===2 && (
          <div style={{ textAlign:"center", padding:"20px 0" }}>
            <div style={{ fontSize:52, marginBottom:16 }}>✅</div>
            <h2 style={{ fontSize:18, fontWeight:900, marginBottom:8 }}>Identity Verified</h2>
            <p style={{ fontSize:13, color:C.muted }}>Signing you in securely…</p>
            <div style={{ marginTop:16, height:4, borderRadius:2, background:C.border, overflow:"hidden" }}>
              <div style={{ height:"100%", width:"80%", background:`linear-gradient(90deg,${C.green},#059669)`, borderRadius:2, animation:"none" }}/>
            </div>
          </div>
        )}
      </ModalCard>
    </Overlay>
  );

  // Company Auth Modal — CRN + Email → Password → Verified
  const CompanyAuthModal = () => (
    <Overlay>
      <ModalCard>
        <div style={{ display:"flex", gap:6, marginBottom:28 }}>
          {["CRN & Email","Password","Verified"].map((s,i)=>(
            <div key={i} style={{ flex:1 }}>
              <div style={{ height:3, borderRadius:2, background:i<=coAuthStep?C.indigo:C.border, marginBottom:5, transition:"background 0.3s" }}/>
              <div style={{ fontSize:10, color:i===coAuthStep?"#818cf8":C.muted, fontWeight:i===coAuthStep?700:400 }}>{s}</div>
            </div>
          ))}
        </div>

        {coAuthStep===0 && (
          <>
            <div style={{ fontSize:32, marginBottom:10 }}>🏢</div>
            <h2 style={{ fontSize:18, fontWeight:900, marginBottom:4 }}>Company Login</h2>
            <p style={{ fontSize:13, color:C.muted, marginBottom:22, lineHeight:1.6 }}>Enter your Commercial Registration Number and admin email to continue.</p>
            <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:14 }}>
              <div>
                <label style={{ fontSize:12, fontWeight:700, display:"block", marginBottom:6, color:C.subtle }}>Commercial Registration Number (CRN)</label>
                <input style={S.input} placeholder="e.g. CRN-10012" value={coAuthCrn} onChange={e=>setCoAuthCrn(e.target.value)}/>
              </div>
              <div>
                <label style={{ fontSize:12, fontWeight:700, display:"block", marginBottom:6, color:C.subtle }}>Admin Email</label>
                <input style={S.input} placeholder="admin@yourcompany.com" type="email" value={coAuthEmail} onChange={e=>setCoAuthEmail(e.target.value)}/>
              </div>
            </div>
            {coAuthError && <div style={{ fontSize:12, color:C.red, background:"rgba(239,68,68,0.08)", borderRadius:8, padding:"8px 12px", marginBottom:12 }}>⚠ {coAuthError}</div>}
            <button style={{ ...S.btnPrimary, background:`linear-gradient(135deg,${C.indigo},#4f46e5)`, width:"100%" }} onClick={tryCompanyLogin}>Continue →</button>
            <button style={{ ...S.btnGhost, width:"100%", marginTop:10, textAlign:"center" }} onClick={()=>setAuthModal("company_reg")}>New company? Register here →</button>
            <div style={{ marginTop:14, padding:12, background:"rgba(59,130,246,0.05)", borderRadius:10, fontSize:12, color:C.muted, lineHeight:1.7 }}>
              🔒 <strong style={{ color:C.subtle }}>Demo:</strong> CRN <strong style={{ color:"#818cf8" }}>CRN-10012</strong> · Email <strong style={{ color:"#818cf8" }}>admin@techcorp.jo</strong>
            </div>
          </>
        )}

        {coAuthStep===1 && (
          <>
            <div style={{ fontSize:32, marginBottom:10 }}>🔐</div>
            <h2 style={{ fontSize:18, fontWeight:900, marginBottom:4 }}>Enter Password</h2>
            <p style={{ fontSize:13, color:C.muted, marginBottom:22, lineHeight:1.6 }}>Account found. Enter your admin password to access the company portal.</p>
            <div style={{ marginBottom:14 }}>
              <label style={{ fontSize:12, fontWeight:700, display:"block", marginBottom:6, color:C.subtle }}>Password</label>
              <input style={S.input} type="password" placeholder="Your admin password" onKeyDown={e=>e.key==="Enter"&&tryCompanyPassword()}/>
            </div>
            <button style={{ ...S.btnPrimary, background:`linear-gradient(135deg,${C.indigo},#4f46e5)`, width:"100%" }} onClick={tryCompanyPassword}>Sign In →</button>
            <p style={{ fontSize:12, color:C.muted, marginTop:10, textAlign:"center", cursor:"pointer" }}>Forgot password? Contact the ministry →</p>
          </>
        )}

        {coAuthStep===2 && (
          <div style={{ textAlign:"center", padding:"20px 0" }}>
            <div style={{ fontSize:52, marginBottom:16 }}>✅</div>
            <h2 style={{ fontSize:18, fontWeight:900, marginBottom:8 }}>Company Verified</h2>
            <p style={{ fontSize:13, color:C.muted }}>Loading your dashboard…</p>
          </div>
        )}
      </ModalCard>
    </Overlay>
  );

  // Company Registration Modal — 4-step
  const CompanyRegModal = () => {
    const steps = [
      { label:"Company Info", fields:[
        { label:"Company Legal Name", ph:"Full registered name" },
        { label:"Commercial Registration No.", ph:"e.g. CRN-XXXXX" },
        { label:"Sector", type:"select", options:SECTORS },
        { label:"Company Size", type:"select", options:COMPANY_SIZES },
      ]},
      { label:"Contact Details", fields:[
        { label:"Official Email", ph:"info@company.com", type:"email" },
        { label:"Phone Number", ph:"+962 x xxxx xxxx" },
        { label:"Website (optional)", ph:"https://company.com" },
        { label:"Headquarters Address", ph:"City, Country" },
      ]},
      { label:"Admin Account", fields:[
        { label:"Admin Full Name", ph:"HR Manager name" },
        { label:"Admin Email", ph:"admin@company.com", type:"email" },
        { label:"Password", ph:"Min 8 characters", type:"password" },
        { label:"Confirm Password", ph:"Repeat password", type:"password" },
      ]},
    ];
    return (
      <Overlay>
        <ModalCard width={500}>
          <div style={{ display:"flex", gap:5, marginBottom:28 }}>
            {[...steps.map(s=>s.label),"Pending Approval"].map((s,i)=>(
              <div key={i} style={{ flex:1 }}>
                <div style={{ height:3, borderRadius:2, background:i<=regStep?C.indigo:C.border, marginBottom:5 }}/>
                <div style={{ fontSize:9, color:i===regStep?"#818cf8":C.muted, fontWeight:i===regStep?700:400 }}>{s}</div>
              </div>
            ))}
          </div>

          {regStep<3 && (
            <>
              <h2 style={{ fontSize:18, fontWeight:900, marginBottom:18 }}>{steps[regStep].label}</h2>
              <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:20 }}>
                {steps[regStep].fields.map(f=>(
                  <div key={f.label}>
                    <label style={{ fontSize:12, fontWeight:700, display:"block", marginBottom:5, color:C.subtle }}>{f.label}</label>
                    {f.type==="select"
                      ? <select style={S.input}><option value="">— Select —</option>{f.options.map(o=><option key={o}>{o}</option>)}</select>
                      : <input style={S.input} placeholder={f.ph} type={f.type||"text"}/>
                    }
                  </div>
                ))}
              </div>
            </>
          )}

          {regStep===3 && (
            <div style={{ textAlign:"center", padding:"10px 0 20px" }}>
              <div style={{ fontSize:48, marginBottom:14 }}>📋</div>
              <h2 style={{ fontSize:18, fontWeight:900, marginBottom:8 }}>Application Submitted</h2>
              <p style={{ fontSize:13, color:C.muted, lineHeight:1.7, marginBottom:20 }}>
                Your registration has been sent to the Labor Ministry for verification. You'll receive an email within 2–3 business days with your approval and company access code.
              </p>
              <div style={{ background:"rgba(99,102,241,0.07)", border:"1px solid rgba(99,102,241,0.2)", borderRadius:10, padding:14, fontSize:12, color:"#a5b4fc", textAlign:"left", lineHeight:1.9 }}>
                ✓ Commercial registration will be verified by the ministry<br/>
                ✓ You'll receive a unique CRN and admin credentials<br/>
                ✓ Contract upload access granted after approval
              </div>
            </div>
          )}

          <div style={{ display:"flex", justifyContent:"space-between", gap:10 }}>
            {regStep>0
              ? <button style={S.btnGhost} onClick={()=>setRegStep(s=>s-1)}>← Back</button>
              : <button style={S.btnGhost} onClick={()=>setAuthModal("company")}>← Login</button>
            }
            {regStep<3
              ? <button style={{ ...S.btnPrimary, background:`linear-gradient(135deg,${C.indigo},#4f46e5)` }} onClick={()=>setRegStep(s=>s+1)}>Continue →</button>
              : <button style={{ ...S.btnPrimary, background:`linear-gradient(135deg,${C.indigo},#4f46e5)` }} onClick={closeAuth}>Done</button>
            }
          </div>
        </ModalCard>
      </Overlay>
    );
  };

  const MinistryAuthModal = () => (
    <Overlay>
      <ModalCard>
        <div style={{ fontSize:32, marginBottom:10 }}>⚖️</div>
        <h2 style={{ fontSize:18, fontWeight:900, marginBottom:4 }}>Ministry Portal</h2>
        <p style={{ fontSize:13, color:C.muted, marginBottom:22, lineHeight:1.6 }}>Restricted access. Official ministry badge credentials required.</p>
        <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:14 }}>
          <input style={S.input} placeholder="Ministry Email" type="email"/>
          <input style={S.input} placeholder="Password" type="password"/>
          <input style={S.input} placeholder="Badge ID"/>
        </div>
        <button style={{ ...S.btnPrimary, background:`linear-gradient(135deg,${C.amber},#d97706)`, width:"100%" }} onClick={()=>{ setPortal("ministry"); setView("ministry_dashboard"); closeAuth(); }}>Sign In to Ministry →</button>
      </ModalCard>
    </Overlay>
  );

  const EmailModal = () => {
    const v = emailModal;
    const subj = encodeURIComponent(`Application for ${v.title} – ${v.company}`);
    const body = encodeURIComponent(`Dear Hiring Team at ${v.company},\n\nI am writing to apply for the ${v.title} position.\n\nPlease find my CV attached.\n\nBest regards,`);
    return (
      <Overlay>
        <ModalCard>
          <div style={{ fontSize:32, marginBottom:10 }}>📧</div>
          <h2 style={{ fontSize:18, fontWeight:900, marginBottom:4 }}>Apply via Email</h2>
          <p style={{ fontSize:13, color:C.muted, marginBottom:20 }}>Your email app will open pre-filled. Attach your CV before sending.</p>
          <div style={{ background:"#0a1020", borderRadius:10, padding:16, marginBottom:20, fontSize:13, lineHeight:2, border:`1px solid ${C.border}` }}>
            <div><span style={{ color:C.muted }}>To:</span> <span style={{ color:"#60a5fa" }}>{v.contact}</span></div>
            <div><span style={{ color:C.muted }}>Role:</span> {v.title} @ {v.company}</div>
            <div><span style={{ color:C.muted }}>Level:</span> {v.level} · {v.salary}</div>
          </div>
          <div style={{ display:"flex", gap:10 }}>
            <a href={`mailto:${v.contact}?subject=${subj}&body=${body}`} style={{ ...S.btnPrimary, textDecoration:"none", flex:1, textAlign:"center" }} onClick={()=>setEmailModal(null)}>Open Email App →</a>
            <button style={S.btnGhost} onClick={()=>setEmailModal(null)}>Cancel</button>
          </div>
          <p style={{ fontSize:11, color:C.muted, marginTop:12, textAlign:"center" }}>⚠ Your CV is never stored on WorkAuth.</p>
        </ModalCard>
      </Overlay>
    );
  };

  const IssueFineModal = () => (
    <Overlay>
      <ModalCard>
        <div style={{ fontSize:32, marginBottom:10 }}>⚖️</div>
        <h2 style={{ fontSize:18, fontWeight:900, marginBottom:4 }}>Issue New Fine</h2>
        <p style={{ fontSize:13, color:C.muted, marginBottom:20 }}>This will be officially recorded and sent to the company.</p>
        <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:16 }}>
          <div>
            <label style={{ fontSize:12, fontWeight:700, display:"block", marginBottom:5, color:C.subtle }}>Company</label>
            <select style={S.input} value={issueFineData.company} onChange={e=>setIssueFineData(d=>({...d,company:e.target.value}))}>
              <option value="">— Select —</option>
              {MOCK_COMPANIES.map(c=><option key={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label style={{ fontSize:12, fontWeight:700, display:"block", marginBottom:5, color:C.subtle }}>Violation</label>
            <select style={S.input} value={issueFineData.violation} onChange={e=>setIssueFineData(d=>({...d,violation:e.target.value}))}>
              <option value="">— Select —</option>
              {REVIEW_CATEGORIES.map(c=><option key={c.id}>{c.label}</option>)}
            </select>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <div>
              <label style={{ fontSize:12, fontWeight:700, display:"block", marginBottom:5, color:C.subtle }}>Amount (JD)</label>
              <input style={S.input} type="number" placeholder="5000" value={issueFineData.amount} onChange={e=>setIssueFineData(d=>({...d,amount:e.target.value}))}/>
            </div>
            <div>
              <label style={{ fontSize:12, fontWeight:700, display:"block", marginBottom:5, color:C.subtle }}>Due Date</label>
              <input style={S.input} type="date" value={issueFineData.due} onChange={e=>setIssueFineData(d=>({...d,due:e.target.value}))}/>
            </div>
          </div>
        </div>
        <div style={{ display:"flex", gap:10 }}>
          <button style={{ ...S.btnDanger, flex:1 }} onClick={()=>{
            if(issueFineData.company&&issueFineData.violation&&issueFineData.amount){
              setFines(f=>[...f,{id:Date.now(),company:issueFineData.company,violation:issueFineData.violation,amount:parseInt(issueFineData.amount),currency:"JD",status:"Unpaid",issued:new Date().toISOString().slice(0,10),due:issueFineData.due,caseRef:`LM-2025-${String(Math.floor(Math.random()*900)+100)}`}]);
              setNewFineModal(false); setIssueFineData({company:"",violation:"",amount:"",due:""});
            }
          }}>Issue Fine</button>
          <button style={S.btnGhost} onClick={()=>setNewFineModal(false)}>Cancel</button>
        </div>
      </ModalCard>
    </Overlay>
  );

  // ─── PUBLIC VIEWS ──────────────────────────────────────────────────────────

  const HomeView = () => (
    <div>
      <div style={{ textAlign:"center", padding:"88px 24px 60px", maxWidth:820, margin:"0 auto" }}>
        <div style={{ display:"inline-flex", gap:8, background:C.accentDim, border:`1px solid ${C.accentBorder}`, borderRadius:30, padding:"5px 14px", fontSize:11, fontWeight:800, color:"#60a5fa", letterSpacing:1.2, marginBottom:26, textTransform:"uppercase" }}>
          🔒 Anonymous · Verified Contracts · Labor Protected
        </div>
        <h1 style={{ fontSize:"clamp(2.2rem,6vw,4rem)", fontWeight:900, lineHeight:1.08, letterSpacing:-1.5, marginBottom:20 }}>
          Workers' rights,<br/><span style={{ color:C.accent }}>verified & protected.</span>
        </h1>
        <p style={{ fontSize:17, color:C.muted, maxWidth:500, margin:"0 auto 40px", lineHeight:1.75 }}>
          Review your employer anonymously. Your company is set from your contract — not by you. The labor ministry sees everything companies hide.
        </p>
        <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
          <button style={S.btnPrimary} onClick={()=>setAuthModal("employee")}>Employee Login</button>
          <button style={S.btnGhost} onClick={()=>setView("companies")}>Browse Companies</button>
          <button style={S.btnGhost} onClick={()=>setView("stats")}>View Statistics</button>
          <button style={S.btnGhost} onClick={()=>setView("rights")}>Know Your Rights</button>
        </div>
      </div>
      <div style={{ maxWidth:960, margin:"0 auto 52px", padding:"0 24px", display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(175px,1fr))", gap:14 }}>
        {[["1,240+","Reviews Submitted"],["320","Companies Monitored"],["47","Investigations Opened"],["100%","Identity Protection"]].map(([v,l])=>(
          <div key={l} style={{ ...S.card, textAlign:"center" }}>
            <div style={{ fontSize:26, fontWeight:900, color:C.accent, marginBottom:4 }}>{v}</div>
            <div style={{ fontSize:12, color:C.muted }}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{ maxWidth:960, margin:"0 auto 80px", padding:"0 24px" }}>
        <h2 style={{ fontSize:17, fontWeight:800, marginBottom:18, textAlign:"center" }}>Three Portals. One System.</h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))", gap:14 }}>
          {[
            ["🏢","Company Portal",C.indigo,"Upload contracts, respond to violations, improve your environment.",()=>setAuthModal("company")],
            ["👤","Employee Portal",C.green,"National ID + contract code. All your jobs in one dashboard.",()=>setAuthModal("employee")],
            ["⚖️","Ministry Portal",C.amber,"Monitor companies, view all contracts, issue fines.",()=>setAuthModal("ministry")],
          ].map(([icon,title,color,desc,action])=>(
            <div key={title} style={{ ...S.card, borderColor:`${color}22`, cursor:"pointer" }} onClick={action}>
              <div style={{ fontSize:28, marginBottom:10 }}>{icon}</div>
              <div style={{ fontWeight:800, fontSize:15, marginBottom:6, color }}>{title}</div>
              <div style={{ fontSize:13, color:C.muted, lineHeight:1.6, marginBottom:14 }}>{desc}</div>
              <span style={{ fontSize:12, color, fontWeight:700 }}>Sign In →</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const CompaniesView = () => {
    const filtered = MOCK_COMPANIES.filter(c=>c.name.toLowerCase().includes(search.toLowerCase())||c.sector.toLowerCase().includes(search.toLowerCase()));
    return (
      <div style={S.section}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:22, flexWrap:"wrap", gap:12 }}>
          <div><h2 style={{ fontSize:22, fontWeight:900, marginBottom:2 }}>Company Directory</h2><p style={{ fontSize:13, color:C.muted }}>Public compliance scores from anonymous employee reviews</p></div>
          <input style={{ ...S.input, maxWidth:260 }} placeholder="Search…" value={search} onChange={e=>setSearch(e.target.value)}/>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(330px,1fr))", gap:16 }}>
          {filtered.map(co=>{
            const score = complianceScore(co.answers);
            const { color } = complianceInfo(score);
            const cs = contractStatus(co);
            const flags = autoRedFlags(co);
            const isCritical = flags.some(f=>f.severity==="CRITICAL");
            return (
              <div key={co.id} style={{ ...S.card, cursor:"pointer", borderColor: isCritical ? "rgba(239,68,68,0.4)" : score<50?"rgba(239,68,68,0.22)":C.border }} onClick={()=>{ setSelectedCompany(co); setView("company_detail"); }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
                  <div>
                    <div style={{ fontWeight:800, fontSize:15, marginBottom:6 }}>{co.name}</div>
                    <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                      <span style={S.tag(co.sector)}>{co.sector}</span>
                      <span style={{ fontSize:11, color:co.verified?C.green:C.amber, fontWeight:700 }}>{co.verified?"✓ Verified":"⚡ Unverified"}</span>
                    </div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div style={{ fontSize:30, fontWeight:900, color, lineHeight:1 }}>{score}%</div>
                    <div style={{ fontSize:11, color:C.muted }}>compliance</div>
                  </div>
                </div>
                <YesNoBar yes={Object.values(co.answers).reduce((s,[y])=>s+y,0)} no={Object.values(co.answers).reduce((s,[,n])=>s+n,0)} size="sm"/>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:10 }}>
                  <ComplianceBadge score={score}/>
                  <span style={{ fontSize:11, color:C.muted }}>💬 {co.reviews} reviews</span>
                </div>
                {/* Contract upload status badge */}
                <div style={{ marginTop:10, display:"flex", justifyContent:"space-between", alignItems:"center", background:cs.bg, border:`1px solid ${cs.border}`, borderRadius:8, padding:"6px 10px" }}>
                  <span style={{ fontSize:12, color:cs.color, fontWeight:700 }}>{cs.icon} Contracts: {cs.label}</span>
                  <span style={{ fontSize:11, color:cs.color, fontWeight:700 }}>{co.contractUploadRate}%</span>
                </div>
                {co.flag && <div style={{ marginTop:8, fontSize:12, color:score<50?"#f87171":C.amber, background:score<50?"rgba(239,68,68,0.07)":"rgba(245,158,11,0.07)", borderRadius:8, padding:"6px 10px" }}>{co.flag}</div>}
                {isCritical && <div style={{ marginTop:6, fontSize:11, color:"#f87171", fontWeight:700 }}>🚨 Ministry auto-notified of contract violations</div>}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const CompanyDetailView = () => {
    const co = selectedCompany; if (!co) return null;
    const score = complianceScore(co.answers);
    const { color } = complianceInfo(score);
    return (
      <div style={S.section}>
        <button style={{ ...S.btnGhost, padding:"7px 14px", fontSize:13, marginBottom:20 }} onClick={()=>setView("companies")}>← Back</button>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18, marginBottom:18 }}>
          <div style={S.card}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:14 }}>
              <div>
                <h2 style={{ fontSize:20, fontWeight:900, marginBottom:8 }}>{co.name}</h2>
                <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                  <span style={S.tag(co.sector)}>{co.sector}</span>
                  <span style={{ fontSize:11, color:co.verified?C.green:C.amber, fontWeight:700 }}>{co.verified?"✓ Verified":"⚡ Unverified"}</span>
                </div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontSize:40, fontWeight:900, color, lineHeight:1 }}>{score}%</div>
                <ComplianceBadge score={score}/>
              </div>
            </div>
            <div style={{ fontSize:13, color:C.muted, marginBottom:12 }}>👥 {co.size} · 💬 {co.reviews} reviews</div>
            {co.flag && <div style={{ fontSize:12, color:score<50?"#f87171":C.amber, background:score<50?"rgba(239,68,68,0.07)":"rgba(245,158,11,0.07)", borderRadius:8, padding:"9px 12px", marginBottom:12 }}>{co.flag}</div>}
            {/* Work environment public view */}
            <Divider/>
            <div style={{ fontSize:11, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:10 }}>Work Environment</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
              {Object.entries(co.workEnv).slice(0,6).map(([k,v])=>(
                <div key={k} style={{ background:"#0a1020", borderRadius:8, padding:"8px 10px" }}>
                  <div style={{ fontSize:10, color:C.muted, fontWeight:700, marginBottom:2 }}>{k}</div>
                  <div style={{ fontSize:12, color:C.text, fontWeight:600 }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={S.card}>
            <div style={{ fontSize:11, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:14 }}>Category Breakdown</div>
            <div style={{ display:"flex", flexDirection:"column", gap:11 }}>
              {REVIEW_CATEGORIES.map(cat=>{
                const [yes,no] = co.answers[cat.id];
                const pct = Math.round((yes/(yes+no))*100);
                return (
                  <div key={cat.id}>
                    <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:3 }}>
                      <span>{cat.icon} {cat.label}</span>
                      <span style={{ color:pct>=70?C.green:pct>=50?C.amber:C.red, fontWeight:700 }}>{pct}%</span>
                    </div>
                    <YesNoBar yes={yes} no={no} size="sm"/>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        {co.vacancies.length>0 && (
          <div style={S.card}>
            <div style={{ fontSize:11, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:14 }}>Open Positions</div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:12 }}>
              {co.vacancies.map(v=>(
                <div key={v.id} style={{ background:"#0a1020", border:`1px solid ${C.border}`, borderRadius:10, padding:14 }}>
                  <div style={{ fontWeight:700, marginBottom:6 }}>{v.title}</div>
                  <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:10 }}>
                    <span style={{ fontSize:11, color:"#818cf8", background:"rgba(99,102,241,0.1)", padding:"2px 8px", borderRadius:12, fontWeight:700 }}>{v.level}</span>
                    <span style={{ fontSize:11, color:C.green, fontWeight:700 }}>{v.salary}</span>
                  </div>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <span style={{ fontSize:11, color:C.muted }}>{v.posted}</span>
                    <button style={{ ...S.btnPrimary, padding:"6px 12px", fontSize:12 }} onClick={()=>setEmailModal(v)}>Apply →</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const VacanciesView = () => {
    const all = MOCK_COMPANIES.flatMap(c=>c.vacancies.map(v=>({...v,company:c.name,companyId:c.id,verified:c.verified})));
    const filtered = all.filter(v=>v.title.toLowerCase().includes(vacSearch.toLowerCase())||v.company.toLowerCase().includes(vacSearch.toLowerCase()));
    return (
      <div style={S.section}>
        <div style={{ marginBottom:22 }}>
          <h2 style={{ fontSize:22, fontWeight:900, marginBottom:4 }}>Job Board</h2>
          <p style={{ fontSize:13, color:C.muted, marginBottom:14 }}>Verified company vacancies only. You apply directly by email — no data stored on WorkAuth.</p>
          <input style={{ ...S.input, maxWidth:320 }} placeholder="Search title or company…" value={vacSearch} onChange={e=>setVacSearch(e.target.value)}/>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(320px,1fr))", gap:16 }}>
          {filtered.map(v=>{
            const co = MOCK_COMPANIES.find(c=>c.id===v.companyId);
            const score = co?complianceScore(co.answers):0;
            const { color } = complianceInfo(score);
            return (
              <div key={v.id} style={S.card}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
                  <div>
                    <div style={{ fontWeight:800, fontSize:15, marginBottom:3 }}>{v.title}</div>
                    <div style={{ fontSize:13, color:"#60a5fa", fontWeight:600 }}>{v.company}</div>
                  </div>
                  {v.verified&&<span style={{ fontSize:11, color:C.green, fontWeight:700, background:"rgba(16,185,129,0.1)", padding:"3px 8px", borderRadius:12 }}>✓ Verified</span>}
                </div>
                <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:12 }}>
                  <span style={{ fontSize:11, color:"#818cf8", background:"rgba(99,102,241,0.1)", padding:"3px 10px", borderRadius:12, fontWeight:700 }}>{v.level}</span>
                  <span style={{ fontSize:11, color:C.green, fontWeight:700 }}>{v.salary}</span>
                  <span style={{ fontSize:11, color:C.muted }}>{v.type} · {v.posted}</span>
                </div>
                <div style={{ background:"#0a1020", borderRadius:8, padding:"7px 12px", marginBottom:12, display:"flex", justifyContent:"space-between", fontSize:12 }}>
                  <span style={{ color:C.muted }}>Employer compliance</span>
                  <span style={{ fontWeight:800, color }}>{score}%</span>
                </div>
                <button style={{ ...S.btnPrimary, width:"100%", fontSize:13 }} onClick={()=>setEmailModal(v)}>Apply via Email →</button>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const StatsView = () => {
    const totalReviews = MOCK_COMPANIES.reduce((s,c)=>s+c.reviews,0);
    const avgCompliance = Math.round(MOCK_COMPANIES.reduce((s,c)=>s+complianceScore(c.answers),0)/MOCK_COMPANIES.length);
    const catTotals = REVIEW_CATEGORIES.map(cat=>{
      const yes=MOCK_COMPANIES.reduce((s,c)=>s+c.answers[cat.id][0],0);
      const no=MOCK_COMPANIES.reduce((s,c)=>s+c.answers[cat.id][1],0);
      return{...cat,yes,no,pct:Math.round((yes/(yes+no))*100)};
    }).sort((a,b)=>a.pct-b.pct);
    const sectorScores=[...new Set(MOCK_COMPANIES.map(c=>c.sector))].map(sector=>{
      const cos=MOCK_COMPANIES.filter(c=>c.sector===sector);
      return{sector,score:Math.round(cos.reduce((s,c)=>s+complianceScore(c.answers),0)/cos.length)};
    });
    return (
      <div style={S.section}>
        <h2 style={{ fontSize:22, fontWeight:900, marginBottom:4 }}>National Labor Statistics</h2>
        <p style={{ fontSize:13, color:C.muted, marginBottom:24 }}>Aggregated, anonymized data from all employee reviews.</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))", gap:14, marginBottom:24 }}>
          {[[totalReviews,"Total Reviews","📊",C.accent],[MOCK_COMPANIES.length,"Companies Tracked","🏢",C.indigo],[`${avgCompliance}%`,"Avg. Compliance","📈",C.green],[MOCK_COMPANIES.filter(c=>complianceScore(c.answers)<50).length,"Non-Compliant","🔴",C.red]].map(([v,l,icon,color])=>(
            <div key={l} style={{ ...S.card, textAlign:"center" }}>
              <div style={{ fontSize:20, marginBottom:4 }}>{icon}</div>
              <div style={{ fontSize:24, fontWeight:900, color, marginBottom:2 }}>{v}</div>
              <div style={{ fontSize:11, color:C.muted }}>{l}</div>
            </div>
          ))}
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
          <div style={S.card}>
            <div style={{ fontWeight:800, marginBottom:16 }}>Compliance by Category</div>
            <div style={{ display:"flex", flexDirection:"column", gap:11 }}>
              {catTotals.map(cat=>(
                <div key={cat.id}>
                  <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:3 }}>
                    <span>{cat.icon} {cat.label}</span>
                    <span style={{ color:cat.pct>=70?C.green:cat.pct>=50?C.amber:C.red, fontWeight:700 }}>{cat.pct}%</span>
                  </div>
                  <YesNoBar yes={cat.yes} no={cat.no} size="sm"/>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
            <div style={S.card}>
              <div style={{ fontWeight:800, marginBottom:14 }}>Compliance by Sector</div>
              {sectorScores.map(({sector,score})=>{
                const col=score>=75?C.green:score>=50?C.amber:C.red;
                return(
                  <div key={sector} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 0", borderBottom:`1px solid ${C.border}`, fontSize:13 }}>
                    <span style={S.tag(sector)}>{sector}</span>
                    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                      <div style={{ width:80, height:6, borderRadius:3, background:C.border, overflow:"hidden" }}>
                        <div style={{ width:`${score}%`, height:"100%", background:col }}/>
                      </div>
                      <span style={{ color:col, fontWeight:800, minWidth:36 }}>{score}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={S.card}>
              <div style={{ fontWeight:800, marginBottom:14 }}>Salary Distribution</div>
              {SALARY_RANGES.map(range=>{
                const total=MOCK_COMPANIES.reduce((s,c)=>s+(c.salaryData[range]||0),0);
                const max=Math.max(...SALARY_RANGES.map(r=>MOCK_COMPANIES.reduce((s,c)=>s+(c.salaryData[r]||0),0)));
                return(
                  <div key={range} style={{ marginBottom:8 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:3 }}><span>{range}</span><span style={{ color:C.muted }}>{total}</span></div>
                    <div style={{ height:6, background:C.border, borderRadius:3, overflow:"hidden" }}>
                      <div style={{ width:`${max?Math.round((total/max)*100):0}%`, height:"100%", background:"linear-gradient(90deg,#3b82f6,#6366f1)" }}/>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const RightsView = () => (
    <div style={S.section}>
      <h2 style={{ fontSize:22, fontWeight:900, marginBottom:4 }}>Employee Rights Guide</h2>
      <p style={{ fontSize:13, color:C.muted, marginBottom:24 }}>Based on Jordanian Labour Law No. 8 of 1996 and Social Security Law No. 1 of 2014.</p>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(320px,1fr))", gap:16 }}>
        {RIGHTS_GUIDE.map(cat=>(
          <div key={cat.category} style={{ ...S.card, borderColor:`${cat.color}22`, cursor:"pointer" }} onClick={()=>setRightsOpen(rightsOpen===cat.category?null:cat.category)}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:rightsOpen===cat.category?18:0 }}>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <span style={{ fontSize:24 }}>{cat.icon}</span>
                <div>
                  <div style={{ fontWeight:800, fontSize:15, color:cat.color }}>{cat.category}</div>
                  <div style={{ fontSize:12, color:C.muted }}>{cat.rights.length} rights covered</div>
                </div>
              </div>
              <span style={{ color:C.muted, fontSize:18 }}>{rightsOpen===cat.category?"−":"+"}</span>
            </div>
            {rightsOpen===cat.category && (
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {cat.rights.map(r=>(
                  <div key={r.title} style={{ background:"#0a1020", borderRadius:10, padding:14, border:`1px solid ${C.border}` }}>
                    <div style={{ fontWeight:700, fontSize:14, marginBottom:5, color:cat.color }}>{r.title}</div>
                    <div style={{ fontSize:13, color:C.text, lineHeight:1.65, marginBottom:8 }}>{r.detail}</div>
                    <div style={{ fontSize:11, color:C.muted, background:C.border, borderRadius:6, padding:"3px 8px", display:"inline-block" }}>📖 {r.law}</div>
                  </div>
                ))}
                <div style={{ background:`${cat.color}10`, border:`1px solid ${cat.color}22`, borderRadius:10, padding:10, fontSize:12, color:cat.color }}>
                  💡 If these rights are being violated, submit an anonymous review — the ministry is notified automatically.
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  // ─── EMPLOYEE PORTAL ───────────────────────────────────────────────────────

  const EmployeeDashboard = () => {
    if (!empData) return null;
    const contract = empData.contracts[empActiveJob];
    const co = MOCK_COMPANIES.find(c=>c.id===contract.companyId);
    const score = co ? complianceScore(co.answers) : 0;
    const { color } = complianceInfo(score);

    return (
      <div style={S.section}>
        <div style={{ marginBottom:24 }}>
          <h2 style={{ fontSize:22, fontWeight:900, marginBottom:4 }}>Welcome, {empData.name}</h2>
          <p style={{ fontSize:13, color:C.muted }}>National ID verified · {empData.contracts.length} job(s) on file · Identity always protected</p>
        </div>

        {/* Job tabs */}
        <div style={{ display:"flex", gap:4, marginBottom:24, borderBottom:`1px solid ${C.border}`, paddingBottom:0 }}>
          {empData.contracts.map((c,i)=>(
            <button key={c.contractCode} onClick={()=>setEmpActiveJob(i)} style={{ ...S.tab(empActiveJob===i), position:"relative" }}>
              {c.company}
              <span style={{ marginLeft:6, fontSize:10, color:c.status==="Active"?C.green:C.muted, fontWeight:800 }}>● {c.status}</span>
            </button>
          ))}
        </div>

        {/* Active contract detail */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 2fr", gap:18, marginBottom:18 }}>
          <div style={S.card}>
            <div style={{ fontSize:11, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:14 }}>Your Contract</div>
            <div style={{ background:"rgba(16,185,129,0.07)", border:"1px solid rgba(16,185,129,0.22)", borderRadius:10, padding:14, marginBottom:14 }}>
              <div style={{ fontWeight:900, fontSize:16, marginBottom:4 }}>{contract.company}</div>
              <div style={{ fontSize:12, color:C.muted }}>{contract.contractCode}</div>
              <div style={{ fontSize:12, color:C.green, marginTop:4, fontWeight:700 }}>✓ {contract.status}</div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:8, fontSize:13 }}>
              {[["Role",contract.role],["Level",contract.level],["Type",contract.type],["Salary",contract.salary],["Since",contract.startDate]].map(([k,v])=>(
                <div key={k} style={{ display:"flex", justifyContent:"space-between" }}>
                  <span style={{ color:C.muted }}>{k}</span>
                  <span style={{ fontWeight:700 }}>{v}</span>
                </div>
              ))}
            </div>
            <Divider/>
            <div style={{ fontSize:12, color:C.muted, lineHeight:1.7 }}>🔒 Your employer was set from the contract they uploaded. You cannot change it — this protects review integrity.</div>
          </div>

          <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
            {/* Company compliance */}
            <div style={S.card}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
                <div style={{ fontWeight:800 }}>Employer Compliance</div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:32, fontWeight:900, color, lineHeight:1 }}>{score}%</div>
                  <ComplianceBadge score={score}/>
                </div>
              </div>
              {co && (
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                  {REVIEW_CATEGORIES.slice(0,6).map(cat=>{
                    const pct = catScore(co,cat.id);
                    const col = pct>=70?C.green:pct>=50?C.amber:C.red;
                    return (
                      <div key={cat.id} style={{ background:"#0a1020", borderRadius:8, padding:"8px 10px" }}>
                        <div style={{ fontSize:11, color:C.muted, marginBottom:3 }}>{cat.icon} {cat.label.split(" ").slice(0,2).join(" ")}</div>
                        <span style={{ fontWeight:900, color:col, fontSize:15 }}>{pct}%</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Review status */}
            <div style={S.card}>
              <div style={{ fontWeight:800, marginBottom:14 }}>Review Status for This Job</div>
              {contract.reviewed ? (
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div>
                    <div style={S.pill(C.green)}>✓ Review submitted</div>
                    <div style={{ fontSize:12, color:C.muted, marginTop:6 }}>Submitted on {contract.reviewDate}</div>
                  </div>
                  <button style={{ ...S.btnGhost, fontSize:12, padding:"7px 14px" }} onClick={()=>setView("review")}>Update Review</button>
                </div>
              ) : (
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div>
                    <div style={S.pill(C.amber)}>⚡ No review yet</div>
                    <div style={{ fontSize:12, color:C.muted, marginTop:6 }}>Your voice matters — reviews are anonymous</div>
                  </div>
                  <button style={{ ...S.btnPrimary, fontSize:13 }} onClick={()=>setView("review")}>Submit Review</button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* All jobs summary */}
        <div style={S.card}>
          <div style={{ fontWeight:800, marginBottom:14 }}>All Your Jobs</div>
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {empData.contracts.map((c,i)=>{
              const co2 = MOCK_COMPANIES.find(x=>x.id===c.companyId);
              const sc2 = co2?complianceScore(co2.answers):0;
              const {color:col2}=complianceInfo(sc2);
              return (
                <div key={c.contractCode} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 14px", background:"#0a1020", borderRadius:10, border:`1px solid ${C.border}`, cursor:"pointer" }} onClick={()=>setEmpActiveJob(i)}>
                  <div style={{ display:"flex", alignItems:"center", gap:14 }}>
                    <div style={{ width:8, height:8, borderRadius:"50%", background:c.status==="Active"?C.green:C.muted }}/>
                    <div>
                      <div style={{ fontWeight:700, fontSize:14 }}>{c.company}</div>
                      <div style={{ fontSize:12, color:C.muted }}>{c.role} · {c.level} · {c.type}</div>
                    </div>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <div style={{ textAlign:"right" }}>
                      <div style={{ fontSize:11, color:C.muted }}>Employer</div>
                      <div style={{ fontWeight:800, color:col2 }}>{sc2}%</div>
                    </div>
                    <span style={{ fontSize:11, fontWeight:700, color:c.reviewed?C.green:C.amber }}>{c.reviewed?"✓ Reviewed":"Pending"}</span>
                    <button
                      style={{ background:"rgba(139,92,246,0.12)", color:"#a78bfa", border:"1px solid rgba(139,92,246,0.25)", padding:"5px 10px", borderRadius:8, fontSize:11, fontWeight:700, cursor:"pointer", whiteSpace:"nowrap" }}
                      onClick={e=>{ e.stopPropagation(); setContractViewIdx(i); setView("contract_view"); }}
                    >
                      📄 View Contract
                    </button>
                    {empActiveJob===i && <span style={{ fontSize:11, color:C.accent, fontWeight:700 }}>Active →</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // ─── CONTRACT VIEWER + AI RIGHTS ANALYZER ─────────────────────────────────

  const ContractView = () => {
    if (!empData) return null;
    const contract = empData.contracts[contractViewIdx];
    const code     = contract.contractCode;
    const analysis = aiAnalysis[code];
    const loading  = aiLoading[code];
    const error    = aiError[code];

    const severityColor = { Critical: C.red, High: "#f97316", Medium: C.amber, Low: C.green };
    const riskColor     = { Critical: C.red, High: "#f97316", Medium: C.amber, Low: C.green };
    const riskBg        = { Critical:"rgba(239,68,68,0.1)", High:"rgba(249,115,22,0.1)", Medium:"rgba(245,158,11,0.1)", Low:"rgba(16,185,129,0.1)" };

    return (
      <div style={S.section}>

        {/* Header */}
        <button style={{ ...S.btnGhost, padding:"7px 14px", fontSize:13, marginBottom:20 }} onClick={()=>setView("employee_dashboard")}>← My Jobs</button>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:14, marginBottom:22 }}>
          <div>
            <h2 style={{ fontSize:22, fontWeight:900, marginBottom:4 }}>My Contracts</h2>
            <p style={{ fontSize:13, color:C.muted }}>Read your contract and get an instant AI analysis of your rights and any violations.</p>
          </div>
        </div>

        {/* Contract tabs */}
        <div style={{ display:"flex", gap:4, marginBottom:24, borderBottom:`1px solid ${C.border}` }}>
          {empData.contracts.map((c, i) => {
            const a = aiAnalysis[c.contractCode];
            const riskCol = a ? riskColor[a.overallRisk] : C.muted;
            return (
              <button key={c.contractCode} onClick={() => setContractViewIdx(i)} style={{ ...S.tab(contractViewIdx === i), display:"flex", alignItems:"center", gap:7 }}>
                <span style={{ width:8, height:8, borderRadius:"50%", background:c.status==="Active"?C.green:C.muted, display:"inline-block", flexShrink:0 }}/>
                {c.company.split(" ")[0]}
                {a && <span style={{ fontSize:10, background:`${riskCol}20`, color:riskCol, borderRadius:6, padding:"1px 6px", fontWeight:800 }}>{a.overallRisk}</span>}
              </button>
            );
          })}
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, alignItems:"start" }}>

          {/* LEFT — Contract Document */}
          <div>
            <div style={{ ...S.card, marginBottom:16 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16 }}>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:6 }}>Employment Contract</div>
                  <div style={{ fontWeight:900, fontSize:17, marginBottom:4 }}>{contract.company}</div>
                  <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                    <span style={S.tag(MOCK_COMPANIES.find(c=>c.id===contract.companyId)?.sector)}>{MOCK_COMPANIES.find(c=>c.id===contract.companyId)?.sector}</span>
                    <span style={{ ...S.pill(contract.status==="Active"?C.green:C.muted) }}>● {contract.status}</span>
                    <span style={{ ...S.pill(C.indigo) }}>{contract.type}</span>
                  </div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontFamily:"monospace", fontSize:11, color:C.muted }}>{code}</div>
                  <div style={{ fontSize:12, color:C.muted, marginTop:3 }}>Since {contract.startDate}</div>
                </div>
              </div>

              {/* Quick facts */}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:18 }}>
                {[
                  ["💼", "Role",        contract.role],
                  ["📊", "Level",       contract.level],
                  ["💰", "Salary",      contract.salary],
                  ["📅", "Start Date",  contract.startDate],
                ].map(([icon, label, val]) => (
                  <div key={label} style={{ background:"#0a1020", borderRadius:9, padding:"10px 12px", border:`1px solid ${C.border}` }}>
                    <div style={{ fontSize:11, color:C.muted, marginBottom:3 }}>{icon} {label}</div>
                    <div style={{ fontWeight:700, fontSize:13 }}>{val}</div>
                  </div>
                ))}
              </div>

              {/* Contract text */}
              <div style={{ fontSize:11, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:10 }}>Full Contract Text</div>
              <div style={{
                background:"#070d1a",
                border:`1px solid ${C.border}`,
                borderRadius:10,
                padding:"18px 20px",
                fontFamily:"'Courier New', monospace",
                fontSize:12,
                lineHeight:1.9,
                color:"#94a3b8",
                maxHeight:420,
                overflowY:"auto",
                whiteSpace:"pre-wrap",
                wordBreak:"break-word",
              }}>
                {contract.contractText}
              </div>
            </div>
          </div>

          {/* RIGHT — AI Analysis Panel */}
          <div>
            {!analysis && !loading && (
              <div style={{ ...S.card, textAlign:"center", padding:"40px 30px", borderColor:C.accentBorder, background:"rgba(59,130,246,0.03)" }}>
                <div style={{ fontSize:52, marginBottom:18 }}>🤖</div>
                <h3 style={{ fontSize:18, fontWeight:900, marginBottom:8 }}>AI Contract Analyzer</h3>
                <p style={{ fontSize:13, color:C.muted, lineHeight:1.8, marginBottom:24, maxWidth:300, margin:"0 auto 24px" }}>
                  Let our AI read your contract and explain your rights in plain language — highlighting violations, what you're legally owed, and questions to ask your employer.
                </p>
                <button
                  style={{ ...S.btnPrimary, background:"linear-gradient(135deg,#7c3aed,#4f46e5)", padding:"14px 32px", fontSize:15, borderRadius:12 }}
                  onClick={() => analyzeContract(contract)}
                >
                  ✨ Analyze My Rights
                </button>
                <p style={{ fontSize:11, color:C.muted, marginTop:14 }}>Uses Jordanian Labour Law as reference · Takes ~10 seconds</p>
              </div>
            )}

            {loading && (
              <div style={{ ...S.card, textAlign:"center", padding:"48px 30px" }}>
                <div style={{ fontSize:40, marginBottom:16 }}>⚖️</div>
                <div style={{ fontWeight:800, fontSize:16, marginBottom:8 }}>Analyzing your contract…</div>
                <p style={{ fontSize:13, color:C.muted, lineHeight:1.7, marginBottom:24 }}>
                  Checking against Jordanian Labour Law No. 8 of 1996 and Social Security Law No. 1 of 2014
                </p>
                {/* Animated progress dots */}
                <div style={{ display:"flex", justifyContent:"center", gap:8 }}>
                  {["Scanning clauses","Checking legal requirements","Identifying violations","Writing your rights"].map((step, i) => (
                    <div key={i} style={{ width:8, height:8, borderRadius:"50%", background:C.indigo, opacity:0.3 + (i*0.2) }}/>
                  ))}
                </div>
                <div style={{ marginTop:18, fontSize:12, color:C.muted, display:"flex", flexDirection:"column", gap:6 }}>
                  {["Scanning clauses…","Checking legal requirements…","Identifying violations…","Writing your rights summary…"].map((step,i)=>(
                    <div key={i} style={{ color:i===2?C.accent:C.muted }}>{i===2?"▶ ":i<2?"✓ ":"  "}{step}</div>
                  ))}
                </div>
              </div>
            )}

            {error && (
              <div style={{ ...S.card, textAlign:"center", padding:"32px" }}>
                <div style={{ fontSize:36, marginBottom:12 }}>⚠️</div>
                <div style={{ fontWeight:700, marginBottom:8 }}>{error}</div>
                <button style={S.btnPrimary} onClick={() => analyzeContract(contract)}>Try Again</button>
              </div>
            )}

            {analysis && !loading && (
              <div>
                {/* Risk Banner */}
                <div style={{ ...S.card, background:riskBg[analysis.overallRisk], borderColor:`${riskColor[analysis.overallRisk]}40`, marginBottom:16 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
                    <div>
                      <div style={{ fontSize:11, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:4 }}>AI Risk Assessment</div>
                      <div style={{ fontSize:20, fontWeight:900, color:riskColor[analysis.overallRisk] }}>{analysis.overallRisk} Risk Contract</div>
                    </div>
                    <div style={{ textAlign:"center" }}>
                      <div style={{ fontSize:42, fontWeight:900, color:riskColor[analysis.overallRisk], lineHeight:1 }}>{analysis.riskScore}</div>
                      <div style={{ fontSize:11, color:C.muted }}>risk score</div>
                    </div>
                  </div>

                  {/* Risk score bar */}
                  <div style={{ height:8, background:"rgba(0,0,0,0.3)", borderRadius:4, overflow:"hidden", marginBottom:12 }}>
                    <div style={{ height:"100%", width:`${analysis.riskScore}%`, background:`linear-gradient(90deg,${C.green},${C.amber},${C.red})`, borderRadius:4, transition:"width 1s ease" }}/>
                  </div>

                  <div style={{ fontSize:13, color:C.text, lineHeight:1.7, fontStyle:"italic" }}>"{analysis.verdict}"</div>
                </div>

                {/* Summary */}
                <div style={{ ...S.card, marginBottom:14 }}>
                  <div style={{ fontSize:11, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:8 }}>Contract Summary</div>
                  <div style={{ fontSize:13, color:C.text, lineHeight:1.75 }}>{analysis.summary}</div>
                </div>

                {/* Tab filters */}
                <div style={{ display:"flex", gap:4, marginBottom:14, flexWrap:"wrap" }}>
                  {[["all","All Points"],["violations","⚠ Violations"],["good","✓ Your Rights"],["questions","❓ Ask Employer"]].map(([tab, label]) => (
                    <button key={tab} onClick={() => setActiveRightsTab(tab)} style={{
                      padding:"6px 14px", borderRadius:20, fontSize:12, fontWeight:700, cursor:"pointer",
                      background:activeRightsTab===tab?"rgba(59,130,246,0.2)":"rgba(255,255,255,0.04)",
                      color:activeRightsTab===tab?"#60a5fa":C.muted,
                      border:`1px solid ${activeRightsTab===tab?C.accentBorder:C.border}`,
                    }}>
                      {label}
                      {tab==="violations" && analysis.violations?.length > 0 && (
                        <span style={{ marginLeft:5, background:C.red, color:"#fff", borderRadius:8, fontSize:10, padding:"1px 5px", fontWeight:900 }}>{analysis.violations.length}</span>
                      )}
                    </button>
                  ))}
                </div>

                {/* Violations */}
                {(activeRightsTab==="all" || activeRightsTab==="violations") && analysis.violations?.length > 0 && (
                  <div style={{ marginBottom:14 }}>
                    <div style={{ fontSize:12, fontWeight:800, color:C.red, textTransform:"uppercase", letterSpacing:0.8, marginBottom:10 }}>⚠ Contract Violations</div>
                    <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                      {analysis.violations.map((v, i) => (
                        <div key={i} style={{ ...S.card, borderLeft:`3px solid ${severityColor[v.severity]}`, padding:"14px 16px" }}>
                          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
                            <div style={{ fontWeight:800, fontSize:14, flex:1 }}>{v.title}</div>
                            <span style={{ ...S.pill(severityColor[v.severity]), marginLeft:8, flexShrink:0 }}>{v.severity}</span>
                          </div>
                          <div style={{ fontSize:12, color:C.muted, marginBottom:8, lineHeight:1.6 }}>
                            <span style={{ color:C.amber, fontWeight:700 }}>Clause: </span>{v.clause}
                          </div>
                          <div style={{ fontSize:13, color:"#f87171", lineHeight:1.65, marginBottom:8, background:"rgba(239,68,68,0.07)", borderRadius:8, padding:"8px 10px" }}>
                            ✗ {v.problem}
                          </div>
                          <div style={{ fontSize:13, color:C.green, lineHeight:1.65, marginBottom:6, background:"rgba(16,185,129,0.07)", borderRadius:8, padding:"8px 10px" }}>
                            ✓ <strong>Your Right:</strong> {v.yourRight}
                          </div>
                          <div style={{ fontSize:11, color:C.muted, background:C.border, borderRadius:6, padding:"3px 8px", display:"inline-block" }}>📖 {v.law}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Points */}
                {(activeRightsTab==="all" || activeRightsTab==="good") && (
                  <div style={{ marginBottom:14 }}>
                    {analysis.positives?.length > 0 && (
                      <>
                        <div style={{ fontSize:12, fontWeight:800, color:C.green, textTransform:"uppercase", letterSpacing:0.8, marginBottom:10 }}>✓ What This Contract Does Right</div>
                        <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:16 }}>
                          {analysis.positives.map((p, i) => (
                            <div key={i} style={{ background:"rgba(16,185,129,0.06)", border:"1px solid rgba(16,185,129,0.18)", borderRadius:10, padding:"10px 14px" }}>
                              <div style={{ fontWeight:700, fontSize:13, color:C.green, marginBottom:3 }}>✓ {p.title}</div>
                              <div style={{ fontSize:12, color:C.muted, lineHeight:1.6 }}>{p.detail}</div>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                    {analysis.keyPoints?.length > 0 && (
                      <>
                        <div style={{ fontSize:12, fontWeight:800, color:C.accent, textTransform:"uppercase", letterSpacing:0.8, marginBottom:10 }}>💡 Key Points You Must Know</div>
                        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                          {analysis.keyPoints.map((pt, i) => (
                            <div key={i} style={{ display:"flex", gap:10, background:C.surface, border:`1px solid ${C.border}`, borderRadius:10, padding:"10px 14px", alignItems:"flex-start" }}>
                              <span style={{ color:C.accent, fontSize:16, lineHeight:1.4, flexShrink:0 }}>→</span>
                              <span style={{ fontSize:13, color:C.text, lineHeight:1.65 }}>{pt}</span>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* Questions to ask employer */}
                {(activeRightsTab==="all" || activeRightsTab==="questions") && analysis.questions?.length > 0 && (
                  <div style={{ marginBottom:14 }}>
                    <div style={{ fontSize:12, fontWeight:800, color:C.violet, textTransform:"uppercase", letterSpacing:0.8, marginBottom:10 }}>❓ Questions to Ask Your Employer</div>
                    <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                      {analysis.questions.map((q, i) => (
                        <div key={i} style={{ background:"rgba(139,92,246,0.07)", border:"1px solid rgba(139,92,246,0.2)", borderRadius:10, padding:"10px 14px", fontSize:13, color:C.text, lineHeight:1.65 }}>
                          <span style={{ color:C.violet, fontWeight:700 }}>Q{i+1}:</span> {q}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div style={{ marginTop:16, padding:"10px 14px", background:"rgba(59,130,246,0.05)", borderRadius:10, fontSize:11, color:C.muted, lineHeight:1.7 }}>
                  ⚖️ This analysis is generated by AI based on Jordanian labour law. It is for informational purposes only and does not constitute legal advice. If you believe your rights are violated, contact the Ministry of Labour.
                </div>

                <button style={{ ...S.btnGhost, width:"100%", marginTop:12, fontSize:13 }} onClick={() => { setAiAnalysis(a => { const n = {...a}; delete n[code]; return n; }); }}>
                  🔄 Re-analyze Contract
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const ReviewView = () => {
    if (reviewDone) return (
      <div style={{ ...S.section, textAlign:"center", paddingTop:100 }}>
        <div style={{ fontSize:52, marginBottom:14 }}>✅</div>
        <h2 style={{ fontSize:20, fontWeight:900, marginBottom:8 }}>Review Submitted Anonymously</h2>
        <p style={{ color:C.muted }}>Your identity is fully protected. Thank you for helping workers everywhere.</p>
        <button style={{ ...S.btnPrimary, marginTop:20 }} onClick={()=>{ setReviewDone(false); setReviewStep(0); setReviewAnswers({}); setReviewSalary(""); setReviewLevel(""); setReviewText(""); setView("employee_dashboard"); }}>Back to Dashboard</button>
      </div>
    );

    const contract = empData?.contracts[empActiveJob];
    const steps = ["Employer (Auto)","Yes / No Review","Salary & Level","Comments"];

    return (
      <div style={{ ...S.section, maxWidth:600 }}>
        <div style={{ display:"flex", gap:5, marginBottom:28 }}>
          {steps.map((s,i)=>(
            <div key={i} style={{ flex:1 }}>
              <div style={{ height:3, borderRadius:2, background:i<=reviewStep?C.accent:C.border, marginBottom:5 }}/>
              <div style={{ fontSize:10, color:i===reviewStep?"#60a5fa":C.muted, fontWeight:i===reviewStep?700:400 }}>{s}</div>
            </div>
          ))}
        </div>
        <div style={S.card}>
          {reviewStep===0 && (
            <div>
              <h3 style={{ fontWeight:900, fontSize:17, marginBottom:6 }}>Reviewing: {contract?.company}</h3>
              <p style={{ color:C.muted, fontSize:13, marginBottom:18, lineHeight:1.6 }}>Your employer is automatically linked from contract <strong style={{ color:C.text }}>{contract?.contractCode}</strong>. This cannot be changed — it prevents fake reviews.</p>
              <div style={{ background:"rgba(16,185,129,0.07)", border:"1px solid rgba(16,185,129,0.22)", borderRadius:10, padding:14, marginBottom:12 }}>
                <div style={{ fontWeight:800 }}>{contract?.company}</div>
                <div style={{ fontSize:12, color:C.muted, marginTop:3 }}>{contract?.role} · {contract?.level} · {contract?.type}</div>
                <div style={{ fontSize:12, color:C.green, marginTop:4, fontWeight:700 }}>✓ Verified from contract upload</div>
              </div>
              <p style={{ fontSize:11, color:C.muted }}>🔒 Contract ID is hashed and never stored. Used only to prevent duplicate reviews.</p>
            </div>
          )}
          {reviewStep===1 && (
            <div>
              <h3 style={{ fontWeight:900, fontSize:17, marginBottom:4 }}>Rate Your Employer</h3>
              <p style={{ color:C.muted, fontSize:13, marginBottom:16 }}>Answer honestly. All responses are anonymous and aggregated.</p>
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {REVIEW_CATEGORIES.map(cat=>(
                  <div key={cat.id} style={{ background:"#0a1020", borderRadius:10, padding:"11px 14px", border:`1px solid ${C.border}` }}>
                    <div style={{ fontWeight:700, fontSize:13, marginBottom:2 }}>{cat.icon} {cat.label}</div>
                    <div style={{ fontSize:12, color:C.muted, marginBottom:8 }}>{cat.desc}</div>
                    <div style={{ display:"flex", gap:8 }}>
                      {[true,false].map(val=>(
                        <button key={String(val)} onClick={()=>setReviewAnswers(a=>({...a,[cat.id]:val}))} style={{ flex:1, padding:"8px", borderRadius:8, fontSize:13, fontWeight:700, cursor:"pointer", transition:"all 0.15s", border:reviewAnswers[cat.id]===val?(val?"2px solid #10b981":"2px solid #ef4444"):`1px solid ${C.border}`, background:reviewAnswers[cat.id]===val?(val?"rgba(16,185,129,0.18)":"rgba(239,68,68,0.15)"):"#0a1020", color:reviewAnswers[cat.id]===val?(val?C.green:C.red):C.muted }}>
                          {val?"✓ Yes":"✗ No"}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {reviewStep===2 && (
            <div>
              <h3 style={{ fontWeight:900, fontSize:17, marginBottom:4 }}>Salary & Seniority</h3>
              <p style={{ color:C.muted, fontSize:13, marginBottom:16 }}>Helps build salary transparency. Never linked to you personally.</p>
              <div style={{ marginBottom:18 }}>
                <label style={{ fontSize:13, fontWeight:700, display:"block", marginBottom:8 }}>Monthly Salary Range</label>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                  {SALARY_RANGES.map(r=>(
                    <button key={r} onClick={()=>setReviewSalary(r)} style={{ padding:"9px", borderRadius:8, fontSize:12, fontWeight:600, cursor:"pointer", transition:"all 0.15s", border:reviewSalary===r?`2px solid ${C.accent}`:`1px solid ${C.border}`, background:reviewSalary===r?C.accentDim:"#0a1020", color:reviewSalary===r?"#60a5fa":C.muted }}>{r}</button>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ fontSize:13, fontWeight:700, display:"block", marginBottom:8 }}>Your Hierarchy Level</label>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                  {HIERARCHY.map(l=>(
                    <button key={l} onClick={()=>setReviewLevel(l)} style={{ padding:"9px", borderRadius:8, fontSize:12, fontWeight:600, cursor:"pointer", transition:"all 0.15s", border:reviewLevel===l?`2px solid ${C.indigo}`:`1px solid ${C.border}`, background:reviewLevel===l?"rgba(99,102,241,0.15)":"#0a1020", color:reviewLevel===l?"#818cf8":C.muted }}>{l}</button>
                  ))}
                </div>
              </div>
            </div>
          )}
          {reviewStep===3 && (
            <div>
              <h3 style={{ fontWeight:900, fontSize:17, marginBottom:4 }}>Additional Comments</h3>
              <p style={{ color:C.muted, fontSize:13, marginBottom:14, lineHeight:1.6 }}>Optional. Avoid names or identifying details — auto-stripped before submission.</p>
              <textarea style={S.textarea} placeholder="Describe your experience…" value={reviewText} onChange={e=>setReviewText(e.target.value)}/>
              <p style={{ fontSize:11, color:C.muted, marginTop:6 }}>💡 PII detection runs before submission. You are always anonymous.</p>
            </div>
          )}
          <div style={{ display:"flex", justifyContent:"space-between", marginTop:20 }}>
            {reviewStep>0?<button style={S.btnGhost} onClick={()=>setReviewStep(s=>s-1)}>← Back</button>:<button style={S.btnGhost} onClick={()=>setView("employee_dashboard")}>Cancel</button>}
            {reviewStep<3?<button style={S.btnPrimary} onClick={()=>setReviewStep(s=>s+1)}>Continue →</button>:<button style={S.btnPrimary} onClick={()=>setReviewDone(true)}>Submit Anonymously 🔒</button>}
          </div>
        </div>
      </div>
    );
  };

  // ─── COMPANY PORTAL ────────────────────────────────────────────────────────

  const CompanyDashboard = () => {
    if (!companyData) return null;
    const co = companyData;
    const score = complianceScore(co.answers);
    const { color } = complianceInfo(score);
    const worstCats = REVIEW_CATEGORIES.map(cat=>({ ...cat, pct:catScore(co,cat.id) })).sort((a,b)=>a.pct-b.pct).slice(0,3);

    return (
      <div style={S.section}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:24 }}>
          <div>
            <h2 style={{ fontSize:22, fontWeight:900, marginBottom:4 }}>{co.name}</h2>
            <div style={{ display:"flex", gap:8 }}>
              <span style={S.tag(co.sector)}>{co.sector}</span>
              <span style={{ fontSize:11, color:C.green, fontWeight:700 }}>✓ Verified · {co.size} employees</span>
            </div>
          </div>
          <div style={{ display:"flex", gap:10 }}>
            <button style={{ ...S.btnPrimary, fontSize:13 }} onClick={()=>setView("company_upload")}>+ Upload Contract</button>
            <button style={{ ...S.btnGhost, fontSize:13 }} onClick={()=>setView("company_vacancies")}>Manage Vacancies</button>
          </div>
        </div>

        {/* Score banner */}
        <div style={{ ...S.cardHigh, marginBottom:20, display:"flex", gap:24, alignItems:"center", borderColor:`${color}30` }}>
          <div style={{ textAlign:"center", minWidth:100 }}>
            <div style={{ fontSize:52, fontWeight:900, color, lineHeight:1 }}>{score}%</div>
            <div style={{ fontSize:12, color:C.muted, marginTop:4 }}>Compliance Score</div>
            <ComplianceBadge score={score}/>
          </div>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:14, fontWeight:700, marginBottom:8 }}>Based on {co.reviews} anonymous employee reviews</div>
            <YesNoBar yes={Object.values(co.answers).reduce((s,[y])=>s+y,0)} no={Object.values(co.answers).reduce((s,[,n])=>s+n,0)}/>
            {score < 75 && (
              <div style={{ marginTop:12, padding:"10px 14px", background:"rgba(245,158,11,0.08)", border:"1px solid rgba(245,158,11,0.22)", borderRadius:9, fontSize:13, color:C.amber }}>
                ⚠ Your compliance score is below the recommended threshold. See the improvement plan below and work with the ministry to avoid fines.
              </div>
            )}
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:10, minWidth:140 }}>
            <button style={{ ...S.btnGhost, fontSize:12, textAlign:"center" }} onClick={()=>setView("company_score")}>View Full Report</button>
            <button style={{ ...S.btnGhost, fontSize:12, textAlign:"center" }} onClick={()=>setView("company_env")}>Edit Work Environment</button>
          </div>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))", gap:14, marginBottom:20 }}>
          {[["📄","147","Contracts"],["👥","143","Active Employees"],["💬",co.reviews,"Reviews Received"],["📋",co.improvements.filter(i=>i.status!=="Planned").length,"Actions Taken"]].map(([icon,val,label])=>(
            <div key={label} style={{ ...S.card, textAlign:"center" }}>
              <div style={{ fontSize:18, marginBottom:3 }}>{icon}</div>
              <div style={{ fontSize:22, fontWeight:900, color:C.accent, marginBottom:2 }}>{val}</div>
              <div style={{ fontSize:11, color:C.muted }}>{label}</div>
            </div>
          ))}
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18 }}>
          {/* Worst 3 categories */}
          <div style={S.card}>
            <div style={{ fontWeight:800, marginBottom:14, display:"flex", justifyContent:"space-between" }}>
              <span>⚠ Needs Improvement</span>
              <button style={{ fontSize:12, color:C.accent, background:"none", border:"none", cursor:"pointer", fontWeight:700 }} onClick={()=>setView("company_score")}>See all →</button>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              {worstCats.map(cat=>(
                <div key={cat.id} style={{ background:"#0a1020", borderRadius:10, padding:"10px 14px", border:`1px solid ${C.border}` }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                    <span style={{ fontWeight:700, fontSize:13 }}>{cat.icon} {cat.label}</span>
                    <ScorePill score={cat.pct}/>
                  </div>
                  <YesNoBar yes={co.answers[cat.id][0]} no={co.answers[cat.id][1]} size="sm"/>
                </div>
              ))}
            </div>
          </div>

          {/* Improvement plan */}
          <div style={S.card}>
            <div style={{ fontWeight:800, marginBottom:14 }}>Improvement Plan</div>
            {co.improvements.length===0
              ? <div style={{ fontSize:13, color:C.muted }}>✅ No active improvement plans. Keep up the good work.</div>
              : co.improvements.map((imp,i)=>(
                <div key={i} style={{ marginBottom:12, padding:"10px 14px", background:"#0a1020", borderRadius:10, border:`1px solid ${C.border}` }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                    <span style={{ fontSize:11, fontWeight:800, color:priorityColor(imp.priority) }}>{imp.priority.toUpperCase()}</span>
                    <span style={{ fontSize:11, color:imp.status==="Overdue"?C.red:imp.status==="In Progress"?C.amber:C.muted, fontWeight:700 }}>{imp.status}</span>
                  </div>
                  <div style={{ fontSize:13, lineHeight:1.5 }}>{imp.action}</div>
                </div>
              ))
            }
          </div>
        </div>
      </div>
    );
  };

  const CompanyScoreView = () => {
    if (!companyData) return null;
    const co = companyData;
    return (
      <div style={S.section}>
        <button style={{ ...S.btnGhost, padding:"7px 14px", fontSize:13, marginBottom:20 }} onClick={()=>setView("company_dashboard")}>← Dashboard</button>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:22 }}>
          <h2 style={{ fontSize:20, fontWeight:900 }}>Full Compliance Report — {co.name}</h2>
          <button style={{ ...S.btnSuccess, fontSize:13 }} onClick={()=>{ /* demo download */ alert("Downloading PDF report…"); }}>⬇ Download PDF</button>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
          {REVIEW_CATEGORIES.map(cat=>{
            const [yes,no] = co.answers[cat.id];
            const pct = catScore(co,cat.id);
            const col = pct>=70?C.green:pct>=50?C.amber:C.red;
            const imp = co.improvements.find(i=>i.cat===cat.id);
            return (
              <div key={cat.id} style={{ ...S.card, borderLeft:`3px solid ${col}` }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
                  <div style={{ fontWeight:800, fontSize:14 }}>{cat.icon} {cat.label}</div>
                  <div style={{ fontSize:26, fontWeight:900, color:col, lineHeight:1 }}>{pct}%</div>
                </div>
                <YesNoBar yes={yes} no={no}/>
                <div style={{ fontSize:12, color:C.muted, marginTop:8 }}>Based on {yes+no} responses · {yes} Yes, {no} No</div>
                {imp && (
                  <div style={{ marginTop:10, padding:"8px 10px", background:`${priorityColor(imp.priority)}10`, border:`1px solid ${priorityColor(imp.priority)}30`, borderRadius:8, fontSize:12 }}>
                    <span style={{ color:priorityColor(imp.priority), fontWeight:700 }}>{imp.priority}:</span> {imp.action} <span style={{ color:C.muted }}>({imp.status})</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const CompanyEnvView = () => {
    if (!companyData) return null;
    return (
      <div style={S.section}>
        <button style={{ ...S.btnGhost, padding:"7px 14px", fontSize:13, marginBottom:20 }} onClick={()=>{ setEnvEditing(false); setView("company_dashboard"); }}>← Dashboard</button>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:22 }}>
          <div>
            <h2 style={{ fontSize:20, fontWeight:900, marginBottom:4 }}>Work Environment Details</h2>
            <p style={{ fontSize:13, color:C.muted }}>This information is shown publicly on your company profile to help candidates understand your workplace.</p>
          </div>
          {!envEditing
            ? <button style={{ ...S.btnPrimary, fontSize:13 }} onClick={()=>{ setEnvDraft({...companyData.workEnv}); setEnvEditing(true); setEnvSaved(false); }}>✏ Edit Details</button>
            : <div style={{ display:"flex", gap:10 }}>
                <button style={{ ...S.btnSuccess, fontSize:13 }} onClick={()=>{ setEnvEditing(false); setEnvSaved(true); }}>✓ Save Changes</button>
                <button style={{ ...S.btnGhost, fontSize:13 }} onClick={()=>setEnvEditing(false)}>Cancel</button>
              </div>
          }
        </div>
        {envSaved && <div style={{ marginBottom:16, padding:"10px 16px", background:"rgba(16,185,129,0.09)", border:"1px solid rgba(16,185,129,0.25)", borderRadius:10, fontSize:13, color:C.green }}>✓ Work environment details updated successfully. Changes are now visible on your public profile.</div>}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:14 }}>
          {WORK_ENV_FIELDS.map(field=>(
            <div key={field} style={S.card}>
              <label style={{ fontSize:12, fontWeight:700, display:"block", marginBottom:8, color:C.subtle }}>{field}</label>
              {envEditing
                ? <input style={S.input} value={envDraft[field]||""} onChange={e=>setEnvDraft(d=>({...d,[field]:e.target.value}))} placeholder={`Describe ${field.toLowerCase()}…`}/>
                : <div style={{ fontSize:14, fontWeight:600, color:companyData.workEnv[field]?C.text:C.muted }}>{companyData.workEnv[field]||"Not specified"}</div>
              }
            </div>
          ))}
        </div>
        {!envEditing && (
          <div style={{ ...S.card, marginTop:20, background:"rgba(59,130,246,0.04)", borderColor:C.accentBorder }}>
            <div style={{ fontSize:13, color:"#93c5fd", lineHeight:1.8 }}>
              🌐 <strong>Public visibility:</strong> This work environment section is shown on your company's public profile page. Accurate information helps attract the right candidates and demonstrates transparency.
            </div>
          </div>
        )}
      </div>
    );
  };

  const CompanyUploadView = () => {
    const steps = ["Contract Details", "Upload PDF", "Authenticator Code"];

    const handleGenerate = () => {
      const contractCode = generateContractCode(uploadForm.nationalId, companyData?.id || 1, uploadForm.role);
      const authCode     = generateAuthCode();
      setGeneratedCode({ contractCode, authCode });
      setUploadedContracts(prev => [...prev, {
        contractCode, authCode,
        nationalId: uploadForm.nationalId,
        role: uploadForm.role,
        level: uploadForm.level,
        salary: uploadForm.salary,
        contractType: uploadForm.contractType,
        uploadedAt: new Date().toLocaleString(),
        status: "Active",
      }]);
      setUploadStep(2);
    };

    const resetUpload = () => {
      setUploadStep(0);
      setUploadForm({ nationalId:"", role:"", level:"", salary:"", contractType:"Full-time" });
      setUploadFile(null);
      setGeneratedCode(null);
    };

    const CodeBox = ({ label, value, copyKey }) => (
      <div style={{ marginBottom:14 }}>
        <div style={{ fontSize:11, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:6 }}>{label}</div>
        <div style={{ display:"flex", gap:8, alignItems:"center" }}>
          <div style={{ flex:1, background:"#0a1020", border:`1px solid ${C.borderMid}`, borderRadius:9, padding:"12px 16px", fontFamily:"monospace", fontSize:18, fontWeight:900, color:"#60a5fa", letterSpacing:3 }}>
            {value}
          </div>
          <button
            style={{ ...S.btnGhost, padding:"12px 16px", fontSize:13, whiteSpace:"nowrap", border:`1px solid ${copiedCode===copyKey?"rgba(16,185,129,0.4)":C.border}`, color:copiedCode===copyKey?C.green:C.muted, background:copiedCode===copyKey?"rgba(16,185,129,0.08)":"rgba(255,255,255,0.04)" }}
            onClick={()=>copyToClipboard(value, copyKey)}
          >
            {copiedCode===copyKey ? "✓ Copied!" : "Copy"}
          </button>
        </div>
      </div>
    );

    return (
      <div style={{ ...S.section, maxWidth:640 }}>
        <button style={{ ...S.btnGhost, padding:"7px 14px", fontSize:13, marginBottom:22 }} onClick={()=>{ resetUpload(); setView("company_dashboard"); }}>← Back</button>

        {/* Progress */}
        <div style={{ display:"flex", gap:6, marginBottom:28 }}>
          {steps.map((s,i)=>(
            <div key={i} style={{ flex:1 }}>
              <div style={{ height:3, borderRadius:2, background:i<=uploadStep?C.indigo:C.border, marginBottom:5, transition:"background 0.4s" }}/>
              <div style={{ fontSize:11, color:i===uploadStep?"#818cf8":C.muted, fontWeight:i===uploadStep?700:400 }}>{s}</div>
            </div>
          ))}
        </div>

        {/* Step 0 — Contract Details */}
        {uploadStep===0 && (
          <div style={S.card}>
            <h2 style={{ fontWeight:900, fontSize:18, marginBottom:4 }}>Contract Details</h2>
            <p style={{ fontSize:13, color:C.muted, marginBottom:22, lineHeight:1.6 }}>
              Fill in the employee's contract details. A unique contract code and authenticator code will be generated after upload — give these to your employee so they can log in.
            </p>
            <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
              <div>
                <label style={{ fontSize:12, fontWeight:700, display:"block", marginBottom:6, color:C.subtle }}>Employee National ID</label>
                <input style={S.input} placeholder="e.g. 9-123456789" value={uploadForm.nationalId} onChange={e=>setUploadForm(f=>({...f,nationalId:e.target.value}))}/>
                <p style={{ fontSize:11, color:C.muted, marginTop:4 }}>🔒 Hashed on submission. Never stored in plain text.</p>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                <div>
                  <label style={{ fontSize:12, fontWeight:700, display:"block", marginBottom:6, color:C.subtle }}>Job Title / Role</label>
                  <input style={S.input} placeholder="e.g. Senior Engineer" value={uploadForm.role} onChange={e=>setUploadForm(f=>({...f,role:e.target.value}))}/>
                </div>
                <div>
                  <label style={{ fontSize:12, fontWeight:700, display:"block", marginBottom:6, color:C.subtle }}>Hierarchy Level</label>
                  <select style={S.input} value={uploadForm.level} onChange={e=>setUploadForm(f=>({...f,level:e.target.value}))}>
                    <option value="">— Select —</option>
                    {HIERARCHY.map(l=><option key={l}>{l}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                <div>
                  <label style={{ fontSize:12, fontWeight:700, display:"block", marginBottom:6, color:C.subtle }}>Monthly Salary (JD)</label>
                  <input style={S.input} placeholder="Exact salary" type="number" value={uploadForm.salary} onChange={e=>setUploadForm(f=>({...f,salary:e.target.value}))}/>
                </div>
                <div>
                  <label style={{ fontSize:12, fontWeight:700, display:"block", marginBottom:6, color:C.subtle }}>Contract Type</label>
                  <select style={S.input} value={uploadForm.contractType} onChange={e=>setUploadForm(f=>({...f,contractType:e.target.value}))}>
                    <option>Full-time</option><option>Part-time</option><option>Contract</option><option>Internship</option>
                  </select>
                </div>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                <div>
                  <label style={{ fontSize:12, fontWeight:700, display:"block", marginBottom:6, color:C.subtle }}>Start Date</label>
                  <input style={S.input} type="date"/>
                </div>
                <div>
                  <label style={{ fontSize:12, fontWeight:700, display:"block", marginBottom:6, color:C.subtle }}>End Date (leave blank if permanent)</label>
                  <input style={S.input} type="date"/>
                </div>
              </div>
            </div>
            <div style={{ marginTop:20 }}>
              <button
                style={{ ...S.btnPrimary, background:`linear-gradient(135deg,${C.indigo},#4f46e5)`, width:"100%", opacity:(uploadForm.nationalId&&uploadForm.role&&uploadForm.level)?1:0.5 }}
                onClick={()=>{ if(uploadForm.nationalId&&uploadForm.role&&uploadForm.level) setUploadStep(1); }}
              >Continue to Upload →</button>
            </div>
          </div>
        )}

        {/* Step 1 — Upload PDF */}
        {uploadStep===1 && (
          <div style={S.card}>
            <h2 style={{ fontWeight:900, fontSize:18, marginBottom:4 }}>Upload Contract PDF</h2>
            <p style={{ fontSize:13, color:C.muted, marginBottom:22, lineHeight:1.6 }}>Upload the signed contract document. It will be encrypted and stored securely — only visible to the labor ministry, never to the public.</p>

            {/* Summary of step 1 */}
            <div style={{ background:"rgba(99,102,241,0.07)", border:"1px solid rgba(99,102,241,0.2)", borderRadius:10, padding:14, marginBottom:20, fontSize:13 }}>
              <div style={{ fontWeight:700, marginBottom:8, color:"#818cf8" }}>Contract Summary</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6, fontSize:12, color:C.muted }}>
                <span>National ID: <strong style={{ color:C.text }}>{"•".repeat(8)}{uploadForm.nationalId.slice(-3)}</strong></span>
                <span>Role: <strong style={{ color:C.text }}>{uploadForm.role}</strong></span>
                <span>Level: <strong style={{ color:C.text }}>{uploadForm.level}</strong></span>
                <span>Type: <strong style={{ color:C.text }}>{uploadForm.contractType}</strong></span>
                {uploadForm.salary && <span>Salary: <strong style={{ color:C.text }}>{uploadForm.salary} JD/mo</strong></span>}
              </div>
            </div>

            <div
              style={{ border:`2px dashed ${uploadFile?"rgba(16,185,129,0.4)":C.border}`, background:uploadFile?"rgba(16,185,129,0.05)":"transparent", borderRadius:12, padding:"32px 24px", textAlign:"center", cursor:"pointer", transition:"all 0.2s" }}
              onClick={()=>{ setUploadFile({ name:"contract_signed.pdf", size:"1.2 MB" }); }}
            >
              {uploadFile ? (
                <>
                  <div style={{ fontSize:36, marginBottom:10 }}>✅</div>
                  <div style={{ fontWeight:700, color:C.green, marginBottom:4 }}>{uploadFile.name}</div>
                  <div style={{ fontSize:12, color:C.muted }}>{uploadFile.size} · Click to replace</div>
                </>
              ) : (
                <>
                  <div style={{ fontSize:36, marginBottom:10 }}>📎</div>
                  <div style={{ fontWeight:700, color:C.muted, marginBottom:4 }}>Click to upload contract PDF</div>
                  <div style={{ fontSize:12, color:C.muted }}>Encrypted at rest · Ministry access only · Max 10MB</div>
                </>
              )}
            </div>

            <div style={{ marginTop:20, display:"flex", gap:10 }}>
              <button style={{ ...S.btnGhost, fontSize:13 }} onClick={()=>setUploadStep(0)}>← Back</button>
              <button
                style={{ ...S.btnPrimary, background:`linear-gradient(135deg,${C.green},#059669)`, flex:1, opacity:uploadFile?1:0.5 }}
                onClick={()=>{ if(uploadFile) handleGenerate(); }}
              >
                {uploadFile ? "Upload & Generate Codes →" : "Upload a file to continue"}
              </button>
            </div>
          </div>
        )}

        {/* Step 2 — Authenticator Codes */}
        {uploadStep===2 && generatedCode && (
          <div>
            <div style={{ ...S.card, borderColor:"rgba(16,185,129,0.3)", background:"rgba(16,185,129,0.04)", marginBottom:18 }}>
              <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:16 }}>
                <div style={{ fontSize:36 }}>🎉</div>
                <div>
                  <div style={{ fontWeight:900, fontSize:18, color:C.green }}>Contract Uploaded Successfully!</div>
                  <div style={{ fontSize:13, color:C.muted, marginTop:2 }}>Employee linked to {companyData?.name}. Give them both codes below.</div>
                </div>
              </div>

              {/* The two codes */}
              <div style={{ background:C.surface, borderRadius:12, padding:20, border:`1px solid ${C.border}`, marginBottom:16 }}>
                <div style={{ fontSize:12, fontWeight:800, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:16 }}>Codes to give your employee</div>

                <CodeBox label="Contract Code  (used to log in)" value={generatedCode.contractCode} copyKey="contractCode"/>
                <CodeBox label="Authenticator Code  (one-time verification)" value={generatedCode.authCode} copyKey="authCode"/>

                <div style={{ background:"rgba(245,158,11,0.08)", border:"1px solid rgba(245,158,11,0.25)", borderRadius:9, padding:"10px 14px", fontSize:12, color:C.amber, lineHeight:1.7 }}>
                  ⚠️ <strong>Save these now.</strong> The authenticator code is shown only once and cannot be retrieved. Share it with your employee securely (printed contract, sealed envelope, or direct message).
                </div>
              </div>

              {/* Contract summary */}
              <div style={{ fontSize:12, color:C.muted, display:"grid", gridTemplateColumns:"1fr 1fr", gap:6 }}>
                <span>Role: <strong style={{ color:C.text }}>{uploadForm.role}</strong></span>
                <span>Level: <strong style={{ color:C.text }}>{uploadForm.level}</strong></span>
                <span>Type: <strong style={{ color:C.text }}>{uploadForm.contractType}</strong></span>
                {uploadForm.salary && <span>Salary: <strong style={{ color:C.text }}>{uploadForm.salary} JD/mo</strong></span>}
                <span>Uploaded: <strong style={{ color:C.text }}>{new Date().toLocaleDateString()}</strong></span>
                <span>Status: <strong style={{ color:C.green }}>Active</strong></span>
              </div>
            </div>

            <div style={{ display:"flex", gap:10 }}>
              <button style={{ ...S.btnPrimary, flex:1 }} onClick={resetUpload}>+ Upload Another Contract</button>
              <button style={{ ...S.btnGhost }} onClick={()=>{ resetUpload(); setView("company_dashboard"); }}>Back to Dashboard</button>
            </div>

            {/* Previous uploads this session */}
            {uploadedContracts.length > 1 && (
              <div style={{ ...S.card, marginTop:20 }}>
                <div style={{ fontWeight:800, marginBottom:14 }}>Uploaded This Session</div>
                {uploadedContracts.map((c,i)=>(
                  <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderBottom:`1px solid ${C.border}`, fontSize:13 }}>
                    <div>
                      <div style={{ fontWeight:700 }}>{c.role} · {c.level}</div>
                      <div style={{ fontSize:12, color:C.muted, fontFamily:"monospace" }}>{c.contractCode}</div>
                    </div>
                    <span style={S.pill(C.green)}>✓ Active</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  const CompanyVacanciesView = () => (
    <div style={{ ...S.section, maxWidth:680 }}>
      <button style={{ ...S.btnGhost, padding:"7px 14px", fontSize:13, marginBottom:22 }} onClick={()=>setView("company_dashboard")}>← Back</button>
      <h2 style={{ fontWeight:900, fontSize:18, marginBottom:4 }}>Manage Vacancies</h2>
      <p style={{ fontSize:13, color:C.muted, marginBottom:22 }}>Vacancies appear on the public job board. Applicants email you directly — no CVs stored on WorkAuth.</p>
      <div style={{ ...S.card, marginBottom:18 }}>
        <div style={{ fontWeight:800, marginBottom:14 }}>Post New Vacancy</div>
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          <input style={S.input} placeholder="Job Title"/>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10 }}>
            <select style={S.input}><option value="">Level</option>{HIERARCHY.map(l=><option key={l}>{l}</option>)}</select>
            <select style={S.input}><option value="">Salary Range</option>{SALARY_RANGES.map(r=><option key={r}>{r}</option>)}</select>
            <select style={S.input}><option>Full-time</option><option>Part-time</option><option>Contract</option></select>
          </div>
          <input style={S.input} placeholder="Application email" type="email"/>
          <textarea style={S.textarea} placeholder="Job description…"/>
          <button style={S.btnPrimary}>Publish Vacancy</button>
        </div>
      </div>
      {companyData && companyData.vacancies.length>0 && (
        <div style={S.card}>
          <div style={{ fontWeight:800, marginBottom:12 }}>Active Vacancies</div>
          {companyData.vacancies.map(v=>(
            <div key={v.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderBottom:`1px solid ${C.border}`, fontSize:13 }}>
              <div><div style={{ fontWeight:700 }}>{v.title}</div><div style={{ color:C.muted, fontSize:12 }}>{v.level} · {v.salary} · {v.posted}</div></div>
              <button style={{ ...S.btnDanger, padding:"5px 12px", fontSize:12 }}>Remove</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  // ─── MINISTRY PORTAL ───────────────────────────────────────────────────────

  const MinistryDashboard = () => {
    const violations = MOCK_COMPANIES.filter(c=>complianceScore(c.answers)<50);
    const atRisk = MOCK_COMPANIES.filter(c=>{ const s=complianceScore(c.answers); return s>=50&&s<70; });
    const contractFlagged = MOCK_COMPANIES.filter(c => (c.contractUploadRate??0) < 30);
    const totalEmployees = MOCK_COMPANIES.reduce((s,c)=>s+(c.registeredEmployees||0),0);
    const totalContracts = MOCK_COMPANIES.reduce((s,c)=>s+(c.contractsUploaded||0),0);
    const overallRate = Math.round((totalContracts/totalEmployees)*100);

    return (
      <div style={S.section}>
        <div style={{ display:"flex", gap:10, alignItems:"center", marginBottom:6 }}>
          <span style={{ background:"rgba(245,158,11,0.1)", border:"1px solid rgba(245,158,11,0.3)", color:C.amber, fontSize:11, fontWeight:800, padding:"3px 10px", borderRadius:6, letterSpacing:1 }}>RESTRICTED · MINISTRY ACCESS</span>
        </div>
        <h2 style={{ fontSize:22, fontWeight:900, marginBottom:22 }}>Labor Ministry Dashboard</h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))", gap:12, marginBottom:28 }}>
          {[[violations.length,"Non-Compliant","🔴",C.red],[atRisk.length,"At Risk","⚠️",C.amber],[MOCK_COMPANIES.length-violations.length-atRisk.length,"Compliant","✅",C.green],[totalContracts,"Contracts on File","📄",C.accent],["1,240","Total Reviews","💬",C.indigo],[contractFlagged.length,"Contract Violations","🚫",C.red]].map(([val,label,icon,color])=>(
            <div key={label} style={{ ...S.card, textAlign:"center" }}>
              <div style={{ fontSize:18, marginBottom:3 }}>{icon}</div>
              <div style={{ fontSize:22, fontWeight:900, color }}>{val}</div>
              <div style={{ fontSize:11, color:C.muted }}>{label}</div>
            </div>
          ))}
        </div>

        {/* ── CONTRACT COMPLIANCE SECTION ── */}
        <div style={{ ...S.card, marginBottom:24, borderColor:"rgba(239,68,68,0.2)", background:"rgba(239,68,68,0.02)" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
            <div>
              <div style={{ fontWeight:900, fontSize:16, color:"#f87171", marginBottom:4 }}>🚫 Contract Upload Compliance Monitor</div>
              <div style={{ fontSize:13, color:C.muted }}>Companies are required to upload contracts for all employees. Missing contracts = hidden workers = zero legal protection.</div>
            </div>
            <div style={{ textAlign:"center", minWidth:90 }}>
              <div style={{ fontSize:32, fontWeight:900, color: overallRate>=80?C.green:overallRate>=50?C.amber:C.red }}>{overallRate}%</div>
              <div style={{ fontSize:11, color:C.muted }}>national rate</div>
            </div>
          </div>

          {/* Overall bar */}
          <div style={{ height:10, background:"#1e293b", borderRadius:5, overflow:"hidden", marginBottom:18 }}>
            <div style={{ height:"100%", width:`${overallRate}%`, background:`linear-gradient(90deg,${C.red},${C.amber},${C.green})`, transition:"width 1s ease" }}/>
          </div>

          {/* Per-company rows */}
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {MOCK_COMPANIES.map(co => {
              const cs = contractStatus(co);
              const flags = autoRedFlags(co);
              const missing = (co.registeredEmployees||0) - (co.contractsUploaded||0);
              return (
                <div key={co.id} style={{ background:"#0a1020", borderRadius:10, padding:"12px 16px", border:`1px solid ${cs.border}` }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <span style={{ fontSize:14 }}>{cs.icon}</span>
                      <div>
                        <span style={{ fontWeight:800, fontSize:14 }}>{co.name}</span>
                        <span style={{ marginLeft:8, fontSize:11, color:C.muted }}>{co.sector} · {co.size}</span>
                      </div>
                    </div>
                    <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                      <span style={{ fontSize:12, color:C.muted }}>{co.contractsUploaded}/{co.registeredEmployees} employees</span>
                      <span style={{ fontWeight:900, fontSize:16, color:cs.color }}>{co.contractUploadRate}%</span>
                      <span style={{ ...S.pill(cs.color), fontSize:10 }}>{cs.level}</span>
                    </div>
                  </div>
                  <div style={{ height:6, background:"#1e293b", borderRadius:3, overflow:"hidden", marginBottom:8 }}>
                    <div style={{ height:"100%", width:`${co.contractUploadRate}%`, background:cs.color, transition:"width 0.6s" }}/>
                  </div>
                  {flags.length > 0 && (
                    <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
                      {flags.map((f,i) => (
                        <div key={i} style={{ fontSize:11, color:f.severity==="CRITICAL"?"#f87171":C.amber, display:"flex", alignItems:"center", gap:6 }}>
                          <span>{f.severity==="CRITICAL"?"🔴":"⚠️"}</span>
                          <span>{f.msg}</span>
                        </div>
                      ))}
                      {missing > 0 && (
                        <div style={{ marginTop:6, display:"flex", gap:8 }}>
                          <button style={{ ...S.btnDanger, padding:"5px 12px", fontSize:11 }}>Issue Mandate to Upload</button>
                          <button style={{ ...S.btnGhost, padding:"5px 12px", fontSize:11 }}>Schedule Inspection</button>
                          {co.contractUploadRate < 30 && <button style={{ ...S.btnDanger, padding:"5px 12px", fontSize:11 }} onClick={()=>{ setIssueFineData(d=>({...d,company:co.name,violation:"Contract Upload Non-Compliance"})); setNewFineModal(true); }}>Issue Fine</button>}
                        </div>
                      )}
                    </div>
                  )}
                  {co.lastContractUpload && <div style={{ fontSize:11, color:C.muted, marginTop:4 }}>Last upload: {co.lastContractUpload}</div>}
                  {!co.lastContractUpload && <div style={{ fontSize:11, color:"#f87171", marginTop:4, fontWeight:700 }}>⛔ Never uploaded a contract</div>}
                </div>
              );
            })}
          </div>
        </div>

        <h3 style={{ fontSize:14, fontWeight:800, color:"#f87171", marginBottom:12 }}>🔴 Flagged for Investigation</h3>
        {violations.map(co=>{
          const score=complianceScore(co.answers);
          return (
            <div key={co.id} style={{ ...S.card, borderColor:"rgba(239,68,68,0.22)", marginBottom:14 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
                <div>
                  <div style={{ fontWeight:900, fontSize:16, marginBottom:4 }}>{co.name}</div>
                  <div style={{ display:"flex", gap:8 }}><span style={S.tag(co.sector)}>{co.sector}</span><span style={{ fontSize:12, color:C.muted }}>👥 {co.size} · 💬 {co.reviews}</span></div>
                </div>
                <div style={{ fontSize:32, fontWeight:900, color:C.red, lineHeight:1 }}>{score}%</div>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:8, marginBottom:12 }}>
                {REVIEW_CATEGORIES.filter(cat=>{ const [y,n]=co.answers[cat.id]; return y/(y+n)<0.4; }).map(cat=>{
                  const [yes,no]=co.answers[cat.id];
                  return <div key={cat.id} style={{ background:"rgba(239,68,68,0.05)", borderRadius:8, padding:"9px 12px" }}><div style={{ fontSize:12, fontWeight:700, color:"#f87171", marginBottom:5 }}>{cat.icon} {cat.label}</div><YesNoBar yes={yes} no={no}/></div>;
                })}
              </div>
              <div style={{ background:"#0a1020", borderRadius:8, padding:"9px 12px", marginBottom:12, fontSize:12 }}>
                <div style={{ fontWeight:700, marginBottom:6, color:C.muted, textTransform:"uppercase", letterSpacing:0.8, fontSize:11 }}>Salary Data (Ministry Only)</div>
                <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>{Object.entries(co.salaryData).map(([r,n])=><span key={r}>{r}: <strong>{n}</strong></span>)}</div>
              </div>
              <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                <button style={{ ...S.btnDanger, padding:"7px 14px", fontSize:12 }}>Open Investigation</button>
                <button style={{ ...S.btnGhost, padding:"7px 14px", fontSize:12 }}>Contract Audit</button>
                <button style={{ ...S.btnGhost, padding:"7px 14px", fontSize:12 }} onClick={()=>{ setIssueFineData(d=>({...d,company:co.name})); setNewFineModal(true); }}>Issue Fine</button>
                <button style={{ ...S.btnGhost, padding:"7px 14px", fontSize:12 }}>View Contracts</button>
              </div>
            </div>
          );
        })}
        <h3 style={{ fontSize:14, fontWeight:800, color:C.amber, marginBottom:12, marginTop:24 }}>⚠️ At Risk</h3>
        {atRisk.map(co=>(
          <div key={co.id} style={{ ...S.card, borderColor:"rgba(245,158,11,0.18)", marginBottom:10, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div><div style={{ fontWeight:700 }}>{co.name}</div><div style={{ fontSize:12, color:C.muted }}>{co.sector} · {co.reviews} reviews · {complianceScore(co.answers)}%</div></div>
            <button style={{ ...S.btnGhost, padding:"6px 14px", fontSize:12 }}>Schedule Audit</button>
          </div>
        ))}
      </div>
    );
  };

  const FineTrackerView = () => {
    const totalUnpaid  = fines.filter(f=>f.status==="Unpaid").reduce((s,f)=>s+f.amount,0);
    const totalPaid    = fines.filter(f=>f.status==="Paid").reduce((s,f)=>s+f.amount,0);
    const totalDisp    = fines.filter(f=>f.status==="Disputed").reduce((s,f)=>s+f.amount,0);
    const statusStyle  = { Unpaid:[C.red,"rgba(239,68,68,0.12)","rgba(239,68,68,0.3)"], Paid:[C.green,"rgba(16,185,129,0.12)","rgba(16,185,129,0.3)"], Disputed:[C.amber,"rgba(245,158,11,0.12)","rgba(245,158,11,0.3)"] };
    return (
      <div style={S.section}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:22 }}>
          <div><h2 style={{ fontSize:22, fontWeight:900, marginBottom:4 }}>Fine & Penalty Tracker</h2><p style={{ fontSize:13, color:C.muted }}>All fines issued to non-compliant companies</p></div>
          <button style={{ ...S.btnDanger, fontSize:13 }} onClick={()=>setNewFineModal(true)}>+ Issue Fine</button>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(175px,1fr))", gap:14, marginBottom:24 }}>
          {[[`${totalUnpaid.toLocaleString()} JD`,"Outstanding","💰",C.red],[`${totalPaid.toLocaleString()} JD`,"Collected","✅",C.green],[`${totalDisp.toLocaleString()} JD`,"Disputed","⚠️",C.amber],[fines.length,"Total Cases","📋",C.accent]].map(([v,l,icon,color])=>(
            <div key={l} style={{ ...S.card, textAlign:"center" }}>
              <div style={{ fontSize:18, marginBottom:3 }}>{icon}</div>
              <div style={{ fontSize:20, fontWeight:900, color, marginBottom:2 }}>{v}</div>
              <div style={{ fontSize:11, color:C.muted }}>{l}</div>
            </div>
          ))}
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {fines.map(fine=>{
            const [col,bg,brd]=statusStyle[fine.status];
            return (
              <div key={fine.id} style={{ ...S.card, borderLeft:`3px solid ${col}` }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:10 }}>
                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:6 }}>
                      <span style={{ fontWeight:900, fontSize:15 }}>{fine.company}</span>
                      <span style={{ background:bg, color:col, border:`1px solid ${brd}`, fontSize:11, fontWeight:800, padding:"2px 9px", borderRadius:12 }}>{fine.status}</span>
                    </div>
                    <div style={{ fontSize:13, color:C.muted, marginBottom:6 }}>Violation: <span style={{ color:C.text }}>{fine.violation}</span></div>
                    <div style={{ display:"flex", gap:16, fontSize:12, color:C.muted, flexWrap:"wrap" }}>
                      <span>📋 {fine.caseRef}</span><span>📅 Issued: {fine.issued}</span><span style={{ color:fine.status==="Unpaid"?"#f87171":C.muted }}>⏰ Due: {fine.due}</span>
                    </div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div style={{ fontSize:26, fontWeight:900, color:col }}>{fine.amount.toLocaleString()}</div>
                    <div style={{ fontSize:11, color:C.muted }}>{fine.currency}</div>
                    <div style={{ display:"flex", gap:6, marginTop:8, justifyContent:"flex-end" }}>
                      {fine.status==="Unpaid" && <button style={{ ...S.btnSuccess, padding:"5px 12px", fontSize:11 }} onClick={()=>setFines(fs=>fs.map(f=>f.id===fine.id?{...f,status:"Paid"}:f))}>Mark Paid</button>}
                      {fine.status==="Disputed" && <button style={{ ...S.btnDanger, padding:"5px 12px", fontSize:11 }}>Review</button>}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const NotifPanel = () => (
    <div style={{ position:"fixed", top:66, right:20, width:380, maxHeight:520, overflowY:"auto", background:C.surface, border:`1px solid ${C.border}`, borderRadius:14, zIndex:300, boxShadow:"0 20px 60px rgba(0,0,0,0.5)" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"14px 18px", borderBottom:`1px solid ${C.border}` }}>
        <span style={{ fontWeight:800, fontSize:14 }}>🔔 Notifications</span>
        <button style={{ fontSize:12, color:"#60a5fa", background:"none", border:"none", cursor:"pointer", fontWeight:700 }} onClick={()=>setNotifications(n=>n.map(x=>({...x,read:true})))}>Mark all read</button>
      </div>
      {notifications.map(n=>{
        const colors={critical:C.red,warning:C.amber,info:C.accent,success:C.green};
        const col=colors[n.type];
        return (
          <div key={n.id} style={{ padding:"12px 18px", borderBottom:`1px solid ${C.border}`, background:n.read?"transparent":"rgba(59,130,246,0.04)", cursor:"pointer" }} onClick={()=>setNotifications(ns=>ns.map(x=>x.id===n.id?{...x,read:true}:x))}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
              <span style={{ fontSize:11, fontWeight:800, color:col, textTransform:"uppercase" }}>{n.type}</span>
              <span style={{ fontSize:11, color:C.muted }}>{n.time}</span>
            </div>
            <div style={{ fontSize:12, fontWeight:700, marginBottom:2 }}>{n.company}</div>
            <div style={{ fontSize:12, color:C.muted, lineHeight:1.5, marginBottom:5 }}>{n.message}</div>
            <span style={{ fontSize:11, color:col, fontWeight:700, background:`${col}15`, padding:"2px 8px", borderRadius:8 }}>{n.action} →</span>
            {!n.read && <span style={{ float:"right", width:7, height:7, background:C.accent, borderRadius:"50%", display:"inline-block", marginTop:3 }}/>}
          </div>
        );
      })}
    </div>
  );

  // ─── RENDER ────────────────────────────────────────────────────────────────

  return (
    <div style={S.app}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet"/>

      {/* Navbars */}
      {portal==="public"   && <PublicNav/>}
      {portal==="employee" && <PortalNav type="employee" items={[["employee_dashboard","My Jobs"],["contract_view","My Contracts"],["review","Submit Review"],["companies","Companies"],["vacancies","Job Board"],["rights","Rights"]]}/>}
      {portal==="company"  && <PortalNav type="company"  items={[["company_dashboard","Dashboard"],["company_score","Compliance Report"],["company_env","Work Environment"],["company_upload","Upload Contract"],["company_vacancies","Vacancies"]]}/>}
      {portal==="ministry" && <PortalNav type="ministry" items={[["ministry_dashboard","Dashboard"],["fine_tracker","Fine Tracker"],["companies","Companies"],["stats","Statistics"]]}/>}

      {/* Modals */}
      {authModal==="employee"    && <EmployeeAuthModal/>}
      {authModal==="company"     && <CompanyAuthModal/>}
      {authModal==="company_reg" && <CompanyRegModal/>}
      {authModal==="ministry"    && <MinistryAuthModal/>}
      {emailModal                && <EmailModal/>}
      {newFineModal              && <IssueFineModal/>}
      {showNotif && portal==="ministry" && <NotifPanel/>}

      {/* Views */}
      <div onClick={()=>setShowNotif(false)}>
        {view==="home"               && <HomeView/>}
        {view==="companies"          && <CompaniesView/>}
        {view==="company_detail"     && <CompanyDetailView/>}
        {view==="vacancies"          && <VacanciesView/>}
        {view==="stats"              && <StatsView/>}
        {view==="rights"             && <RightsView/>}
        {view==="review"             && <ReviewView/>}
        {view==="employee_dashboard" && <EmployeeDashboard/>}
        {view==="contract_view"      && <ContractView/>}
        {view==="company_dashboard"  && <CompanyDashboard/>}
        {view==="company_score"      && <CompanyScoreView/>}
        {view==="company_env"        && <CompanyEnvView/>}
        {view==="company_upload"     && <CompanyUploadView/>}
        {view==="company_vacancies"  && <CompanyVacanciesView/>}
        {view==="ministry_dashboard" && <MinistryDashboard/>}
        {view==="fine_tracker"       && <FineTrackerView/>}
      </div>

      {/* Hidden ministry button */}
      <div style={{ position:"fixed", bottom:18, right:18, zIndex:50 }}>
        <button onClick={e=>{ e.stopPropagation(); setAuthModal("ministry"); }} style={{ background:"rgba(245,158,11,0.06)", border:"1px solid rgba(245,158,11,0.15)", color:"rgba(245,158,11,0.4)", padding:"5px 12px", borderRadius:8, fontSize:11, cursor:"pointer", fontWeight:700 }}>⚖️ Ministry</button>
      </div>
    </div>
  );
}
