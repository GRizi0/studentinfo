// Auth guard — call with required role ('admin' or 'student')
function requireAuth(role) {
  const user = JSON.parse(localStorage.getItem('sims_user') || 'null');
  if (!user) { window.location.href = BASE + 'auth/login.html'; return null; }
  if (role && user.role !== role) {
    window.location.href = user.role === 'admin' ? BASE + 'admin/dashboard.html' : BASE + 'student/dashboard.html';
    return null;
  }
  return user;
}

function logout() {
  localStorage.removeItem('sims_user');
  window.location.href = BASE + 'auth/login.html';
}

function renderAdminSidebar(current) {
  const user = JSON.parse(localStorage.getItem('sims_user') || '{}');
  const nav = [
    ['dashboard.html','fa-gauge','Dashboard'],
    ['students.html','fa-users','Students'],
    ['courses.html','fa-book','Courses'],
    ['subjects.html','fa-layer-group','Subjects'],
    ['invitations.html','fa-envelope','Invitations'],
    ['attendance.html','fa-calendar-check','Attendance'],
    ['requirements.html','fa-folder-open','Requirements'],
  ];
  return `
  <div class="sidebar-overlay" id="sidebarOverlay" onclick="toggleSidebar()"></div>
  <aside class="sidebar" id="sidebar">
    <div class="sidebar-logo"><h2><span>Student</span>Info</h2><p>Admin Panel</p></div>
    <nav class="sidebar-nav">
      <div class="nav-section">Main</div>
      ${nav.slice(0,1).map(([href,icon,label]) => `<a href="${href}" class="nav-item ${current===href?'active':''}"><i class="fa ${icon}"></i> ${label}</a>`).join('')}
      <div class="nav-section">Management</div>
      ${nav.slice(1).map(([href,icon,label]) => `<a href="${href}" class="nav-item ${current===href?'active':''}"><i class="fa ${icon}"></i> ${label}</a>`).join('')}
    </nav>
    <div class="sidebar-footer">
      <div class="user-info">
        <div class="avatar">${(user.name||'A')[0].toUpperCase()}</div>
        <div class="info"><div class="name">${user.name||'Admin'}</div><div class="role">Administrator</div></div>
      </div>
      <a href="#" onclick="logout()" class="logout-btn"><i class="fa fa-right-from-bracket"></i> Logout</a>
    </div>
  </aside>`;
}

function renderStudentSidebar(current) {
  const user = JSON.parse(localStorage.getItem('sims_user') || '{}');
  const nav = [
    ['dashboard.html','fa-gauge','Dashboard'],
    ['profile.html','fa-user','My Profile'],
    ['invitations.html','fa-envelope','Invitations'],
    ['subjects.html','fa-book-open','My Subjects'],
    ['schedule.html','fa-calendar-days','My Schedule'],
    ['attendance.html','fa-calendar-check','Attendance'],
    ['tasks.html','fa-list-check','Tasks'],
    ['tracker.html','fa-chart-line','Progress'],
    ['requirements.html','fa-folder-open','Requirements'],
    ['notifications.html','fa-bell','Notifications'],
    ['appstatus.html','fa-timeline','App Progress'],
  ];
  return `
  <div class="sidebar-overlay" id="sidebarOverlay" onclick="toggleSidebar()"></div>
  <aside class="sidebar" id="sidebar">
    <div class="sidebar-logo"><h2><span>Student</span>Info</h2><p>Student Portal</p></div>
    <nav class="sidebar-nav">
      <div class="nav-section">Main</div>
      ${nav.slice(0,1).map(([href,icon,label]) => `<a href="${href}" class="nav-item ${current===href?'active':''}"><i class="fa ${icon}"></i> ${label}</a>`).join('')}
      <div class="nav-section">My Account</div>
      ${nav.slice(1).map(([href,icon,label]) => `<a href="${href}" class="nav-item ${current===href?'active':''}"><i class="fa ${icon}"></i> ${label}</a>`).join('')}
    </nav>
    <div class="sidebar-footer">
      <div class="user-info">
        <div class="avatar">${(user.name||'S')[0].toUpperCase()}</div>
        <div class="info"><div class="name">${user.name||'Student'}</div><div class="role">Student</div></div>
      </div>
      <a href="#" onclick="logout()" class="logout-btn"><i class="fa fa-right-from-bracket"></i> Logout</a>
    </div>
  </aside>`;
}
