const groupNameEl = document.getElementById('group-name');
const groupDescEl = document.getElementById('group-description');
const membersListEl = document.getElementById('members-list');
const memberCountPillEl = document.getElementById('member-count-pill');

const checkBtn = document.getElementById('check-status-btn');
const healthBadgeEl = document.getElementById('health-badge');
const appStatusEl = document.getElementById('app-status');
const healthStatusEl = document.getElementById('health-status');
const memberCountEl = document.getElementById('member-count');
const serverTimeEl = document.getElementById('server-time');

function renderMembers(members) {
  membersListEl.innerHTML = '';

  if (!Array.isArray(members) || members.length === 0) {
    membersListEl.innerHTML = '<li class="member-item">Chưa có dữ liệu thành viên.</li>';
    return;
  }

  members.forEach((member) => {
    const li = document.createElement('li');
    li.className = 'member-item';

    const name = typeof member === 'string' ? member : member.name;
    const role = typeof member === 'string' ? 'Thành viên' : member.role;
    const tasks = typeof member === 'string' ? '' : member.tasks;

    li.innerHTML = `
      <div class="member-top">
        <span class="member-name">${name}</span>
        <span class="member-role">${role}</span>
      </div>
      ${tasks ? `<p class="member-tasks">${tasks}</p>` : ''}
    `;

    membersListEl.appendChild(li);
  });

  memberCountPillEl.textContent = `${members.length} thành viên`;
}

async function loadInitialData() {
  try {
    const [infoRes, membersRes] = await Promise.all([
      fetch('/api/info'),
      fetch('/api/members')
    ]);

    if (infoRes.ok) {
      const info = await infoRes.json();
      if (info.groupName) groupNameEl.textContent = info.groupName;
      if (info.description) groupDescEl.textContent = info.description;
    }

    if (membersRes.ok) {
      const membersData = await membersRes.json();
      renderMembers(membersData.members);
    }
  } catch (error) {
    membersListEl.innerHTML =
      '<li class="member-item">Không thể kết nối tới Backend để tải danh sách thành viên.</li>';
  }
}

async function checkSystemStatus() {
  checkBtn.disabled = true;
  checkBtn.textContent = 'Đang kiểm tra...';

  try {
    const [infoRes, membersRes, healthRes] = await Promise.all([
      fetch('/api/info'),
      fetch('/api/members'),
      fetch('/health')
    ]);

    if (!infoRes.ok || !membersRes.ok || !healthRes.ok) {
      throw new Error('API trả về mã lỗi');
    }

    const [infoData, membersData, healthData] = await Promise.all([
      infoRes.json(),
      membersRes.json(),
      healthRes.json()
    ]);

    appStatusEl.textContent = infoData.status || 'running';
    healthStatusEl.textContent = healthData.status || 'ok';
    memberCountEl.textContent = Array.isArray(membersData.members)
      ? membersData.members.length
      : membersData.total || 0;
    serverTimeEl.textContent = new Date(infoData.serverTime).toLocaleString('vi-VN');

    healthBadgeEl.textContent = 'Hoạt động tốt';
    healthBadgeEl.className = 'status-badge status-ok';
  } catch (error) {
    appStatusEl.textContent = 'error';
    healthStatusEl.textContent = 'error';
    healthBadgeEl.textContent = 'Mất kết nối';
    healthBadgeEl.className = 'status-badge status-error';
  } finally {
    checkBtn.disabled = false;
    checkBtn.textContent = 'Kiểm tra trạng thái hệ thống';
  }
}

checkBtn.addEventListener('click', checkSystemStatus);
loadInitialData();
