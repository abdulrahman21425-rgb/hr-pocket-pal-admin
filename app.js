import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPA_URL = 'https://kvhedietwmmoegukdcvx.supabase.co';
const SUPA_KEY = 'sb_publishable_TJYQ2OslXpuPq1riiXOoFA_DbQZTdFL';
const sb = createClient(SUPA_URL, SUPA_KEY);

// ---------- i18n ----------
let LANG = localStorage.getItem('hrpp_lang') || 'ar';
const S = {
  brand: ['HR Pocket Pal — الإدارة', 'HR Pocket Pal — Admin'],
  signinSub: ['لوحة تحكم صاحب العمل', 'Owner control panel'],
  email: ['البريد الإلكتروني', 'Email'],
  password: ['كلمة المرور', 'Password'],
  signin: ['تسجيل الدخول', 'Sign in'],
  signingin: ['جاري الدخول…', 'Signing in…'],
  signout: ['خروج', 'Sign out'],
  adminOnly: ['هذه الصفحة لصاحب العمل فقط.', 'This page is for the owner only.'],
  wrongCreds: ['بيانات الدخول غير صحيحة.', 'Wrong email or password.'],
  employees: ['الموظفون', 'Employees'],
  approvals: ['الموافقات', 'Approvals'],
  addEmployee: ['+ إضافة موظف', '+ Add employee'],
  loading: ['جاري التحميل…', 'Loading…'],
  inToday: ['حاضر اليوم', 'In today'],
  outToday: ['انصرف اليوم', 'Left today'],
  noPunch: ['لا بصمة اليوم', 'No punch today'],
  lastSeen: ['آخر ظهور', 'Last seen'],
  phoneLinked: ['هاتف مرتبط', 'Phone linked'],
  role: ['الدور', 'Role'],
  resetPw: ['كلمة مرور مؤقتة', 'Temp password'],
  disable: ['تعطيل', 'Disable'],
  enable: ['تفعيل', 'Enable'],
  disabled: ['معطّل', 'Disabled'],
  confirmDisable: ['تعطيل هذا الموظف؟ لن يستطيع الدخول حتى تعيد تفعيله.', 'Disable this employee? They cannot sign in until you enable them again.'],
  confirm: ['تأكيد', 'Confirm'],
  cancel: ['إلغاء', 'Cancel'],
  save: ['حفظ', 'Save'],
  close: ['إغلاق', 'Close'],
  roleFor: ['دور', 'Role for'],
  fullName: ['الاسم الكامل', 'Full name'],
  roleSel: ['الدور', 'Role'],
  manager: ['المدير المباشر (اختياري)', 'Direct manager (optional)'],
  empCode: ['الرقم الوظيفي (اختياري)', 'Employee ID (optional)'],
  none: ['بدون', 'None'],
  create: ['إنشاء الحساب', 'Create account'],
  tempPwTitle: ['كلمة المرور المؤقتة — تظهر مرة واحدة فقط. انسخها وسلّمها للموظف.', 'Temporary password — shown once. Copy it and give it to the employee.'],
  copy: ['نسخ', 'Copy'],
  copied: ['تم النسخ', 'Copied'],
  r_employee: ['موظف', 'Employee'],
  r_manager: ['مدير', 'Manager'],
  r_hr: ['المدير التنفيذي', 'CEO'],
  r_admin: ['المالك', 'Owner'],
  reqTitle: ['طلبات الإجازة والإضافي والسلف', 'Leave, overtime and loan requests'],
  corrTitle: ['تصحيحات الحضور', 'Attendance corrections'],
  pwTitle: ['طلبات كلمة المرور', 'Password requests'],
  nothing: ['لا يوجد شيء بانتظارك.', 'Nothing waiting.'],
  approve: ['موافقة', 'Approve'],
  reject: ['رفض', 'Reject'],
  issuePw: ['إصدار كلمة مؤقتة', 'Issue temp password'],
  leavingAt: ['انصراف', 'leaving at'],
  amount: ['المبلغ', 'Amount'],
  from: ['من', 'From'],
  to: ['إلى', 'to'],
  reason: ['السبب', 'Reason'],
  note: ['ملاحظة', 'Note'],
  t_leave: ['إجازة', 'Leave'],
  t_overtime: ['عمل إضافي', 'Overtime'],
  t_advance: ['سلفة', 'Advance'],
  t_loan: ['سلفة', 'Loan'],
  t_excuse: ['إذن', 'Excuse'],
  t_correction: ['تصحيح حضور', 'Correction'],
  t_other: ['طلب', 'Request'],
  waitingStep: ['بانتظار', 'Waiting for'],
  done: ['تم', 'Done'],
  errGeneric: ['حدث خطأ. حاول مرة أخرى.', 'Something went wrong. Try again.'],
  notLiveYet: ['هذه الميزة تحتاج تفعيل قاعدة البيانات (migration) أولاً.', 'This needs the database migration first.'],
  approved: ['تمت الموافقة', 'Approved'],
  rejected: ['مرفوض', 'Rejected'],
  announcements: ['الإعلانات', 'Announcements'],
  payslips: ['الرواتب', 'Payslips'],
  workplaces: ['المواقع والوردية', 'Workplaces & shift'],
  reports: ['التقارير', 'Reports'],
  log: ['السجل', 'Log'],
  annAdd: ['+ إعلان جديد', '+ New announcement'],
  annTitleAr: ['العنوان (عربي)', 'Title (Arabic)'],
  annBodyAr: ['النص (عربي)', 'Body (Arabic)'],
  annTitleEn: ['العنوان (إنجليزي)', 'Title (English)'],
  annBodyEn: ['النص (إنجليزي)', 'Body (English)'],
  publish: ['نشر', 'Publish'],
  deleteIt: ['حذف', 'Delete'],
  confirmDelete: ['حذف هذا العنصر؟', 'Delete this item?'],
  month: ['الشهر', 'Month'],
  psAdd: ['+ قسيمة راتب', '+ Payslip'],
  employee: ['الموظف', 'Employee'],
  basic: ['الأساسي', 'Basic'],
  allowances: ['البدلات', 'Allowances'],
  insurance: ['التأمينات', 'Insurance'],
  tax: ['الضرائب', 'Tax'],
  net: ['الصافي', 'Net'],
  wpAdd: ['+ موقع عمل', '+ Workplace'],
  wpName: ['اسم الموقع', 'Place name'],
  lat: ['خط العرض', 'Latitude'],
  lon: ['خط الطول', 'Longitude'],
  radius: ['نصف القطر (متر)', 'Radius (m)'],
  shiftTitle: ['مواعيد الوردية', 'Shift times'],
  shiftStart: ['بداية الوردية', 'Shift start'],
  shiftEnd: ['نهاية الوردية', 'Shift end'],
  saved: ['تم الحفظ', 'Saved'],
  from2: ['من تاريخ', 'From date'],
  to2: ['إلى تاريخ', 'To date'],
  run: ['عرض', 'Run'],
  csv: ['تنزيل CSV', 'Download CSV'],
  attTable: ['الحضور', 'Attendance'],
  day: ['اليوم', 'Day'],
  inCol: ['حضور', 'In'],
  outCol: ['انصراف', 'Out'],
  reqCsv: ['تقرير الطلبات CSV', 'Requests CSV'],
  actTitle: ['سجل النشاط', 'Activity log'],
  probTitle: ['بلاغات المشاكل', 'Problem reports'],
  closeIt: ['إغلاق البلاغ', 'Close report'],
  closed: ['مغلق', 'Closed'],
  open: ['مفتوح', 'Open'],
};
const t = k => (S[k] || [k, k])[LANG === 'ar' ? 0 : 1];
const typeLabel = ty => t('t_' + ty) !== 't_' + ty && S['t_' + ty] ? t('t_' + ty) : t('t_other');
const roleLabel = r => t('r_' + r) || r;

function fmtDT(iso) {
  if (!iso) return '-';
  try { return new Date(iso).toLocaleString('en-GB', { timeZone: 'Africa/Cairo', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }); }
  catch (e) { return iso; }
}
const el = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- state ----------
let profile = null;

// ---------- shell ----------
function shell(inner, active) {
  el.innerHTML = `
  <div class="wrap">
    <div class="topbar">
      <div class="row">
        <div class="grow"><div class="brand">${t('brand')}</div><div class="muted small">${esc(profile?.full_name || '')} · ${roleLabel(profile?.role || '')}</div></div>
        <button class="langbtn" id="langBtn">${LANG === 'ar' ? 'English' : 'العربية'}</button>
        <button class="ghost" id="outBtn">${t('signout')}</button>
      </div>
      <div class="tabs">
        <a class="tab ${active === 'employees' ? 'on' : ''}" href="#/employees">${t('employees')}</a>
        <a class="tab ${active === 'approvals' ? 'on' : ''}" href="#/approvals">${t('approvals')}</a>
        <a class="tab ${active === 'announcements' ? 'on' : ''}" href="#/announcements">${t('announcements')}</a>
        <a class="tab ${active === 'payslips' ? 'on' : ''}" href="#/payslips">${t('payslips')}</a>
        <a class="tab ${active === 'workplaces' ? 'on' : ''}" href="#/workplaces">${t('workplaces')}</a>
        <a class="tab ${active === 'reports' ? 'on' : ''}" href="#/reports">${t('reports')}</a>
        <a class="tab ${active === 'log' ? 'on' : ''}" href="#/log">${t('log')}</a>
      </div>
    </div>
    <div id="body">${inner}</div>
  </div>`;
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('langBtn').onclick = () => { LANG = LANG === 'ar' ? 'en' : 'ar'; localStorage.setItem('hrpp_lang', LANG); route(); };
  document.getElementById('outBtn').onclick = async () => { await sb.auth.signOut(); location.hash = '#/login'; route(); };
}

function dialog(html) {
  const d = document.createElement('div');
  d.className = 'overlay';
  d.innerHTML = `<div class="dialog">${html}</div>`;
  d.addEventListener('click', e => { if (e.target === d) d.remove(); });
  document.body.appendChild(d);
  return d;
}
const errMsg = e => (e && (e.message || e.error_description)) || t('errGeneric');
const isMissingFn = e => /PGRST202|Could not find the function|404/i.test(errMsg(e));

// ---------- login ----------
function loginScreen() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr';
  el.innerHTML = `
  <div class="center"><div class="login-card">
    <div class="card">
      <div class="brand">${t('brand')}</div>
      <div class="muted" style="margin-bottom:14px">${t('signinSub')}</div>
      <label>${t('email')}</label><input id="em" type="email" dir="ltr" autocomplete="username">
      <label>${t('password')}</label><input id="pw" type="password" dir="ltr" autocomplete="current-password">
      <div id="lmsg"></div>
      <button class="primary" id="go" style="width:100%">${t('signin')}</button>
      <div style="text-align:center;margin-top:12px"><button class="langbtn" id="langBtn">${LANG === 'ar' ? 'English' : 'العربية'}</button></div>
    </div>
  </div></div>`;
  document.getElementById('langBtn').onclick = () => { LANG = LANG === 'ar' ? 'en' : 'ar'; localStorage.setItem('hrpp_lang', LANG); loginScreen(); };
  const go = async () => {
    const btn = document.getElementById('go');
    btn.disabled = true; btn.textContent = t('signingin');
    document.getElementById('lmsg').innerHTML = '';
    const email = document.getElementById('em').value.trim();
    const password = document.getElementById('pw').value;
    const { error } = await sb.auth.signInWithPassword({ email, password });
    if (error) {
      document.getElementById('lmsg').innerHTML = `<div class="msg err">${t('wrongCreds')}</div>`;
      btn.disabled = false; btn.textContent = t('signin');
      return;
    }
    location.hash = '#/employees';
    route();
  };
  document.getElementById('go').onclick = go;
  document.getElementById('pw').addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
}

// ---------- guards ----------
async function ensureProfile() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) return false;
  const { data, error } = await sb.from('profiles').select('id,full_name,role,company_id').eq('id', session.user.id).single();
  if (error || !data) return false;
  profile = data;
  if (profile.role !== 'admin') { await sb.auth.signOut(); profile = null; return 'not-admin'; }
  return true;
}

// ---------- employees ----------
async function employeesScreen() {
  shell(`<div class="row" style="margin:18px 0 10px"><h2 class="grow" style="margin:0">${t('employees')}</h2><button class="primary" id="addBtn">${t('addEmployee')}</button></div><div id="list"><span class="spin"></span> ${t('loading')}</div>`, 'employees');
  document.getElementById('addBtn').onclick = () => addDialog();
  const { data, error } = await sb.rpc('admin_employee_list');
  const list = document.getElementById('list');
  if (error) { list.innerHTML = `<div class="msg err">${esc(errMsg(error))}</div>`; return; }
  if (!data || !data.length) { list.innerHTML = `<div class="empty">${t('nothing')}</div>`; return; }
  const { data: bids } = await sb.rpc('admin_banned_ids');
  const bset = new Set(bids || []);
  data.forEach(o => { o.banned = bset.has(o.id); });
  list.innerHTML = data.map(o => {
    const st = o.today === 'in' ? ['#2e7d4f', t('inToday')] : o.today === 'out' ? ['#7a7261', t('outToday')] : ['#b8860b', t('noPunch')];
    return `<div class="card">
      <div class="row">
        <span class="dot" style="background:${st[0]}"></span>
        <div class="grow">
          <b>${esc(o.full_name)}</b> <span class="chip">${esc(o.emp_code || '')}</span> <span class="chip">${roleLabel(o.role)}</span>
          ${o.banned ? `<span class="chip bad">${t('disabled')}</span>` : ''}
          <div class="muted small">${st[1]} · ${t('lastSeen')}: ${fmtDT(o.last_seen)} · v${esc(o.app_version || '-')} ${o.phone_bound ? '· ' + t('phoneLinked') : ''}</div>
        </div>
      </div>
      <div class="btns">
        <button class="ghost" data-act="role" data-id="${o.id}" data-name="${esc(o.full_name)}" data-role="${o.role}">${t('role')}</button>
        <button class="ghost" data-act="pw" data-id="${o.id}" data-name="${esc(o.full_name)}">${t('resetPw')}</button>
        ${o.id !== profile.id ? `<button class="${o.banned ? 'ghost' : 'danger'}" data-act="ban" data-id="${o.id}" data-name="${esc(o.full_name)}" data-banned="${o.banned ? 1 : 0}">${o.banned ? t('enable') : t('disable')}</button>` : ''}
      </div>
    </div>`;
  }).join('');
  list.querySelectorAll('button[data-act]').forEach(b => b.onclick = () => {
    const { act, id, name, role, banned } = b.dataset;
    if (act === 'role') roleDialog(id, name, role);
    if (act === 'pw') resetPw(id, name);
    if (act === 'ban') banConfirm(id, name, banned === '1');
  });
}

function roleDialog(id, name, current) {
  const d = dialog(`<h3>${t('roleFor')} ${esc(name)}</h3>
    <div id="rmsg"></div>
    ${['employee', 'manager', 'hr', 'admin'].map(r => `<button class="ghost" style="width:100%;margin-bottom:8px" data-r="${r}">${roleLabel(r)} ${r === current ? '✓' : ''}</button>`).join('')}
    <div class="btns"><button class="ghost" id="cx">${t('cancel')}</button></div>`);
  d.querySelector('#cx').onclick = () => d.remove();
  d.querySelectorAll('button[data-r]').forEach(b => b.onclick = async () => {
    b.disabled = true;
    const { error } = await sb.rpc('admin_set_role', { p_user: id, p_role: b.dataset.r });
    if (error) { d.querySelector('#rmsg').innerHTML = `<div class="msg err">${esc(isMissingFn(error) ? t('notLiveYet') : errMsg(error))}</div>`; b.disabled = false; return; }
    d.remove(); employeesScreen();
  });
}

function showPwOnce(pw) {
  const d = dialog(`<h3>${t('tempPwTitle')}</h3>
    <div class="pwbox" id="pwv">${esc(pw)}</div>
    <div class="btns"><button class="primary" id="cp">${t('copy')}</button><button class="ghost" id="cx">${t('close')}</button></div>`);
  d.querySelector('#cp').onclick = async ev => { try { await navigator.clipboard.writeText(pw); ev.target.textContent = t('copied'); } catch (e) { } };
  d.querySelector('#cx').onclick = () => d.remove();
}

async function resetPw(id, name) {
  const d = dialog(`<h3>${t('resetPw')} — ${esc(name)}</h3><div id="m"><span class="spin"></span></div>`);
  const { data, error } = await sb.rpc('admin_reset_password', { p_user: id });
  if (error) { d.querySelector('#m').innerHTML = `<div class="msg err">${esc(isMissingFn(error) ? t('notLiveYet') : errMsg(error))}</div><div class="btns"><button class="ghost" onclick="this.closest('.overlay').remove()">${t('close')}</button></div>`; return; }
  d.remove();
  await sb.rpc('resolve_password_requests', { p_user: id });
  showPwOnce(data);
}

function banConfirm(id, name, isBanned) {
  if (!isBanned && !confirm(t('confirmDisable'))) return;
  (async () => {
    const { error } = await sb.rpc('admin_set_active', { p_user: id, p_active: isBanned });
    if (error) { alert(isMissingFn(error) ? t('notLiveYet') : errMsg(error)); return; }
    employeesScreen();
  })();
}

async function addDialog() {
  const { data: emps } = await sb.rpc('admin_employee_list');
  const d = dialog(`<h3>${t('addEmployee')}</h3>
    <div id="amsg"></div>
    <label>${t('fullName')}</label><input id="an">
    <label>${t('email')}</label><input id="ae" type="email" dir="ltr">
    <label>${t('roleSel')}</label><select id="ar">
      <option value="employee">${roleLabel('employee')}</option>
      <option value="manager">${roleLabel('manager')}</option>
      <option value="hr">${roleLabel('hr')}</option>
      <option value="admin">${roleLabel('admin')}</option>
    </select>
    <label>${t('manager')}</label><select id="amg"><option value="">${t('none')}</option>
      ${(emps || []).map(o => `<option value="${o.id}">${esc(o.full_name)}</option>`).join('')}
    </select>
    <label>${t('empCode')}</label><input id="ac" dir="ltr">
    <div class="btns"><button class="primary" id="mk">${t('create')}</button><button class="ghost" id="cx">${t('cancel')}</button></div>`);
  d.querySelector('#cx').onclick = () => d.remove();
  d.querySelector('#mk').onclick = async () => {
    const btn = d.querySelector('#mk'); btn.disabled = true;
    const p = {
      p_full_name: d.querySelector('#an').value.trim(),
      p_email: d.querySelector('#ae').value.trim(),
      p_role: d.querySelector('#ar').value,
      p_manager: d.querySelector('#amg').value || null,
      p_emp_code: d.querySelector('#ac').value.trim() || null,
    };
    const { data, error } = await sb.rpc('admin_create_employee', p);
    if (error) { d.querySelector('#amsg').innerHTML = `<div class="msg err">${esc(isMissingFn(error) ? t('notLiveYet') : errMsg(error))}</div>`; btn.disabled = false; return; }
    d.remove();
    showPwOnce(data);
    employeesScreen();
  };
}

// ---------- approvals ----------
async function approvalsScreen() {
  shell(`
    <h2>${t('reqTitle')}</h2><div id="reqs"><span class="spin"></span> ${t('loading')}</div>
    <h2>${t('corrTitle')}</h2><div id="corrs"><span class="spin"></span> ${t('loading')}</div>
    <h2>${t('pwTitle')}</h2><div id="pws"><span class="spin"></span> ${t('loading')}</div>`, 'approvals');
  loadReqs(); loadCorrs(); loadPws();
}

async function loadReqs() {
  const box = document.getElementById('reqs');
  const { data, error } = await sb.from('requests')
    .select('id,type,note,created_at,current_step,employee_id,request_steps(step,approver_role,decision),profiles!requests_employee_id_fkey(full_name)')
    .eq('status', 'pending').order('created_at');
  if (error) { box.innerHTML = `<div class="msg err">${esc(errMsg(error))}</div>`; return; }
  if (!data.length) { box.innerHTML = `<div class="empty">${t('nothing')}</div>`; return; }
  box.innerHTML = data.map(r => {
    const step = (r.request_steps || []).find(s => s.step === r.current_step);
    return `<div class="card">
      <div class="row"><div class="grow">
        <b>${esc(r.profiles?.full_name || '')}</b> · ${typeLabel(r.type)} <span class="chip wait">${t('waitingStep')} ${step ? roleLabel(step.approver_role) : ''}</span>
        <div class="muted small">${fmtDT(r.created_at)}${r.note ? ' · ' + esc(r.note) : ''}</div>
      </div></div>
      <div class="det" id="det-${r.id}"><a href="javascript:void 0" class="link" data-det="${r.id}">${t('note')} / ${t('amount')}…</a></div>
      <div class="btns">
        <button class="primary" data-ap="${r.id}" data-dec="approved">${t('approve')}</button>
        <button class="danger" data-ap="${r.id}" data-dec="rejected">${t('reject')}</button>
      </div>
    </div>`;
  }).join('');
  box.querySelectorAll('[data-det]').forEach(a => a.onclick = () => showDetails(a.dataset.det, a.parentElement));
  box.querySelectorAll('[data-ap]').forEach(b => b.onclick = async () => {
    b.disabled = true;
    const { error } = await sb.rpc('approve_step', { p_request: b.dataset.ap, p_decision: b.dataset.dec });
    if (error) { alert(errMsg(error)); b.disabled = false; return; }
    loadReqs();
  });
}

async function showDetails(id, holder) {
  holder.innerHTML = `<span class="spin"></span>`;
  const { data, error } = await sb.from('request_details').select('amount,start_date,end_date,reason,attachment_path').eq('request_id', id).maybeSingle();
  if (error) { holder.innerHTML = `<div class="msg err">${esc(errMsg(error))}</div>`; return; }
  if (!data) { holder.innerHTML = `<span class="muted small">-</span>`; return; }
  holder.innerHTML = [
    data.amount != null ? `${t('amount')}: <b>${data.amount} EGP</b>` : '',
    data.start_date ? `${t('from')} ${esc(String(data.start_date).slice(0, 10))} ${t('to')} ${esc(String(data.end_date || '').slice(0, 10))}` : '',
    data.reason ? `${t('reason')}: ${esc(data.reason)}` : '',
  ].filter(Boolean).join('<br>') || '<span class="muted small">-</span>';
}

async function loadCorrs() {
  const box = document.getElementById('corrs');
  const { data, error } = await sb.from('attendance_corrections')
    .select('id,day,requested_out,reason,employee_id,profiles!attendance_corrections_employee_id_fkey(full_name)')
    .eq('status', 'pending').order('requested_at');
  if (error) { box.innerHTML = `<div class="msg err">${esc(errMsg(error))}</div>`; return; }
  if (!data.length) { box.innerHTML = `<div class="empty">${t('nothing')}</div>`; return; }
  box.innerHTML = data.map(o => `<div class="card">
    <b>${esc(o.profiles?.full_name || '')}</b>
    <div class="muted small">${esc(o.day)} · ${t('leavingAt')} ${esc(String(o.requested_out || '').slice(11, 16))}${o.reason ? ' · ' + esc(o.reason) : ''}</div>
    <div class="btns">
      <button class="primary" data-co="${o.id}" data-dec="approve">${t('approve')}</button>
      <button class="danger" data-co="${o.id}" data-dec="reject">${t('reject')}</button>
    </div>
  </div>`).join('');
  box.querySelectorAll('[data-co]').forEach(b => b.onclick = async () => {
    b.disabled = true;
    const { error } = await sb.rpc('decide_correction', { p_id: b.dataset.co, p_decision: b.dataset.dec });
    if (error) { alert(errMsg(error)); b.disabled = false; return; }
    loadCorrs();
  });
}

async function loadPws() {
  const box = document.getElementById('pws');
  const { data, error } = await sb.from('password_requests')
    .select('employee_id,requested_at,profiles(full_name)')
    .is('handled_at', null).order('requested_at', { ascending: false });
  if (error) { box.innerHTML = `<div class="msg err">${esc(errMsg(error))}</div>`; return; }
  if (!data.length) { box.innerHTML = `<div class="empty">${t('nothing')}</div>`; return; }
  box.innerHTML = data.map(o => `<div class="card">
    <div class="row"><div class="grow"><b>${esc(o.profiles?.full_name || '')}</b><div class="muted small">${fmtDT(o.requested_at)}</div></div>
    <button class="primary" data-pw="${o.employee_id}" data-name="${esc(o.profiles?.full_name || '')}">${t('issuePw')}</button></div>
  </div>`).join('');
  box.querySelectorAll('[data-pw]').forEach(b => b.onclick = async () => {
    b.disabled = true;
    const { data: pw, error } = await sb.rpc('admin_reset_password', { p_user: b.dataset.pw });
    if (error) { alert(isMissingFn(error) ? t('notLiveYet') : errMsg(error)); b.disabled = false; return; }
    await sb.rpc('resolve_password_requests', { p_user: b.dataset.pw });
    showPwOnce(pw);
    loadPws();
  });
}


// ---------- announcements ----------
async function announcementsScreen() {
  shell(`<div class="row" style="margin:18px 0 10px"><h2 class="grow" style="margin:0">${t('announcements')}</h2><button class="primary" id="addBtn">${t('annAdd')}</button></div><div id="list"><span class="spin"></span> ${t('loading')}</div>`, 'announcements');
  document.getElementById('addBtn').onclick = () => annDialog();
  const { data, error } = await sb.from('announcements').select('id,title_ar,title_en,body_ar,body_en,created_at').order('created_at', { ascending: false }).limit(100);
  const list = document.getElementById('list');
  if (error) { list.innerHTML = `<div class="msg err">${esc(errMsg(error))}</div>`; return; }
  if (!data.length) { list.innerHTML = `<div class="empty">${t('nothing')}</div>`; return; }
  list.innerHTML = data.map(o => `<div class="card">
    <div class="row"><div class="grow">
      <b>${esc(LANG === 'ar' ? (o.title_ar || o.title_en) : (o.title_en || o.title_ar))}</b>
      <div class="muted small">${fmtDT(o.created_at)}</div>
      <div style="margin-top:6px">${esc(LANG === 'ar' ? (o.body_ar || o.body_en) : (o.body_en || o.body_ar))}</div>
    </div></div>
    <div class="btns"><button class="danger" data-del="${o.id}">${t('deleteIt')}</button></div>
  </div>`).join('');
  list.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => {
    if (!confirm(t('confirmDelete'))) return;
    const { error } = await sb.from('announcements').delete().eq('id', b.dataset.del);
    if (error) { alert(errMsg(error)); return; }
    announcementsScreen();
  });
}

function annDialog() {
  const d = dialog(`<h3>${t('annAdd')}</h3><div id="amsg"></div>
    <label>${t('annTitleAr')}</label><input id="ta" dir="rtl">
    <label>${t('annBodyAr')}</label><textarea id="ba" rows="3" dir="rtl" style="width:100%"></textarea>
    <label>${t('annTitleEn')}</label><input id="te" dir="ltr">
    <label>${t('annBodyEn')}</label><textarea id="be" rows="3" dir="ltr" style="width:100%"></textarea>
    <div class="btns"><button class="primary" id="mk">${t('publish')}</button><button class="ghost" id="cx">${t('cancel')}</button></div>`);
  d.querySelector('#cx').onclick = () => d.remove();
  d.querySelector('#mk').onclick = async () => {
    const btn = d.querySelector('#mk'); btn.disabled = true;
    const row = {
      company_id: profile.company_id,
      title_ar: d.querySelector('#ta').value.trim() || d.querySelector('#te').value.trim(),
      body_ar: d.querySelector('#ba').value.trim() || d.querySelector('#be').value.trim(),
      title_en: d.querySelector('#te').value.trim() || d.querySelector('#ta').value.trim(),
      body_en: d.querySelector('#be').value.trim() || d.querySelector('#ba').value.trim(),
    };
    if (!row.title_ar || !row.body_ar) { btn.disabled = false; return; }
    const { error } = await sb.from('announcements').insert(row);
    if (error) { d.querySelector('#amsg').innerHTML = `<div class="msg err">${esc(errMsg(error))}</div>`; btn.disabled = false; return; }
    d.remove(); announcementsScreen();
  };
}

// ---------- payslips ----------
const monthNow = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit' }).format(new Date()).slice(0, 7);
async function payslipsScreen() {
  shell(`<div class="row" style="margin:18px 0 10px"><h2 class="grow" style="margin:0">${t('payslips')}</h2>
    <input type="month" id="mo" style="max-width:150px">
    <button class="primary" id="addBtn">${t('psAdd')}</button></div>
    <div id="list"><span class="spin"></span> ${t('loading')}</div>`, 'payslips');
  const mo = document.getElementById('mo');
  mo.value = monthNow();
  mo.onchange = () => loadPayslips(mo.value);
  document.getElementById('addBtn').onclick = () => psDialog();
  loadPayslips(mo.value);
}

async function loadPayslips(m) {
  const list = document.getElementById('list');
  list.innerHTML = `<span class="spin"></span> ${t('loading')}`;
  const { data, error } = await sb.from('payslips')
    .select('id,month,basic,allowances,insurance,tax,profiles!payslips_employee_id_fkey(full_name)')
    .gte('month', m + '-01').lt('month', nextMonth(m) + '-01').order('month', { ascending: false });
  if (error) { list.innerHTML = `<div class="msg err">${esc(errMsg(error))}</div>`; return; }
  if (!data.length) { list.innerHTML = `<div class="empty">${t('nothing')}</div>`; return; }
  list.innerHTML = data.map(o => {
    const net = (o.basic || 0) + (o.allowances || 0) - (o.insurance || 0) - (o.tax || 0);
    return `<div class="card"><div class="row"><div class="grow">
      <b>${esc(o.profiles?.full_name || '')}</b> <span class="chip">${esc(String(o.month).slice(0, 7))}</span>
      <div class="muted small">${t('basic')}: ${o.basic} · ${t('allowances')}: ${o.allowances || 0} · ${t('insurance')}: ${o.insurance || 0} · ${t('tax')}: ${o.tax || 0} · <b>${t('net')}: ${net} EGP</b></div>
    </div></div>
    <div class="btns"><button class="danger" data-del="${o.id}">${t('deleteIt')}</button></div></div>`;
  }).join('');
  list.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => {
    if (!confirm(t('confirmDelete'))) return;
    const { error } = await sb.from('payslips').delete().eq('id', b.dataset.del);
    if (error) { alert(errMsg(error)); return; }
    loadPayslips(document.getElementById('mo').value);
  });
}
function nextMonth(m) { let [y, mo] = m.split('-').map(Number); mo++; if (mo > 12) { mo = 1; y++; } return y + '-' + String(mo).padStart(2, '0'); }

async function psDialog() {
  const { data: emps } = await sb.rpc('admin_employee_list');
  const d = dialog(`<h3>${t('psAdd')}</h3><div id="amsg"></div>
    <label>${t('employee')}</label><select id="pe">${(emps || []).map(o => `<option value="${o.id}">${esc(o.full_name)}</option>`).join('')}</select>
    <label>${t('month')}</label><input type="month" id="pm" value="${monthNow()}">
    <label>${t('basic')}</label><input id="pb" type="number" min="0" step="0.01" dir="ltr">
    <label>${t('allowances')}</label><input id="pa" type="number" min="0" step="0.01" dir="ltr" value="0">
    <label>${t('insurance')}</label><input id="pi" type="number" min="0" step="0.01" dir="ltr" value="0">
    <label>${t('tax')}</label><input id="pt" type="number" min="0" step="0.01" dir="ltr" value="0">
    <div class="btns"><button class="primary" id="mk">${t('save')}</button><button class="ghost" id="cx">${t('cancel')}</button></div>`);
  d.querySelector('#cx').onclick = () => d.remove();
  d.querySelector('#mk').onclick = async () => {
    const btn = d.querySelector('#mk'); btn.disabled = true;
    const row = {
      employee_id: d.querySelector('#pe').value,
      month: d.querySelector('#pm').value + '-01',
      basic: parseFloat(d.querySelector('#pb').value) || 0,
      allowances: parseFloat(d.querySelector('#pa').value) || 0,
      insurance: parseFloat(d.querySelector('#pi').value) || 0,
      tax: parseFloat(d.querySelector('#pt').value) || 0,
    };
    if (!row.employee_id || !d.querySelector('#pm').value) { btn.disabled = false; return; }
    const { error } = await sb.from('payslips').insert(row);
    if (error) { d.querySelector('#amsg').innerHTML = `<div class="msg err">${esc(errMsg(error))}</div>`; btn.disabled = false; return; }
    d.remove(); document.getElementById('mo').value = d.querySelector('#pm') ? row.month.slice(0, 7) : monthNow(); loadPayslips(row.month.slice(0, 7));
  };
}

// ---------- workplaces & shift ----------
async function workplacesScreen() {
  shell(`<h2 style="margin:18px 0 10px">${t('shiftTitle')}</h2>
    <div class="card"><div class="row" style="gap:10px;flex-wrap:wrap">
      <label style="margin:0">${t('shiftStart')}</label><input type="time" id="ss" dir="ltr" style="max-width:120px">
      <label style="margin:0">${t('shiftEnd')}</label><input type="time" id="se" dir="ltr" style="max-width:120px">
      <button class="primary" id="sv">${t('save')}</button></div><div id="smsg"></div></div>
    <div class="row" style="margin:18px 0 10px"><h2 class="grow" style="margin:0">${t('workplaces')}</h2><button class="primary" id="addBtn">${t('wpAdd')}</button></div>
    <div id="list"><span class="spin"></span> ${t('loading')}</div>`, 'workplaces');
  document.getElementById('addBtn').onclick = () => wpDialog();
  const { data: cfg } = await sb.from('app_config').select('key,value').in('key', ['shift_start', 'shift_end']);
  (cfg || []).forEach(c => { if (c.key === 'shift_start') document.getElementById('ss').value = c.value; if (c.key === 'shift_end') document.getElementById('se').value = c.value; });
  document.getElementById('sv').onclick = async () => {
    const { error } = await sb.rpc('admin_set_shift', { p_start: document.getElementById('ss').value, p_end: document.getElementById('se').value });
    document.getElementById('smsg').innerHTML = error ? `<div class="msg err">${esc(errMsg(error))}</div>` : `<div class="msg ok">${t('saved')}</div>`;
  };
  const { data, error } = await sb.from('workplaces').select('id,name,lat,lon,radius_m').order('name');
  const list = document.getElementById('list');
  if (error) { list.innerHTML = `<div class="msg err">${esc(errMsg(error))}</div>`; return; }
  if (!data.length) { list.innerHTML = `<div class="empty">${t('nothing')}</div>`; return; }
  list.innerHTML = data.map(o => `<div class="card"><div class="row"><div class="grow">
    <b>${esc(o.name)}</b>
    <div class="muted small" dir="ltr">${o.lat}, ${o.lon} · ${o.radius_m}m</div>
  </div></div>
  <div class="btns"><button class="danger" data-del="${o.id}">${t('deleteIt')}</button></div></div>`).join('');
  list.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => {
    if (!confirm(t('confirmDelete'))) return;
    const { error } = await sb.from('workplaces').delete().eq('id', b.dataset.del);
    if (error) { alert(errMsg(error)); return; }
    workplacesScreen();
  });
}

function wpDialog() {
  const d = dialog(`<h3>${t('wpAdd')}</h3><div id="amsg"></div>
    <label>${t('wpName')}</label><input id="wn">
    <label>${t('lat')}</label><input id="wla" type="number" step="any" dir="ltr" placeholder="31.2">
    <label>${t('lon')}</label><input id="wlo" type="number" step="any" dir="ltr" placeholder="29.9">
    <label>${t('radius')}</label><input id="wr" type="number" min="10" dir="ltr" value="100">
    <div class="btns"><button class="primary" id="mk">${t('save')}</button><button class="ghost" id="cx">${t('cancel')}</button></div>`);
  d.querySelector('#cx').onclick = () => d.remove();
  d.querySelector('#mk').onclick = async () => {
    const btn = d.querySelector('#mk'); btn.disabled = true;
    const row = { company_id: profile.company_id, name: d.querySelector('#wn').value.trim(), lat: parseFloat(d.querySelector('#wla').value), lon: parseFloat(d.querySelector('#wlo').value), radius_m: parseInt(d.querySelector('#wr').value) || 100 };
    if (!row.name || isNaN(row.lat) || isNaN(row.lon)) { btn.disabled = false; return; }
    const { error } = await sb.from('workplaces').insert(row);
    if (error) { d.querySelector('#amsg').innerHTML = `<div class="msg err">${esc(errMsg(error))}</div>`; btn.disabled = false; return; }
    d.remove(); workplacesScreen();
  };
}

// ---------- reports ----------
function csvDownload(name, rows) {
  const csv = rows.map(r => r.map(c => `"${String(c ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n');
  const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click();
}
async function reportsScreen() {
  shell(`<h2 style="margin:18px 0 10px">${t('reports')}</h2>
    <div class="card"><div class="row" style="gap:10px;flex-wrap:wrap;align-items:center">
      <label style="margin:0">${t('from2')}</label><input type="date" id="df" dir="ltr">
      <label style="margin:0">${t('to2')}</label><input type="date" id="dt" dir="ltr">
      <button class="primary" id="run">${t('run')}</button>
      <button class="ghost" id="csvA">${t('csv')} — ${t('attTable')}</button>
      <button class="ghost" id="csvR">${t('reqCsv')}</button>
    </div></div>
    <div id="list" style="margin-top:14px"></div>`, 'reports');
  const df = document.getElementById('df'), dt = document.getElementById('dt');
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  df.value = today.slice(0, 8) + '01'; dt.value = today;
  let att = [];
  const run = async () => {
    const list = document.getElementById('list');
    list.innerHTML = `<span class="spin"></span> ${t('loading')}`;
    const { data, error } = await sb.from('attendance_punches')
      .select('employee_id,is_in,punched_at,profiles!attendance_punches_employee_id_fkey(full_name)')
      .gte('punched_at', df.value + 'T00:00:00+02:00').lte('punched_at', dt.value + 'T23:59:59+02:00').order('punched_at');
    if (error) { list.innerHTML = `<div class="msg err">${esc(errMsg(error))}</div>`; return; }
    const byDay = {};
    (data || []).forEach(p => {
      const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(p.punched_at));
      const k = p.profiles?.full_name + '|' + day;
      byDay[k] = byDay[k] || { name: p.profiles?.full_name, day, in: null, out: null };
      const tm = fmtDT(p.punched_at).slice(-5);
      if (p.is_in) { if (!byDay[k].in) byDay[k].in = tm; } else { byDay[k].out = tm; }
    });
    att = Object.values(byDay).sort((a, b) => a.day < b.day ? 1 : a.day > b.day ? -1 : (a.name < b.name ? -1 : 1));
    if (!att.length) { list.innerHTML = `<div class="empty">${t('nothing')}</div>`; return; }
    list.innerHTML = `<table style="width:100%;border-collapse:collapse;background:var(--card,#fff)"><thead><tr><th>${t('employee')}</th><th>${t('day')}</th><th>${t('inCol')}</th><th>${t('outCol')}</th></tr></thead><tbody>${att.map(r => `<tr><td>${esc(r.name)}</td><td dir="ltr">${r.day}</td><td dir="ltr">${r.in || '-'}</td><td dir="ltr">${r.out || '-'}</td></tr>`).join('')}</tbody></table>`;
  };
  document.getElementById('run').onclick = run;
  document.getElementById('csvA').onclick = () => { if (!att.length) return; csvDownload('attendance.csv', [[t('employee'), t('day'), t('inCol'), t('outCol')], ...att.map(r => [r.name, r.day, r.in || '', r.out || ''])]); };
  document.getElementById('csvR').onclick = async () => {
    const { data, error } = await sb.from('requests').select('type,status,note,created_at,profiles!requests_employee_id_fkey(full_name)').gte('created_at', df.value + 'T00:00:00+02:00').lte('created_at', dt.value + 'T23:59:59+02:00').order('created_at');
    if (error) { alert(errMsg(error)); return; }
    csvDownload('requests.csv', [[t('employee'), 'Type', 'Status', 'Note', 'Created'], ...(data || []).map(r => [r.profiles?.full_name, r.type, r.status, r.note || '', String(r.created_at).slice(0, 10)])]);
  };
  run();
}

// ---------- activity log & problem reports ----------
async function logScreen() {
  shell(`<h2>${t('actTitle')}</h2><div id="acts"><span class="spin"></span> ${t('loading')}</div>
    <h2>${t('probTitle')}</h2><div id="probs"><span class="spin"></span> ${t('loading')}</div>`, 'log');
  const { data: emps } = await sb.rpc('admin_employee_list');
  const nameOf = id => (emps || []).find(e => e.id === id)?.full_name || (id ? String(id).slice(0, 8) : '-');
  const abox = document.getElementById('acts');
  const { data: acts, error: ae } = await sb.from('activity_log').select('at,actor,action,target,detail').order('at', { ascending: false }).limit(100);
  abox.innerHTML = ae ? `<div class="msg err">${esc(errMsg(ae))}</div>` :
    !acts.length ? `<div class="empty">${t('nothing')}</div>` :
    acts.map(o => `<div class="card"><div class="row"><div class="grow"><b>${esc(o.action)}</b> <span class="chip">${esc(nameOf(o.actor))}</span><div class="muted small">${fmtDT(o.at)}${o.detail ? ' · ' + esc(o.detail) : ''}</div></div></div></div>`).join('');
  const pbox = document.getElementById('probs');
  const { data: probs, error: pe } = await sb.from('problem_reports').select('id,user_id,message,app_version,created_at,status').order('created_at', { ascending: false }).limit(100);
  if (pe) { pbox.innerHTML = `<div class="msg err">${esc(errMsg(pe))}</div>`; return; }
  if (!probs.length) { pbox.innerHTML = `<div class="empty">${t('nothing')}</div>`; return; }
  pbox.innerHTML = probs.map(o => `<div class="card"><div class="row"><div class="grow">
    <b>${esc(nameOf(o.user_id))}</b> <span class="chip">${o.status === 'open' ? t('open') : t('closed')}</span> <span class="chip">v${o.app_version || '-'}</span>
    <div class="muted small">${fmtDT(o.created_at)}</div><div style="margin-top:6px">${esc(o.message)}</div>
  </div></div>
  ${o.status === 'open' ? `<div class="btns"><button class="ghost" data-cl="${o.id}">${t('closeIt')}</button></div>` : ''}</div>`).join('');
  pbox.querySelectorAll('[data-cl]').forEach(b => b.onclick = async () => {
    b.disabled = true;
    const { error } = await sb.rpc('close_problem', { p_id: b.dataset.cl });
    if (error) { alert(errMsg(error)); b.disabled = false; return; }
    logScreen();
  });
}

// ---------- router ----------
async function route() {
  const h = location.hash || '#/employees';
  if (h === '#/login') { loginScreen(); return; }
  const ok = await ensureProfile();
  if (ok === 'not-admin') { loginScreen(); setTimeout(() => { const m = document.getElementById('lmsg'); if (m) m.innerHTML = `<div class="msg warn">${t('adminOnly')}</div>`; }, 50); return; }
  if (!ok) { loginScreen(); return; }
  if (h === '#/approvals') approvalsScreen();
  else if (h === '#/announcements') announcementsScreen();
  else if (h === '#/payslips') payslipsScreen();
  else if (h === '#/workplaces') workplacesScreen();
  else if (h === '#/reports') reportsScreen();
  else if (h === '#/log') logScreen();
  else employeesScreen();
}
sb.auth.onAuthStateChange(() => { });
window.addEventListener('hashchange', route);
route();
