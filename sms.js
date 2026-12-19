const STORAGE_KEY = "private-life-sms-v1";
const today = new Date().toISOString().slice(0, 10);
const icons = { dashboard: "▦", students: "♙", classes: "▤", subjects: "◈", teachers: "♧", attendance: "◷", results: "▥", fees: "＄", timetable: "▦", announcements: "◉", profile: "◎" };

const seedData = {
	students: [
		{ id: "PLS-2025-001", firstName: "Amara", lastName: "Okafor", gender: "Female", dob: "2010-04-18", className: "Year 10A", guardian: "Chidi Okafor", phone: "+234 803 555 0184", email: "amara.okafor@email.com", address: "12 Palm Avenue", status: "Active", joined: "2023-09-04" },
		{ id: "PLS-2025-002", firstName: "Daniel", lastName: "Mensah", gender: "Male", dob: "2009-11-02", className: "Year 11B", guardian: "Akosua Mensah", phone: "+234 807 555 0291", email: "daniel.mensah@email.com", address: "8 Unity Road", status: "Active", joined: "2022-09-05" },
		{ id: "PLS-2025-003", firstName: "Zara", lastName: "Bello", gender: "Female", dob: "2011-06-22", className: "Year 9A", guardian: "Sadiq Bello", phone: "+234 809 555 0413", email: "zara.bello@email.com", address: "3 School Lane", status: "Active", joined: "2024-09-02" },
		{ id: "PLS-2025-004", firstName: "Michael", lastName: "Adebayo", gender: "Male", dob: "2010-01-15", className: "Year 10A", guardian: "Funmi Adebayo", phone: "+234 802 555 0672", email: "michael.adebayo@email.com", address: "16 Garden Close", status: "Active", joined: "2023-09-04" },
		{ id: "PLS-2025-005", firstName: "Nneka", lastName: "Eze", gender: "Female", dob: "2008-08-29", className: "Year 12A", guardian: "Ifeanyi Eze", phone: "+234 806 555 0235", email: "nneka.eze@email.com", address: "5 Cedar Crescent", status: "Active", joined: "2021-09-06" },
		{ id: "PLS-2025-006", firstName: "Samuel", lastName: "Osei", gender: "Male", dob: "2011-03-10", className: "Year 9A", guardian: "Kwame Osei", phone: "+234 808 555 0902", email: "samuel.osei@email.com", address: "22 Riverside", status: "Active", joined: "2024-09-02" }
	],
	teachers: [
		{ id: "TCH-001", firstName: "Grace", lastName: "Nwosu", subject: "Mathematics", email: "g.nwosu@privatelife.edu", phone: "+234 803 555 1001", classes: "Year 9A, Year 10A", status: "Active" },
		{ id: "TCH-002", firstName: "Peter", lastName: "Adjei", subject: "English Language", email: "p.adjei@privatelife.edu", phone: "+234 807 555 1002", classes: "Year 11B, Year 12A", status: "Active" },
		{ id: "TCH-003", firstName: "Mary", lastName: "Ibrahim", subject: "Biology", email: "m.ibrahim@privatelife.edu", phone: "+234 809 555 1003", classes: "Year 10A, Year 12A", status: "Active" }
	],
	classes: [
		{ id: "CLS-09A", name: "Year 9A", level: "Year 9", teacher: "Grace Nwosu", room: "Room 12", capacity: 30 },
		{ id: "CLS-10A", name: "Year 10A", level: "Year 10", teacher: "Grace Nwosu", room: "Room 08", capacity: 30 },
		{ id: "CLS-11B", name: "Year 11B", level: "Year 11", teacher: "Peter Adjei", room: "Room 15", capacity: 28 },
		{ id: "CLS-12A", name: "Year 12A", level: "Year 12", teacher: "Peter Adjei", room: "Room 18", capacity: 25 }
	],
	subjects: [
		{ id: "SUB-01", name: "Mathematics", code: "MTH", teacher: "Grace Nwosu", classes: "Year 9A, Year 10A, Year 11B, Year 12A", lessons: 5 },
		{ id: "SUB-02", name: "English Language", code: "ENG", teacher: "Peter Adjei", classes: "Year 9A, Year 10A, Year 11B, Year 12A", lessons: 5 },
		{ id: "SUB-03", name: "Biology", code: "BIO", teacher: "Mary Ibrahim", classes: "Year 10A, Year 11B, Year 12A", lessons: 4 },
		{ id: "SUB-04", name: "Civic Education", code: "CVE", teacher: "Mary Ibrahim", classes: "Year 9A, Year 10A", lessons: 2 }
	],
	attendance: [
		{ id: "ATT-001", studentId: "PLS-2025-001", date: today, className: "Year 10A", status: "Present", note: "" },
		{ id: "ATT-002", studentId: "PLS-2025-002", date: today, className: "Year 11B", status: "Present", note: "" },
		{ id: "ATT-003", studentId: "PLS-2025-003", date: today, className: "Year 9A", status: "Late", note: "Arrived at 8:25" },
		{ id: "ATT-004", studentId: "PLS-2025-004", date: today, className: "Year 10A", status: "Present", note: "" },
		{ id: "ATT-005", studentId: "PLS-2025-005", date: today, className: "Year 12A", status: "Absent", note: "Guardian notified" },
		{ id: "ATT-006", studentId: "PLS-2025-006", date: today, className: "Year 9A", status: "Present", note: "" }
	],
	results: [
		{ id: "RES-001", studentId: "PLS-2025-001", subject: "Mathematics", term: "First Term", year: "2026/2027", score: 86, teacher: "Grace Nwosu" },
		{ id: "RES-002", studentId: "PLS-2025-001", subject: "English Language", term: "First Term", year: "2026/2027", score: 78, teacher: "Peter Adjei" },
		{ id: "RES-003", studentId: "PLS-2025-002", subject: "Mathematics", term: "First Term", year: "2026/2027", score: 74, teacher: "Grace Nwosu" },
		{ id: "RES-004", studentId: "PLS-2025-003", subject: "Biology", term: "First Term", year: "2026/2027", score: 91, teacher: "Mary Ibrahim" },
		{ id: "RES-005", studentId: "PLS-2025-004", subject: "Mathematics", term: "First Term", year: "2026/2027", score: 63, teacher: "Grace Nwosu" },
		{ id: "RES-006", studentId: "PLS-2025-005", subject: "English Language", term: "First Term", year: "2026/2027", score: 88, teacher: "Peter Adjei" }
	],
	fees: [
		{ id: "FEE-001", studentId: "PLS-2025-001", term: "First Term", year: "2026/2027", amountDue: 185000, amountPaid: 185000, dueDate: "2027-01-15", lastPayment: "2026-12-08", method: "Bank transfer" },
		{ id: "FEE-002", studentId: "PLS-2025-002", term: "First Term", year: "2026/2027", amountDue: 185000, amountPaid: 125000, dueDate: "2027-01-15", lastPayment: "2026-12-11", method: "Cash" },
		{ id: "FEE-003", studentId: "PLS-2025-003", term: "First Term", year: "2026/2027", amountDue: 185000, amountPaid: 185000, dueDate: "2027-01-15", lastPayment: "2026-12-05", method: "Bank transfer" },
		{ id: "FEE-004", studentId: "PLS-2025-004", term: "First Term", year: "2026/2027", amountDue: 185000, amountPaid: 95000, dueDate: "2027-01-15", lastPayment: "2026-12-13", method: "Card" },
		{ id: "FEE-005", studentId: "PLS-2025-005", term: "First Term", year: "2026/2027", amountDue: 210000, amountPaid: 210000, dueDate: "2027-01-15", lastPayment: "2026-12-02", method: "Bank transfer" }
	],
	timetable: [
		{ id: "TT-001", day: "Monday", time: "08:00", className: "Year 10A", subject: "Mathematics", teacher: "Grace Nwosu", room: "Room 08" },
		{ id: "TT-002", day: "Monday", time: "09:00", className: "Year 10A", subject: "English Language", teacher: "Peter Adjei", room: "Room 08" },
		{ id: "TT-003", day: "Monday", time: "10:30", className: "Year 10A", subject: "Biology", teacher: "Mary Ibrahim", room: "Lab 02" },
		{ id: "TT-004", day: "Tuesday", time: "08:00", className: "Year 9A", subject: "Mathematics", teacher: "Grace Nwosu", room: "Room 12" },
		{ id: "TT-005", day: "Tuesday", time: "09:00", className: "Year 11B", subject: "English Language", teacher: "Peter Adjei", room: "Room 15" },
		{ id: "TT-006", day: "Wednesday", time: "08:00", className: "Year 12A", subject: "Biology", teacher: "Mary Ibrahim", room: "Lab 02" },
		{ id: "TT-007", day: "Thursday", time: "09:00", className: "Year 10A", subject: "Civic Education", teacher: "Mary Ibrahim", room: "Room 08" },
		{ id: "TT-008", day: "Friday", time: "10:30", className: "Year 9A", subject: "English Language", teacher: "Peter Adjei", room: "Room 12" }
	],
	announcements: [
		{ id: "ANN-001", title: "Mid-term assessment begins 18 January", body: "Please check the examination timetable and ensure all outstanding assignments are submitted before assessment week.", audience: "Everyone", date: "2026-12-16", author: "School Admin", priority: "Important" },
		{ id: "ANN-002", title: "Inter-house sports registration", body: "Students can register with their class teacher through Friday. House practice begins next week after classes resume.", audience: "Students", date: "2026-12-15", author: "School Admin", priority: "General" },
		{ id: "ANN-003", title: "Staff planning meeting", body: "Term planning meeting in the conference room at 2:30 PM on Monday. Department leads should bring their term plans.", audience: "Teachers", date: "2026-12-14", author: "School Admin", priority: "General" }
	]
};

let state = loadState();
let activeView = "dashboard";
let searchTerm = "";
let modalConfig = null;
let toastTimer;

function loadState() {
	try {
		const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
		return saved && saved.students ? saved : structuredClone(seedData);
	} catch (error) {
		return structuredClone(seedData);
	}
}

function saveState() {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function currentRole() { return document.getElementById("roleSelect").value; }
function personName(person) { return `${person.firstName} ${person.lastName}`; }
function studentById(id) { return state.students.find(student => student.id === id) || { firstName: "Unknown", lastName: "student", id }; }
function initials(text) { return text.split(/\s+/).slice(0, 2).map(part => part[0] || "").join("").toUpperCase(); }
function escapeHtml(value = "") { return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char])); }
function money(value) { return new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(Number(value) || 0); }
function formatDate(value) { return value ? new Date(`${value}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—"; }
function gradeFor(score) { if (score >= 80) return "A"; if (score >= 70) return "B"; if (score >= 60) return "C"; if (score >= 50) return "D"; if (score >= 40) return "E"; return "F"; }
function statusClass(value) { return ({ Active: "", Present: "", Paid: "", Late: "warning", Pending: "warning", Partial: "warning", Absent: "danger", Overdue: "danger", Inactive: "neutral" })[value] ?? "neutral"; }
function statusTag(value) { return `<span class="status ${statusClass(value)}">${escapeHtml(value)}</span>`; }

const roleViews = {
	admin: ["dashboard", "students", "classes", "subjects", "teachers", "attendance", "results", "fees", "timetable", "announcements"],
	teacher: ["dashboard", "students", "attendance", "results", "timetable", "announcements"],
	student: ["dashboard", "profile", "attendance", "results", "fees", "timetable", "announcements"]
};
const viewLabels = { dashboard: "Dashboard", students: "Students", classes: "Classes", subjects: "Subjects", teachers: "Teachers", attendance: "Attendance", results: "Examination Results", fees: "School Fees", timetable: "Timetable", announcements: "Announcements", profile: "My Profile" };

function renderNavigation() {
	const allowed = roleViews[currentRole()];
	if (!allowed.includes(activeView)) activeView = "dashboard";
	const groups = [{ label: "Overview", views: ["dashboard"] }, { label: currentRole() === "student" ? "My school" : "School management", views: allowed.filter(view => view !== "dashboard" && view !== "announcements") }, { label: "Communication", views: ["announcements"] }];
	document.getElementById("navigation").innerHTML = groups.map(group => {
		const views = group.views.filter(view => allowed.includes(view));
		if (!views.length) return "";
		return `<div class="nav-section">${group.label}</div>${views.map(view => `<button class="nav-link ${activeView === view ? "active" : ""}" data-view="${view}"><span class="nav-icon">${icons[view]}</span><span>${viewLabels[view]}</span>${view === "announcements" && state.announcements.length ? `<span class="nav-count">${state.announcements.length}</span>` : ""}</button>`).join("")}`;
	}).join("");
	document.getElementById("pageLabel").textContent = viewLabels[activeView];
}

function renderApp() {
	renderNavigation();
	const role = currentRole();
	const renderers = { dashboard: renderDashboard, students: renderStudents, classes: renderClasses, subjects: renderSubjects, teachers: renderTeachers, attendance: renderAttendance, results: renderResults, fees: renderFees, timetable: renderTimetable, announcements: renderAnnouncements, profile: renderProfile };
	document.getElementById("mainContent").innerHTML = `${role !== "admin" ? `<div class="role-banner"><span><strong>${role === "teacher" ? "Teacher workspace" : "Student portal"}</strong> · ${role === "teacher" ? "Review class records and update learning progress." : "Your school information and learning records are shown here."}</span>${role === "student" ? `<span>Student: ${escapeHtml(personName(state.students[0]))}</span>` : ""}</div>` : ""}${renderers[activeView]()}`;
	const labels = { admin: ["School Admin", "Administrator", "PL"], teacher: ["Grace Nwosu", "Teacher", "GN"], student: [personName(state.students[0]), "Year 10A Student", initials(personName(state.students[0]))] }[role];
	document.querySelector(".user-chip-copy strong").textContent = labels[0];
	document.querySelector(".user-chip-copy small").textContent = labels[1];
	document.querySelector(".user-chip .avatar").textContent = labels[2];
}

function pageHeading(title, subtitle, action = "") {
	return `<div class="page-heading"><div><span class="eyebrow">PRIVATE LIFE SECONDARY SCHOOL</span><h1>${title}</h1><p>${subtitle}</p></div>${action}</div>`;
}
function statCard(label, value, meta, icon) { return `<article class="stat-card"><div class="stat-top"><span>${label}</span><span class="stat-icon">${icon}</span></div><div><strong class="stat-value">${value}</strong><span class="stat-meta">${meta}</span></div></article>`; }
function tablePanel(title, subtitle, content, action = "") { return `<section class="panel table-panel"><div class="panel-heading"><div><h2>${title}</h2><p>${subtitle}</p></div>${action}</div>${content}</section>`; }

function renderDashboard() {
	const role = currentRole();
	const student = state.students[0];
	if (role === "student") return renderStudentDashboard(student);
	const activeStudents = state.students.filter(item => item.status === "Active").length;
	const presentToday = state.attendance.filter(item => item.date === today && item.status === "Present").length;
	const feeDue = state.fees.reduce((sum, item) => sum + item.amountDue - item.amountPaid, 0);
	const action = role === "admin" ? `<button class="button button-primary" data-action="open-modal" data-type="student">+ Register student</button>` : `<button class="button button-primary" data-view="attendance">Take attendance <span>↗</span></button>`;
	const announcements = state.announcements.slice(0, 3).map((item, index) => `<article class="notice-item"><span class="notice-mark ${index === 1 ? "green" : index === 2 ? "yellow" : ""}">${index === 1 ? "⌂" : index === 2 ? "✦" : "!"}</span><div><strong>${escapeHtml(item.title)}</strong><p>${escapeHtml(item.body.slice(0, 83))}${item.body.length > 83 ? "…" : ""}</p><small>${formatDate(item.date)} · ${escapeHtml(item.audience)}</small></div></article>`).join("") || `<div class="empty-state">No announcements yet.</div>`;
	const recent = state.students.slice(0, 4).map(studentItem => `<tr><td><div class="student-cell"><span class="avatar">${initials(personName(studentItem))}</span><span><strong>${escapeHtml(personName(studentItem))}</strong><small>${studentItem.id}</small></span></div></td><td>${escapeHtml(studentItem.className)}</td><td>${escapeHtml(studentItem.gender)}</td><td>${statusTag(studentItem.status)}</td></tr>`).join("");
	const schedule = state.timetable.filter(item => item.day === "Monday").sort((a, b) => a.time.localeCompare(b.time)).slice(0, 4).map(item => `<div class="schedule-item"><span class="schedule-time">${item.time}</span><span class="schedule-line"></span><div class="schedule-info"><strong>${escapeHtml(item.subject)}</strong><small>${escapeHtml(item.className)} · ${escapeHtml(item.room)}</small></div></div>`).join("");
	return `${pageHeading(role === "admin" ? "Good morning, Admin" : "Welcome back, Grace", `Here’s what’s happening at school today · ${new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}`, action)}<div class="stat-grid">${statCard("Enrolled students", activeStudents, "+6 this term", "♙")}${statCard("Teaching staff", state.teachers.filter(item => item.status === "Active").length, "Across 4 year groups", "♧")}${statCard("Present today", `${presentToday}<small style="font:500 10px 'DM Sans';color:#829087"> / ${state.students.length}</small>`, `${state.students.length ? Math.round(presentToday / state.students.length * 100) : 0}% attendance`, "◷")}${statCard("Outstanding fees", money(feeDue), "Across current term", "＄")}</div><div class="dashboard-grid"><section class="panel"><div class="panel-heading"><div><h2>Attendance overview</h2><p>Student attendance across the school</p></div><select class="field-control" style="width:auto;min-height:29px;font-size:9px"><option>This term</option><option>This month</option></select></div><div class="chart-wrap"><div class="chart-summary"><strong>94.8%</strong><span>average attendance</span><div class="chart-legend"><span class="legend-item"><i class="legend-dot"></i> Present</span><span class="legend-item"><i class="legend-dot alt"></i> Absent</span></div></div><div class="bar-chart">${[76,83,72,91,78,88,68,85,74,95,82,89].map((height, index) => `<div class="bar-group"><i class="bar" style="height:${height}%"></i><i class="bar alt" style="height:${100 - height}%"></i></div>`).join("")}</div><div class="chart-months"><span>Wk 1</span><span>Wk 2</span><span>Wk 3</span><span>Wk 4</span><span>Wk 5</span><span>Wk 6</span><span>Wk 7</span><span>Wk 8</span><span>Wk 9</span><span>Wk 10</span><span>Wk 11</span><span>Wk 12</span></div></div><div class="chart-foot"><span>Academic year 2026 / 2027</span><strong>Goal: 95%</strong></div></section><section class="panel"><div class="panel-heading"><div><h2>School announcements</h2><p>Updates for the school community</p></div><button class="text-button" data-view="announcements">See all</button></div><div class="notice-list">${announcements}</div></section></div><div class="dashboard-lower">${tablePanel("Recent students", "Latest active student records", `<div class="table-wrap"><table><thead><tr><th>Student</th><th>Class</th><th>Gender</th><th>Status</th></tr></thead><tbody>${recent}</tbody></table></div>`, `<button class="text-button" data-view="students">View students</button>`)}<section class="panel"><div class="panel-heading"><div><h2>Today’s timetable</h2><p>Monday · Class schedule</p></div><button class="text-button" data-view="timetable">Full schedule</button></div><div class="schedule-list">${schedule || `<div class="empty-state">No lessons scheduled.</div>`}</div></section></div>`;
}

function renderStudentDashboard(student) {
	const attendance = state.attendance.filter(item => item.studentId === student.id);
	const present = attendance.filter(item => item.status === "Present").length;
	const attendanceRate = attendance.length ? Math.round(present / attendance.length * 100) : 100;
	const results = state.results.filter(item => item.studentId === student.id);
	const average = results.length ? Math.round(results.reduce((sum, item) => sum + Number(item.score), 0) / results.length) : 0;
	const fee = state.fees.find(item => item.studentId === student.id);
	const todaysSchedule = state.timetable.filter(item => item.className === student.className && item.day === new Date().toLocaleDateString("en-US", { weekday: "long" }));
	return `${pageHeading(`Welcome back, ${escapeHtml(student.firstName)}`, "Your learning overview for the 2026 / 2027 academic year") }<div class="stat-grid">${statCard("My attendance", `${attendanceRate}%`, "This term", "◷")}${statCard("Current average", `${average}%`, `${results.length} subjects assessed`, "▥")}${statCard("Class", student.className, "Form group", "▤")}${statCard("Fee balance", money(fee ? fee.amountDue - fee.amountPaid : 0), fee && fee.amountPaid >= fee.amountDue ? "Fully paid" : "Outstanding", "＄")}</div><div class="profile-grid"><section class="panel profile-card"><div class="profile-avatar">${initials(personName(student))}</div><h2>${escapeHtml(personName(student))}</h2><p>${escapeHtml(student.className)} · ${escapeHtml(student.id)}</p>${[["Student ID", student.id], ["Date of birth", formatDate(student.dob)], ["Gender", student.gender], ["Guardian", student.guardian], ["Guardian phone", student.phone]].map(([label, value]) => `<div class="profile-detail"><span>${label}</span><strong>${escapeHtml(value)}</strong></div>`).join("")}</section><div>${tablePanel("Latest results", "Your most recent subject scores", renderResultsTable(results.slice(0, 5), false), `<button class="text-button" data-view="results">All results</button>`)}<div class="quick-actions"><button class="quick-action" data-view="attendance"><span>◷</span>Attendance history</button><button class="quick-action" data-view="fees"><span>＄</span>Fee statement</button><button class="quick-action" data-view="timetable"><span>▦</span>View timetable</button></div></div></div>${todaysSchedule.length ? `<div class="attendance-note"><span>Next up: <strong>${escapeHtml(todaysSchedule[0].subject)}</strong> at ${todaysSchedule[0].time} · ${escapeHtml(todaysSchedule[0].room)}</span></div>` : ""}`;
}

function toolbar(placeholder, filterHtml = "") { return `<div class="toolbar"><label class="search-box"><span>⌕</span><input id="tableSearch" type="search" placeholder="${placeholder}" value="${escapeHtml(searchTerm)}" aria-label="${placeholder}"></label>${filterHtml}</div>`; }
function rowsTable(headers, rows, emptyMessage = "No records found.") { return `<div class="table-wrap"><table><thead><tr>${headers.map(header => `<th>${header}</th>`).join("")}</tr></thead><tbody>${rows || `<tr><td colspan="${headers.length}"><div class="empty-state"><strong>${emptyMessage}</strong>Try changing your search or add a new record.</div></td></tr>`}</tbody></table></div>`; }

function renderStudents() {
	const list = state.students.filter(student => `${personName(student)} ${student.id} ${student.className} ${student.guardian}`.toLowerCase().includes(searchTerm.toLowerCase()));
	const rows = list.map(student => `<tr><td><div class="student-cell"><span class="avatar">${initials(personName(student))}</span><span><strong>${escapeHtml(personName(student))}</strong><small>${student.id}</small></span></div></td><td>${escapeHtml(student.className)}</td><td>${escapeHtml(student.gender)}</td><td>${escapeHtml(student.guardian)}<small>${escapeHtml(student.phone)}</small></td><td>${statusTag(student.status)}</td><td><button class="icon-action" title="View profile" data-action="view-student" data-id="${student.id}">↗</button>${currentRole() === "admin" ? `<button class="icon-action" title="Edit student" data-action="edit" data-type="student" data-id="${student.id}">✎</button><button class="icon-action" title="Delete student" data-action="delete" data-type="students" data-id="${student.id}">×</button>` : ""}</td></tr>`).join("");
	const action = currentRole() === "admin" ? `<button class="button button-primary" data-action="open-modal" data-type="student">+ Add student</button>` : "";
	return `${pageHeading("Student records", "Manage enrolment, profiles, guardians and class placement", action)}${toolbar("Search by name, ID, class or guardian…", `<select class="field-control" id="classFilter" aria-label="Filter by class"><option value="">All classes</option>${state.classes.map(item => `<option>${escapeHtml(item.name)}</option>`).join("")}</select>`)}${tablePanel("All students", `<span class="record-count">${list.length} records</span>`, rowsTable(["Student", "Class", "Gender", "Parent / guardian", "Status", "Actions"], rows))}`;
}

function renderClasses() {
	const list = state.classes.filter(item => `${item.name} ${item.level} ${item.teacher}`.toLowerCase().includes(searchTerm.toLowerCase()));
	const rows = list.map(item => `<tr><td><strong>${escapeHtml(item.name)}</strong><small>${item.id}</small></td><td>${escapeHtml(item.level)}</td><td>${escapeHtml(item.teacher)}</td><td>${escapeHtml(item.room)}</td><td>${state.students.filter(student => student.className === item.name).length} / ${item.capacity}</td><td>${currentRole() === "admin" ? `<button class="icon-action" title="Edit class" data-action="edit" data-type="class" data-id="${item.id}">✎</button><button class="icon-action" title="Delete class" data-action="delete" data-type="classes" data-id="${item.id}">×</button>` : "—"}</td></tr>`).join("");
	const action = currentRole() === "admin" ? `<button class="button button-primary" data-action="open-modal" data-type="class">+ Add class</button>` : "";
	return `${pageHeading("Classes & year groups", "Organise classrooms, class teachers and student capacity", action)}${toolbar("Search class, year or teacher…")}${tablePanel("Class register", `${list.length} class groups`, rowsTable(["Class", "Year group", "Class teacher", "Room", "Enrolment", "Actions"], rows))}`;
}

function renderSubjects() {
	const list = state.subjects.filter(item => `${item.name} ${item.code} ${item.teacher} ${item.classes}`.toLowerCase().includes(searchTerm.toLowerCase()));
	const rows = list.map(item => `<tr><td><strong>${escapeHtml(item.name)}</strong><small>${item.code}</small></td><td>${escapeHtml(item.teacher)}</td><td>${escapeHtml(item.classes)}</td><td>${item.lessons} / week</td><td>${currentRole() === "admin" ? `<button class="icon-action" title="Edit subject" data-action="edit" data-type="subject" data-id="${item.id}">✎</button><button class="icon-action" title="Delete subject" data-action="delete" data-type="subjects" data-id="${item.id}">×</button>` : "—"}</td></tr>`).join("");
	const action = currentRole() === "admin" ? `<button class="button button-primary" data-action="open-modal" data-type="subject">+ Add subject</button>` : "";
	return `${pageHeading("Subjects", "Manage the curriculum, subject codes and assigned teachers", action)}${toolbar("Search subject, code or teacher…")}${tablePanel("Curriculum subjects", `${list.length} subjects`, rowsTable(["Subject", "Teacher", "Classes", "Lessons", "Actions"], rows))}`;
}

function renderTeachers() {
	const list = state.teachers.filter(item => `${personName(item)} ${item.subject} ${item.email} ${item.classes}`.toLowerCase().includes(searchTerm.toLowerCase()));
	const rows = list.map(item => `<tr><td><div class="student-cell"><span class="avatar">${initials(personName(item))}</span><span><strong>${escapeHtml(personName(item))}</strong><small>${item.id}</small></span></div></td><td>${escapeHtml(item.subject)}</td><td>${escapeHtml(item.classes)}</td><td>${escapeHtml(item.email)}<small>${escapeHtml(item.phone)}</small></td><td>${statusTag(item.status)}</td><td><button class="icon-action" title="Edit teacher" data-action="edit" data-type="teacher" data-id="${item.id}">✎</button><button class="icon-action" title="Delete teacher" data-action="delete" data-type="teachers" data-id="${item.id}">×</button></td></tr>`).join("");
	const action = currentRole() === "admin" ? `<button class="button button-primary" data-action="open-modal" data-type="teacher">+ Add teacher</button>` : "";
	return `${pageHeading("Teaching staff", "Staff directory, subject assignments and class responsibilities", action)}${toolbar("Search name, subject or email…")}${tablePanel("Teacher directory", `${list.length} staff records`, rowsTable(["Teacher", "Subject", "Classes", "Contact", "Status", "Actions"], rows))}`;
}

function filteredByStudent(records) { return currentRole() === "student" ? records.filter(item => item.studentId === state.students[0].id) : records; }
function renderAttendance() {
	const selectedClass = document.getElementById("attendanceClassFilter")?.value || "";
	const selectedDate = document.getElementById("attendanceDateFilter")?.value || today;
	const records = filteredByStudent(state.attendance).filter(item => item.date === selectedDate && (!selectedClass || item.className === selectedClass)).filter(item => `${personName(studentById(item.studentId))} ${item.studentId} ${item.className} ${item.status}`.toLowerCase().includes(searchTerm.toLowerCase()));
	const rows = records.map(item => { const student = studentById(item.studentId); return `<tr><td>${escapeHtml(item.date)}</td><td><div class="student-cell"><span class="avatar">${initials(personName(student))}</span><span><strong>${escapeHtml(personName(student))}</strong><small>${student.id}</small></span></div></td><td>${escapeHtml(item.className)}</td><td>${statusTag(item.status)}</td><td>${escapeHtml(item.note || "—")}</td><td>${currentRole() !== "student" ? `<select class="field-control attendance-select" style="width:108px;min-height:29px" data-attendance-id="${item.id}" aria-label="Set attendance for ${escapeHtml(personName(student))}">${["Present", "Absent", "Late"].map(status => `<option ${item.status === status ? "selected" : ""}>${status}</option>`).join("")}</select>` : "—"}</td></tr>`; }).join("");
	const present = records.filter(item => item.status === "Present").length;
	const action = currentRole() !== "student" ? `<button class="button button-primary" data-action="open-modal" data-type="attendance">+ Mark attendance</button>` : "";
	return `${pageHeading("Attendance", "Daily registers, punctuality and attendance history", action)}<div class="attendance-note"><span><strong>${formatDate(selectedDate)}</strong> · ${present} present of ${records.length} recorded students</span>${records.length ? `<span>${Math.round(present / records.length * 100)}% attendance</span>` : ""}</div>${toolbar("Search student or class…", `<input class="field-control" style="width:auto" id="attendanceDateFilter" type="date" value="${selectedDate}" aria-label="Attendance date"><select class="field-control" id="attendanceClassFilter" aria-label="Filter class"><option value="">All classes</option>${state.classes.map(item => `<option value="${escapeHtml(item.name)}" ${selectedClass === item.name ? "selected" : ""}>${escapeHtml(item.name)}</option>`).join("")}</select>`)}${tablePanel("Attendance register", `${records.length} records`, rowsTable(["Date", "Student", "Class", "Status", "Note", "Update"], rows, "No attendance has been recorded for this date."))}`;
}

function renderResultsTable(records, showStudent = true) {
	const headers = showStudent ? ["Student", "Subject", "Term", "Score", "Grade", "Teacher"] : ["Subject", "Term", "Score", "Grade", "Teacher"];
	const rows = records.map(item => { const student = studentById(item.studentId); return `<tr>${showStudent ? `<td><strong>${escapeHtml(personName(student))}</strong><small>${student.id}</small></td>` : ""}<td>${escapeHtml(item.subject)}</td><td>${escapeHtml(item.term)}</td><td><strong>${item.score}%</strong></td><td><span class="result-grade">${gradeFor(Number(item.score))}</span></td><td>${escapeHtml(item.teacher)}</td></tr>`; }).join("");
	return rowsTable(headers, rows, "No examination results recorded.");
}
function renderResults() {
	const records = filteredByStudent(state.results).filter(item => `${personName(studentById(item.studentId))} ${item.subject} ${item.term}`.toLowerCase().includes(searchTerm.toLowerCase()));
	const rows = records.map(item => { const student = studentById(item.studentId); return `<tr>${currentRole() === "student" ? "" : `<td><strong>${escapeHtml(personName(student))}</strong><small>${student.id}</small></td>`}<td>${escapeHtml(item.subject)}</td><td>${escapeHtml(item.term)}<small>${item.year}</small></td><td><strong>${item.score}%</strong></td><td><span class="result-grade">${gradeFor(Number(item.score))}</span></td><td>${escapeHtml(item.teacher)}</td>${currentRole() === "admin" ? `<td><button class="icon-action" title="Delete result" data-action="delete" data-type="results" data-id="${item.id}">×</button></td>` : ""}</tr>`; }).join("");
	const headers = currentRole() === "student" ? ["Subject", "Term", "Score", "Grade", "Teacher"] : ["Student", "Subject", "Term", "Score", "Grade", "Teacher", ...(currentRole() === "admin" ? ["Actions"] : [])];
	const action = currentRole() !== "student" ? `<button class="button button-primary" data-action="open-modal" data-type="result">+ Enter result</button>` : `<button class="button button-secondary" data-action="print">Print statement</button>`;
	const avg = records.length ? Math.round(records.reduce((sum, item) => sum + Number(item.score), 0) / records.length) : 0;
	return `${pageHeading("Examination results", "Term assessments, subject grades and student performance", action)}<div class="attendance-note"><span>Grading scale: <strong>A</strong> 80–100 · <strong>B</strong> 70–79 · <strong>C</strong> 60–69 · <strong>D</strong> 50–59 · <strong>E</strong> 40–49 · <strong>F</strong> below 40</span><span>Average: <strong>${avg}%</strong></span></div>${toolbar("Search student, subject or term…")}${tablePanel("Result register", `${records.length} assessment records`, rowsTable(headers, rows))}`;
}

function renderFees() {
	const records = filteredByStudent(state.fees).filter(item => `${personName(studentById(item.studentId))} ${item.studentId} ${item.term}`.toLowerCase().includes(searchTerm.toLowerCase()));
	const rows = records.map(item => {
		const student = studentById(item.studentId);
		const balance = item.amountDue - item.amountPaid;
		const status = balance <= 0 ? "Paid" : item.amountPaid > 0 ? "Partial" : "Pending";
		const actions = currentRole() === "admin" ? `<td>${balance > 0 ? `<button class="icon-action" title="Record payment" data-action="payment" data-id="${item.id}">＋</button>` : ""}<button class="icon-action" title="Delete fee record" data-action="delete" data-type="fees" data-id="${item.id}">×</button></td>` : "";
		return `<tr>${currentRole() === "student" ? "" : `<td><strong>${escapeHtml(personName(student))}</strong><small>${student.id}</small></td>`}<td>${escapeHtml(item.term)}<small>${item.year}</small></td><td>${money(item.amountDue)}</td><td>${money(item.amountPaid)}</td><td><strong>${money(balance)}</strong></td><td>${statusTag(status)}</td><td>${formatDate(item.lastPayment)}</td>${actions}</tr>`;
	}).join("");
	const headers = currentRole() === "student" ? ["Term", "Amount due", "Paid", "Balance", "Status", "Last payment"] : ["Student", "Term", "Amount due", "Paid", "Balance", "Status", "Last payment", ...(currentRole() === "admin" ? ["Actions"] : [])];
	const action = currentRole() === "admin" ? `<button class="button button-primary" data-action="open-modal" data-type="fee">+ Create fee record</button>` : `<button class="button button-secondary" data-action="print">Print statement</button>`;
	const due = records.reduce((sum, item) => sum + item.amountDue - item.amountPaid, 0);
	return `${pageHeading("School fees & payments", "Track termly tuition, outstanding balances and payment history", action)}<div class="attendance-note"><span>Current outstanding balance</span><strong>${money(due)}</strong></div>${toolbar("Search student or term…")}${tablePanel("Fee ledger", `${records.length} student accounts`, rowsTable(headers, rows, "No fee records found."))}`;
}

function renderTimetable() {
	const day = document.getElementById("timetableDayFilter")?.value || "";
	const className = currentRole() === "student" ? state.students[0].className : "";
	const records = state.timetable.filter(item => (!day || item.day === day) && (!className || item.className === className)).filter(item => `${item.subject} ${item.teacher} ${item.className} ${item.room} ${item.day}`.toLowerCase().includes(searchTerm.toLowerCase())).sort((a, b) => ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].indexOf(a.day) - ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].indexOf(b.day) || a.time.localeCompare(b.time));
	const rows = records.map(item => `<tr><td><strong>${item.day}</strong></td><td>${item.time}</td><td>${escapeHtml(item.className)}</td><td><strong>${escapeHtml(item.subject)}</strong></td><td>${escapeHtml(item.teacher)}</td><td>${escapeHtml(item.room)}</td>${currentRole() === "admin" ? `<td><button class="icon-action" title="Delete lesson" data-action="delete" data-type="timetable" data-id="${item.id}">×</button></td>` : ""}</tr>`).join("");
	const action = currentRole() === "admin" ? `<button class="button button-primary" data-action="open-modal" data-type="lesson">+ Add lesson</button>` : "";
	return `${pageHeading("School timetable", "Weekly lesson schedule by class, teacher and room", action)}${toolbar("Search subject, teacher or room…", `<select class="field-control" id="timetableDayFilter" aria-label="Filter by day"><option value="">All days</option>${["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map(item => `<option ${day === item ? "selected" : ""}>${item}</option>`).join("")}</select>`)}${tablePanel("Weekly schedule", `${records.length} lessons`, rowsTable(["Day", "Time", "Class", "Subject", "Teacher", "Room", ...(currentRole() === "admin" ? ["Actions"] : [])], rows))}`;
}

function renderAnnouncements() {
	const records = state.announcements.filter(item => currentRole() !== "student" || ["Everyone", "Students"].includes(item.audience)).filter(item => `${item.title} ${item.body} ${item.audience}`.toLowerCase().includes(searchTerm.toLowerCase())).sort((a, b) => b.date.localeCompare(a.date));
	const cards = records.map(item => `<article class="announcement-card"><span class="notice-mark ${item.priority === "Important" ? "" : "green"}">${item.priority === "Important" ? "!" : "✦"}</span><div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.body)}</p><small>${formatDate(item.date)} · ${escapeHtml(item.author)} · ${escapeHtml(item.audience)}</small></div>${currentRole() === "admin" ? `<button class="icon-action" title="Delete announcement" data-action="delete" data-type="announcements" data-id="${item.id}">×</button>` : ""}</article>`).join("") || `<div class="empty-state"><strong>No announcements</strong>There are no messages matching your search.</div>`;
	const action = currentRole() === "admin" ? `<button class="button button-primary" data-action="open-modal" data-type="announcement">+ New announcement</button>` : "";
	return `${pageHeading("Announcements", "Important notices and updates for the school community", action)}${toolbar("Search announcements…")}${tablePanel("School notices", `${records.length} published`, `<div>${cards}</div>`)}`;
}

function renderProfile() { return renderStudentDashboard(state.students[0]); }

const collectionByType = { student: "students", teacher: "teachers", class: "classes", subject: "subjects", attendance: "attendance", result: "results", fee: "fees", lesson: "timetable", announcement: "announcements" };
const field = (name, label, type = "text", options = {}, full = false) => ({ name, label, type, options, full });
const formSchemas = {
	student: { title: "Register a student", eyebrow: "STUDENT RECORD", fields: [field("firstName", "First name", "text", { required: true }), field("lastName", "Last name", "text", { required: true }), field("gender", "Gender", "select", { options: ["Female", "Male"], required: true }), field("dob", "Date of birth", "date"), field("className", "Class", "select", { source: "classes", value: "name", label: "name", required: true }), field("guardian", "Parent / guardian", "text", { required: true }), field("phone", "Guardian phone", "tel", { required: true }), field("email", "Student email", "email"), field("address", "Home address", "text", {}, true), field("status", "Status", "select", { options: ["Active", "Inactive"] })] },
	teacher: { title: "Add a teacher", eyebrow: "STAFF DIRECTORY", fields: [field("firstName", "First name", "text", { required: true }), field("lastName", "Last name", "text", { required: true }), field("subject", "Primary subject", "select", { source: "subjects", value: "name", label: "name", required: true }), field("email", "School email", "email", { required: true }), field("phone", "Phone number", "tel"), field("classes", "Assigned classes", "text", {}, true), field("status", "Status", "select", { options: ["Active", "Inactive"] })] },
	class: { title: "Create a class", eyebrow: "CLASS MANAGEMENT", fields: [field("name", "Class name", "text", { required: true }), field("level", "Year group", "select", { options: ["Year 7", "Year 8", "Year 9", "Year 10", "Year 11", "Year 12"], required: true }), field("teacher", "Class teacher", "select", { source: "teachers", value: "fullName", label: "fullName" }), field("room", "Room", "text", { required: true }), field("capacity", "Capacity", "number", { min: 1, max: 80, required: true })] },
	subject: { title: "Add a subject", eyebrow: "CURRICULUM", fields: [field("name", "Subject name", "text", { required: true }), field("code", "Subject code", "text", { required: true }), field("teacher", "Subject teacher", "select", { source: "teachers", value: "fullName", label: "fullName" }), field("classes", "Classes", "text", {}, true), field("lessons", "Lessons per week", "number", { min: 1, max: 15, required: true })] },
	attendance: { title: "Mark attendance", eyebrow: "DAILY REGISTER", fields: [field("studentId", "Student", "select", { source: "students", value: "id", label: "studentName", required: true }), field("date", "Date", "date", { required: true }), field("status", "Attendance status", "select", { options: ["Present", "Absent", "Late"], required: true }), field("note", "Note", "text", {}, true)] },
	result: { title: "Enter examination result", eyebrow: "ASSESSMENT", fields: [field("studentId", "Student", "select", { source: "students", value: "id", label: "studentName", required: true }), field("subject", "Subject", "select", { source: "subjects", value: "name", label: "name", required: true }), field("term", "Term", "select", { options: ["First Term", "Second Term", "Third Term"], required: true }), field("year", "Academic year", "text", { required: true }), field("score", "Score (0–100)", "number", { min: 0, max: 100, required: true }), field("teacher", "Teacher", "select", { source: "teachers", value: "fullName", label: "fullName" })] },
	fee: { title: "Create fee record", eyebrow: "SCHOOL ACCOUNTS", fields: [field("studentId", "Student", "select", { source: "students", value: "id", label: "studentName", required: true }), field("term", "Term", "select", { options: ["First Term", "Second Term", "Third Term"], required: true }), field("year", "Academic year", "text", { required: true }), field("amountDue", "Amount due (NGN)", "number", { min: 0, required: true }), field("amountPaid", "Amount paid (NGN)", "number", { min: 0, required: true }), field("dueDate", "Due date", "date", { required: true }), field("method", "Payment method", "select", { options: ["Bank transfer", "Cash", "Card", "Online"] })] },
	lesson: { title: "Add timetable lesson", eyebrow: "WEEKLY SCHEDULE", fields: [field("day", "Day", "select", { options: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], required: true }), field("time", "Start time", "time", { required: true }), field("className", "Class", "select", { source: "classes", value: "name", label: "name", required: true }), field("subject", "Subject", "select", { source: "subjects", value: "name", label: "name", required: true }), field("teacher", "Teacher", "select", { source: "teachers", value: "fullName", label: "fullName" }), field("room", "Room", "text", { required: true })] },
	announcement: { title: "Publish announcement", eyebrow: "SCHOOL COMMUNICATION", fields: [field("title", "Announcement title", "text", { required: true }, true), field("audience", "Audience", "select", { options: ["Everyone", "Students", "Teachers", "Parents"], required: true }), field("priority", "Priority", "select", { options: ["General", "Important"] }), field("body", "Message", "textarea", { required: true }, true)] },
	payment: { title: "Record a payment", eyebrow: "PAYMENT ENTRY", fields: [field("amount", "Payment amount (NGN)", "number", { min: 1, required: true }), field("method", "Payment method", "select", { options: ["Bank transfer", "Cash", "Card", "Online"], required: true }), field("lastPayment", "Payment date", "date", { required: true })] }
};

function idFor(type) {
	const prefix = { student: "PLS-2026", teacher: "TCH", class: "CLS", subject: "SUB", attendance: "ATT", result: "RES", fee: "FEE", lesson: "TT", announcement: "ANN" }[type] || "REC";
	const records = state[collectionByType[type]] || [];
	return `${prefix}-${String(records.length + 1).padStart(3, "0")}`;
}

function fieldOptions(config) {
	if (config.options.options) return config.options.options.map(option => ({ value: option, label: option }));
	const records = state[config.options.source] || [];
	return records.map(item => {
		const derived = { ...item, fullName: personName(item), studentName: `${personName(item)} · ${item.id}` };
		return { value: derived[config.options.value], label: derived[config.options.label] };
	});
}

function openModal(type, record = null) {
	if (currentRole() === "student" || (currentRole() === "teacher" && !["attendance", "result"].includes(type))) return;
	const schema = formSchemas[type];
	if (!schema) return;
	modalConfig = { type, record };
	document.getElementById("modalEyebrow").textContent = schema.eyebrow;
	document.getElementById("modalTitle").textContent = record ? `Edit ${schema.title.replace(/^(Add|Create|Register)\s+(a\s+)?/i, "")}` : schema.title;
	document.getElementById("saveButton").innerHTML = `${record ? "Save changes" : type === "announcement" ? "Publish announcement" : "Save record"} <span>↗</span>`;
	document.getElementById("modalBody").innerHTML = schema.fields.map(config => {
		const value = record?.[config.name] ?? (config.name === "date" || config.name === "lastPayment" ? today : config.name === "year" ? "2026/2027" : config.name === "amountPaid" ? 0 : config.name === "status" ? (type === "attendance" ? "Present" : "Active") : config.name === "audience" ? "Everyone" : config.name === "priority" ? "General" : config.name === "term" ? "First Term" : config.name === "lessons" ? 3 : config.name === "capacity" ? 30 : config.name === "method" ? "Bank transfer" : "");
		const required = config.options.required ? "required" : "";
		const constraints = ["min", "max"].filter(key => config.options[key] !== undefined).map(key => `${key}="${config.options[key]}"`).join(" ");
		let control;
		if (config.type === "select") control = `<select name="${config.name}" ${required}>${fieldOptions(config).map(option => `<option value="${escapeHtml(option.value)}" ${String(value) === String(option.value) ? "selected" : ""}>${escapeHtml(option.label)}</option>`).join("")}</select>`;
		else if (config.type === "textarea") control = `<textarea name="${config.name}" ${required}>${escapeHtml(value)}</textarea>`;
		else control = `<input name="${config.name}" type="${config.type}" value="${escapeHtml(value)}" ${required} ${constraints} ${config.type === "number" ? "step=\"1\"" : ""}>`;
		return `<div class="form-field ${config.full ? "full" : ""}"><label for="field-${config.name}">${config.label}</label>${control}</div>`;
	}).join("");
	document.querySelectorAll("#modalBody [name]").forEach(control => control.id = `field-${control.name}`);
	const overlay = document.getElementById("modalOverlay");
	overlay.classList.add("open");
	overlay.setAttribute("aria-hidden", "false");
	setTimeout(() => overlay.querySelector("input,select,textarea")?.focus(), 0);
}

function closeModal() {
	document.getElementById("modalOverlay").classList.remove("open");
	document.getElementById("modalOverlay").setAttribute("aria-hidden", "true");
	modalConfig = null;
}

function announce(message) {
	const toast = document.getElementById("toast");
	toast.textContent = message;
	toast.classList.add("show");
	clearTimeout(toastTimer);
	toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function saveModalRecord(event) {
	event.preventDefault();
	if (!modalConfig) return;
	const { type, record } = modalConfig;
	const data = Object.fromEntries(new FormData(event.currentTarget).entries());
	const collection = state[collectionByType[type]];
	if (type === "class") data.capacity = Number(data.capacity);
	if (type === "subject") data.lessons = Number(data.lessons);
	if (type === "result") {
		data.score = Number(data.score);
		if (!data.teacher) data.teacher = state.subjects.find(item => item.name === data.subject)?.teacher || "School staff";
	}
	if (type === "fee") {
		data.amountDue = Number(data.amountDue); data.amountPaid = Number(data.amountPaid);
		data.lastPayment = data.amountPaid > 0 ? today : "";
		if (data.amountPaid > data.amountDue) return announce("Payment cannot exceed the amount due.");
	}
	if (type === "attendance") data.className = studentById(data.studentId).className;
	if (type === "teacher") data.classes = data.classes || "Not assigned";
	if (type === "student") { data.status = data.status || "Active"; data.joined = record?.joined || today; }
	if (type === "announcement") { data.date = today; data.author = "School Admin"; }
	if (type === "lesson") { data.time = data.time; }
	if (type === "payment") {
		const fee = state.fees.find(item => item.id === record.id);
		const amount = Number(data.amount);
		if (fee.amountDue <= fee.amountPaid) return announce("This account has no outstanding balance.");
		if (amount > fee.amountDue - fee.amountPaid) return announce("Payment cannot exceed the outstanding balance.");
		fee.amountPaid += amount; fee.lastPayment = data.lastPayment; fee.method = data.method;
	} else if (record) Object.assign(record, data);
	else collection.push({ id: idFor(type), ...data });
	saveState(); closeModal(); renderApp(); announce(type === "announcement" ? "Announcement published." : record ? "Record updated." : "Record saved successfully.");
}

function deleteRecord(collectionName, id) {
	if (currentRole() !== "admin") return;
	const item = state[collectionName].find(record => record.id === id);
	if (!item) return;
	if (!confirm(`Delete this ${collectionName === "students" ? "student" : collectionName.slice(0, -1)} record? This cannot be undone.`)) return;
	state[collectionName] = state[collectionName].filter(record => record.id !== id);
	if (collectionName === "students") {
		for (const related of ["attendance", "results", "fees"]) state[related] = state[related].filter(record => record.studentId !== id);
	}
	saveState(); renderApp(); announce("Record deleted.");
}

function recordPayment(id) {
	const fee = state.fees.find(item => item.id === id);
	if (!fee) return;
	openModal("payment", fee);
}

function navigate(view) {
	if (!roleViews[currentRole()].includes(view)) return;
	activeView = view;
	searchTerm = "";
	renderApp();
	document.getElementById("mainContent").focus({ preventScroll: true });
	document.getElementById("sidebar").classList.remove("open");
}

document.getElementById("navigation").addEventListener("click", event => {
	const button = event.target.closest("[data-view]");
	if (button) navigate(button.dataset.view);
});

document.getElementById("mainContent").addEventListener("click", event => {
	const viewButton = event.target.closest("[data-view]");
	if (viewButton) return navigate(viewButton.dataset.view);
	const button = event.target.closest("[data-action]");
	if (!button) return;
	const { action, type, id } = button.dataset;
	if (action === "open-modal") openModal(type);
	if (action === "edit") {
		const collection = state[collectionByType[type]];
		const record = collection?.find(item => item.id === id);
		if (record) openModal(type, record);
	}
	if (action === "delete") deleteRecord(type, id);
	if (action === "payment") recordPayment(id);
	if (action === "view-student") {
		const student = state.students.find(item => item.id === id);
		if (student) openStudentProfile(student);
	}
	if (action === "print") window.print();
});

function openStudentProfile(student) {
	document.getElementById("modalEyebrow").textContent = "STUDENT PROFILE";
	document.getElementById("modalTitle").textContent = personName(student);
	document.getElementById("saveButton").style.display = "none";
	document.getElementById("modalBody").innerHTML = `<div class="profile-avatar">${initials(personName(student))}</div>${[["Student ID", student.id], ["Class", student.className], ["Date of birth", formatDate(student.dob)], ["Gender", student.gender], ["Guardian", student.guardian], ["Guardian phone", student.phone], ["Email", student.email], ["Address", student.address], ["Enrolled", formatDate(student.joined)]].map(([label, value]) => `<div class="profile-detail"><span>${label}</span><strong>${escapeHtml(value || "—")}</strong></div>`).join("")}`;
	modalConfig = null;
	const overlay = document.getElementById("modalOverlay"); overlay.classList.add("open"); overlay.setAttribute("aria-hidden", "false");
}

document.getElementById("mainContent").addEventListener("input", event => {
	if (event.target.id === "tableSearch") {
		const position = event.target.selectionStart;
		searchTerm = event.target.value;
		const focused = event.target.id;
		renderApp();
		const next = document.getElementById(focused); next?.focus(); next?.setSelectionRange(position, position);
	}
});

document.getElementById("mainContent").addEventListener("change", event => {
	const target = event.target;
	if (target.matches("#classFilter")) {
		const selected = target.value;
		const list = state.students.filter(student => `${personName(student)} ${student.id} ${student.className} ${student.guardian}`.toLowerCase().includes(searchTerm.toLowerCase()) && (!selected || student.className === selected));
		const rows = list.map(student => `<tr><td><div class="student-cell"><span class="avatar">${initials(personName(student))}</span><span><strong>${escapeHtml(personName(student))}</strong><small>${student.id}</small></span></div></td><td>${escapeHtml(student.className)}</td><td>${escapeHtml(student.gender)}</td><td>${escapeHtml(student.guardian)}<small>${escapeHtml(student.phone)}</small></td><td>${statusTag(student.status)}</td><td><button class="icon-action" title="View profile" data-action="view-student" data-id="${student.id}">↗</button>${currentRole() === "admin" ? `<button class="icon-action" title="Edit student" data-action="edit" data-type="student" data-id="${student.id}">✎</button><button class="icon-action" title="Delete student" data-action="delete" data-type="students" data-id="${student.id}">×</button>` : ""}</td></tr>`).join("");
		const tbody = document.querySelector(".table-panel tbody");
		if (tbody) tbody.innerHTML = rows || `<tr><td colspan="6"><div class="empty-state">No students in this class.</div></td></tr>`;
		const count = document.querySelector(".record-count"); if (count) count.textContent = `${list.length} records`;
	} else if (target.matches("#attendanceDateFilter, #attendanceClassFilter, #timetableDayFilter")) {
		renderApp();
	} else if (target.matches(".attendance-select")) {
		const record = state.attendance.find(item => item.id === target.dataset.attendanceId);
		if (record) { record.status = target.value; saveState(); renderApp(); announce("Attendance updated."); }
	}
});

document.getElementById("recordForm").addEventListener("submit", saveModalRecord);
document.getElementById("modalOverlay").addEventListener("click", event => {
	if (event.target.id === "modalOverlay" || event.target.closest("[data-action='close-modal']")) closeModal();
});
document.getElementById("roleSelect").addEventListener("change", () => { searchTerm = ""; renderApp(); });
document.getElementById("notificationButton").addEventListener("click", () => navigate("announcements"));
document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

renderApp();
