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

// ---------- router ----------
async function route() {
  const h = location.hash || '#/employees';
  if (h === '#/login') { loginScreen(); return; }
  const ok = await ensureProfile();
  if (ok === 'not-admin') { loginScreen(); setTimeout(() => { const m = document.getElementById('lmsg'); if (m) m.innerHTML = `<div class="msg warn">${t('adminOnly')}</div>`; }, 50); return; }
  if (!ok) { loginScreen(); return; }
  if (h === '#/approvals') approvalsScreen();
  else employeesScreen();
}
sb.auth.onAuthStateChange(() => { });
window.addEventListener('hashchange', route);
route();
