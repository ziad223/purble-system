/* Script.js for Purple Art Agency Portal */

const STORAGE = {
    user: 'pa_employee_user',
    tasks: 'pa_employee_tasks_from_admin_demo',
    records: 'pa_employee_work_records',
    dayReports: 'pa_employee_day_reports'
};

let currentUser = null;
let isWorking = false;
let startTimestamp = null;
let workInterval = null;
let taskFilter = 'all';
let currentView = 'dashboard';
let shouldLogoutAfterEndWork = false;

const arabicMonths = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

function uid() {
    return 'id_' + Math.random().toString(16).slice(2) + Date.now();
}

function getTasks() {
    return JSON.parse(localStorage.getItem(STORAGE.tasks)) || [];
}

function saveTasks(tasks) {
    localStorage.setItem(STORAGE.tasks, JSON.stringify(tasks));
}

function getRecords() {
    return JSON.parse(localStorage.getItem(STORAGE.records)) || [];
}

function saveRecords(records) {
    localStorage.setItem(STORAGE.records, JSON.stringify(records));
}

function getDayReports() {
    return JSON.parse(localStorage.getItem(STORAGE.dayReports)) || [];
}

function saveDayReports(reports) {
    localStorage.setItem(STORAGE.dayReports, JSON.stringify(reports));
}

function seedDemoTasks() {
    // Force update for this session to show new tasks
    if (localStorage.getItem('pa_tasks_v2_updated')) {
        if (localStorage.getItem(STORAGE.tasks)) return;
    }
    localStorage.setItem('pa_tasks_v2_updated', 'true');
    localStorage.removeItem(STORAGE.tasks); // Clear old tasks to show the new rich list

    const user = JSON.parse(localStorage.getItem(STORAGE.user));
    const userEmail = user ? user.email : 'ziad@gmail.com';

    const tasks = [
        // مهام اليوم (15 مايو)
        { id: uid(), title: 'تصميم واجهة المستخدم للوحة التحكم', description: 'بدء العمل على النماذج الأولية لصفحة الإحصائيات الجديدة.', dueDate: 'اليوم', priority: 'high', type: 'normal', status: 'not_started', employeeEmail: userEmail },
        { id: uid(), title: 'تحسين أداء الصور في الموقع', description: 'تحويل كافة الصور إلى صيغة WebP لتقليل حجم التحميل.', dueDate: 'اليوم', priority: 'medium', type: 'normal', status: 'progress', employeeEmail: userEmail },
        { id: uid(), title: 'كتابة محتوى البروفايل التقني', description: 'إعداد النص النهائي لخدمات التطوير البرمجي.', dueDate: 'اليوم', priority: 'high', type: 'urgent', status: 'not_started', employeeEmail: userEmail },
        { id: uid(), title: 'مراجعة أمان قاعدة البيانات', description: 'التأكد من تشفير كافة البيانات الحساسة للمستخدمين.', dueDate: 'اليوم', priority: 'high', type: 'urgent', status: 'not_started', employeeEmail: userEmail },

        // مهام أمس (14 مايو)
        { id: uid(), title: 'تصميم هوية بصرية لشركة العقارات', description: 'إنشاء الشعار واختيار الألوان الرسمية للمشروع الجديد.', dueDate: '14 مايو 2026', priority: 'high', type: 'normal', status: 'done', employeeEmail: userEmail },
        { id: uid(), title: 'تجهيز تصاميم السوشيال ميديا', description: 'تصميم بوستات انستجرام وفيسبوك للحملة الأسبوعية.', dueDate: '14 مايو 2026', priority: 'medium', type: 'normal', status: 'done', employeeEmail: userEmail },
        { id: uid(), title: 'مراجعة الكود النهائي للنظام', description: 'التأكد من خلو النظام من الأخطاء التقنية قبل عملية التسليم.', dueDate: '14 مايو 2026', priority: 'high', type: 'urgent', status: 'done', employeeEmail: userEmail },
        { id: uid(), title: 'اجتماع تنسيقي مع الفريق الإبداعي', description: 'مناقشة خطة العمل للأسبوع القادم وتوزيع المهام الجديدة.', dueDate: '14 مايو 2026', priority: 'medium', type: 'normal', status: 'done', employeeEmail: userEmail },
        
        // مهام 13 مايو
        { id: uid(), title: 'تعديل واجهة تطبيق الموبايل', description: 'تغيير حجم الأيقونات في صفحة الدخول.', dueDate: '13 مايو 2026', priority: 'medium', type: 'normal', status: 'done', employeeEmail: userEmail },
        { id: uid(), title: 'اجتماع العصف الذهني للمشروع', description: 'مناقشة أفكار حملة رمضان القادمة.', dueDate: '13 مايو 2026', priority: 'high', type: 'normal', status: 'done', employeeEmail: userEmail },
        { id: uid(), title: 'كتابة محتوى المدونة الأسبوعي', description: 'إعداد مقال عن اتجاهات التصميم في 2026.', dueDate: '13 مايو 2026', priority: 'low', type: 'normal', status: 'done', employeeEmail: userEmail },
        { id: uid(), title: 'تنسيق تقرير الأداء الشهري', description: 'تجميع البيانات من كافة الأقسام وإعداد العرض التقديمي.', dueDate: '13 مايو 2026', priority: 'medium', type: 'normal', status: 'done', employeeEmail: userEmail },

        // مهام 12 مايو
        { id: uid(), title: 'تحليل المنافسين لوكالة الدعاية', description: 'دراسة نقاط القوة والضعف للمنافسين.', dueDate: '12 مايو 2026', priority: 'medium', type: 'normal', status: 'done', employeeEmail: userEmail },
        { id: uid(), title: 'تجهيز ملفات الطباعة للوحات', description: 'التأكد من جودة الصور وتنسيق CMYK.', dueDate: '12 مايو 2026', priority: 'high', type: 'normal', status: 'done', employeeEmail: userEmail },
        { id: uid(), title: 'تنسيق بروفايل الشركة الجديد', description: 'تحديث سابقة الأعمال وإضافة المشاريع الأخيرة.', dueDate: '12 مايو 2026', priority: 'medium', type: 'normal', status: 'done', employeeEmail: userEmail },
        { id: uid(), title: 'ضبط إعدادات الاستضافة للموقع الجديد', description: 'نقل الملفات وتفعيل شهادة الأمان SSL.', dueDate: '12 مايو 2026', priority: 'high', type: 'normal', status: 'done', employeeEmail: userEmail },

        // مهام 11 مايو
        { id: uid(), title: 'بحث عن اتجاهات الموشن جرافيك', description: 'جمع مراجع بصرية للأعمال القادمة.', dueDate: '11 مايو 2026', priority: 'low', type: 'normal', status: 'done', employeeEmail: userEmail },
        { id: uid(), title: 'تحديث مكتبة الأيقونات الخاصة بالوكالة', description: 'إضافة أيقونات جديدة متوافقة مع الهوية البصرية.', dueDate: '11 مايو 2026', priority: 'medium', type: 'normal', status: 'done', employeeEmail: userEmail },
        { id: uid(), title: 'اختبار تجربة المستخدم لصفحة الطلبات', description: 'رصد أي عوائق قد تواجه العميل أثناء عملية الشراء.', dueDate: '11 مايو 2026', priority: 'high', type: 'normal', status: 'done', employeeEmail: userEmail },

        // مهام قادمة (16 مايو)
        { id: uid(), title: 'تجهيز عرض تقديمي للعميل الجديد', description: 'شرح فكرة الشعار والهوية البصرية المقترحة.', dueDate: '16 مايو 2026', priority: 'high', type: 'normal', status: 'not_started', employeeEmail: userEmail },
        { id: uid(), title: 'بدء تنفيذ الرسوم التوضيحية للموقع', description: 'رسم 5 أشكال توضيحية لصفحة المميزات.', dueDate: '16 مايو 2026', priority: 'medium', type: 'normal', status: 'not_started', employeeEmail: userEmail },
        { id: uid(), title: 'تنسيق اجتماع مراجعة الأسبوع', description: 'حجز القاعة وإرسال جدول الأعمال للفريق.', dueDate: '16 مايو 2026', priority: 'low', type: 'normal', status: 'not_started', employeeEmail: userEmail }
    ];

    saveTasks(tasks);
}

function checkAndSeedDailyTasks() {
    const today = todayISO();
    const isFriday = new Date().getDay() === 5;
    if (isFriday) return;

    let tasks = getTasks();
    const user = JSON.parse(localStorage.getItem(STORAGE.user));
    const userEmail = user ? user.email : 'ziad@gmail.com';

    // Check if user already has tasks for today
    const hasTodayTasks = tasks.some(t => t.employeeEmail === userEmail && t.dueDate === 'اليوم');
    
    if (!hasTodayTasks) {
        const dailySamples = [
            { title: 'مراجعة رسائل البريد الإلكتروني والرد على العملاء', desc: 'التأكد من الرد على كافة الاستفسارات المعلقة وتصنيف الطلبات الجديدة.' },
            { title: 'تحديث سجل المهام اليومي ومتابعة سير العمل', desc: 'توثيق ما تم إنجازه خلال اليوم وتحديد أولويات الغد.' },
            { title: 'اجتماع تنسيقي قصير مع الفريق الإبداعي', desc: 'مناقشة الأفكار الجديدة للمشاريع الحالية وتوزيع الأدوار.' },
            { title: 'تحسين وتنسيق ملفات التصميم للمشاريع النشطة', desc: 'تنظيم الطبقات وتسمية الملفات بشكل صحيح للطباعة أو التسليم.' }
        ];

        const newTasks = dailySamples.map(sample => ({
            id: uid(),
            title: sample.title,
            description: sample.desc,
            dueDate: 'اليوم',
            priority: Math.random() > 0.5 ? 'high' : 'medium',
            type: 'normal',
            status: 'not_started',
            employeeEmail: userEmail,
            createdAt: Date.now()
        }));

        saveTasks([...newTasks, ...tasks]);
    }
}

function seedDemoRecords() {
    if (localStorage.getItem(STORAGE.records)) return;

    saveRecords([
        {
            id: uid(),
            employeeName: 'Ziad',
            employeeEmail: 'ziad@gmail.com',
            dayName: 'الخميس',
            date: '14 مايو 2026',
            dateISO: '2026-05-14',
            startTime: '09:00 ص',
            endTime: '05:00 م',
            totalHours: '08 : 00 : 00',
            totalMs: 8 * 3600000,
            doneTasks: 4,
            report: 'تسليم جميع تصميمات الأسبوع ومراجعة الكود النهائي للنظام.',
            notes: '',
            deduction: { has: false, amount: 'لا يوجد خصم', reason: 'عمل منتظم' }
        },
        {
            id: uid(),
            employeeName: 'Ziad',
            employeeEmail: 'ziad@gmail.com',
            dayName: 'الأربعاء',
            date: '13 مايو 2026',
            dateISO: '2026-05-13',
            startTime: '08:30 ص',
            endTime: '04:30 م',
            totalHours: '08 : 00 : 00',
            totalMs: 8 * 3600000,
            doneTasks: 3,
            report: 'أنهيت تصميم البروفايل الخاص بالوكالة ورفعت الملفات على جوجل درايف.',
            notes: '',
            deduction: { has: true, amount: '100 ج', reason: 'تأخير 30 دقيقة عن الموعد' }
        },
        {
            id: uid(),
            employeeName: 'Ziad',
            employeeEmail: 'ziad@gmail.com',
            dayName: 'الثلاثاء',
            date: '12 مايو 2026',
            dateISO: '2026-05-12',
            startTime: '10:00 ص',
            endTime: '06:00 م',
            totalHours: '08 : 00 : 00',
            totalMs: 8 * 3600000,
            doneTasks: 5,
            report: 'متابعة تاسكات السوشيال ميديا وتجهيز محتوى الأسبوع القادم كاملاً.',
            notes: '',
            deduction: { has: false, amount: 'لا يوجد خصم', reason: 'عمل منتظم' }
        },
        {
            id: uid(),
            employeeName: 'Ziad',
            employeeEmail: 'ziad@gmail.com',
            dayName: 'الاثنين',
            date: '11 مايو 2026',
            dateISO: '2026-05-11',
            startTime: '09:00 ص',
            endTime: '01:00 م',
            totalHours: '04 : 00 : 00',
            totalMs: 4 * 3600000,
            doneTasks: 2,
            report: 'حضور اجتماع الفريق الصباحي وبداية العمل على هوية العميل الجديد.',
            notes: '',
            deduction: { has: true, amount: 'نصف يوم', reason: 'خروج مبكر بدون إذن' }
        }
    ]);
}

function todayISO() {
    return new Date().toISOString().split('T')[0];
}

function login() {
    const email = document.getElementById('emailInput').value.trim().toLowerCase();
    const password = document.getElementById('passwordInput').value.trim();

    if (!email || !password) {
        alert('اكتب البريد الإلكتروني وكلمة المرور');
        return;
    }

    currentUser = {
        name: email.split('@')[0].split('.')[0].charAt(0).toUpperCase() + email.split('@')[0].split('.')[0].slice(1),
        email: email
    };

    localStorage.setItem(STORAGE.user, JSON.stringify(currentUser));
    openApp();
}

function openApp() {
    const saved = localStorage.getItem(STORAGE.user);
    if (!saved) return;

    currentUser = JSON.parse(saved);
    document.getElementById('loginPage').classList.add('hidden');
    document.getElementById('appPage').classList.remove('hidden');

    if (document.getElementById('userEmailView')) document.getElementById('userEmailView').innerText = currentUser.email;
    if (document.getElementById('sidebarEmployeeName')) document.getElementById('sidebarEmployeeName').innerText = currentUser.name;
    if (document.getElementById('dashboardEmployeeName')) document.getElementById('dashboardEmployeeName').innerText = currentUser.name;
    if (document.getElementById('todayDateView')) document.getElementById('todayDateView').innerText = new Date().toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    if (document.getElementById('todayDateView2')) document.getElementById('todayDateView2').innerText = new Date().toLocaleDateString('ar-EG');

    buildYearSelect();
    switchView('dashboard');
    renderAll();
}

function logout() {
    if (isWorking) {
        shouldLogoutAfterEndWork = true;
        openModal('endDayModal');
        return;
    }
    localStorage.removeItem(STORAGE.user);
    location.reload();
}

function switchView(viewId) {
    currentView = viewId;

    document.querySelectorAll('.app-view').forEach(view => {
        view.classList.remove('active');
        if (view.id === `view-${viewId}`) view.classList.add('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.view === viewId) link.classList.add('active');
    });

    const titles = {
        dashboard: 'الرئيسية',
        tasks: 'تاسكاتي اليومية',
        monthly: 'أيام الشهر',
        hours: 'تقارير الحضور'
    };
    document.getElementById('viewTitle').innerText = titles[viewId] || 'بوابة الموظف';

    if (viewId === 'tasks') {
        checkAndSeedDailyTasks();
        setTimeout(() => {
            const section = document.getElementById('today-tasks-section');
            if (section) {
                section.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 100);
    }

    renderAll();

    if (viewId === 'monthly') {
        setTimeout(() => {
            const todayCard = document.getElementById('today-card');
            if (todayCard) {
                todayCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }, 100);
    }
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    const isHidden = sidebar.classList.contains('translate-x-full');

    if (isHidden) {
        sidebar.classList.remove('translate-x-full');
        backdrop.classList.remove('hidden');
        setTimeout(() => backdrop.classList.add('opacity-100'), 10);
        document.body.style.overflow = 'hidden';
    } else {
        closeSidebar();
    }
}

function closeSidebar() {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebarBackdrop');

    sidebar.classList.add('translate-x-full');
    backdrop.classList.remove('opacity-100');
    setTimeout(() => {
        backdrop.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }, 300);
}

function renderAll() {
    renderSummary();
    renderTasks();
    renderLatestTasks();
    renderMonthDays();
    renderPerformance();
    renderRecords();
}

function renderSummary() {
    const records = myRecords();
    const tasks = myTasks();
    const totalMs = records.reduce((sum, record) => sum + (record.totalMs || 0), 0);

    document.getElementById('summaryCards').innerHTML = `
      ${summaryCard('حالة العمل', isWorking ? 'نشط الآن' : 'غير نشط', isWorking ? 'text-green-600' : 'text-slate-700', 'fa-circle-play')}
      ${summaryCard('تاسكات اليوم', tasks.length + ' مهمة', 'text-main', 'fa-list-check')}
      ${summaryCard('تاسكات خلصت', tasks.filter(t => t.status === 'done').length + ' مهمة', 'text-green-600', 'fa-check-double')}
      ${summaryCard('إجمالي الساعات', formatTimeSimple(totalMs), 'text-main', 'fa-clock')}
    `;

    const badge = document.getElementById('workStateBadge');
    badge.innerText = isWorking ? 'نشط الآن' : 'غير نشط';
    badge.className = isWorking
        ? 'text-[10px] font-black uppercase tracking-widest text-green-600'
        : 'text-[10px] font-black uppercase tracking-widest text-slate-400';
}

function summaryCard(label, value, valueClass, icon) {
    return `
      <div class="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm card-hover">
        <div class="flex items-center justify-between mb-4">
          <div class="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-main/60">
            <i class="fa-solid ${icon}"></i>
          </div>
        </div>
        <p class="text-xs text-slate-400 font-bold uppercase tracking-widest">${label}</p>
        <h3 class="text-2xl font-black mt-1 ${valueClass}">${value}</h3>
      </div>
    `;
}

function myTasks() {
    return getTasks().filter(task => task.employeeEmail === currentUser.email);
}

function myRecords() {
    return getRecords().filter(record => record.employeeEmail === currentUser.email);
}

function renderTasks() {
    let tasks = myTasks();

    if (taskFilter !== 'all') {
        tasks = tasks.filter(task => task.status === taskFilter);
    }

    const grid = document.getElementById('tasksGrid');

    if (!tasks.length) {
        grid.innerHTML = `<div class="xl:col-span-3 bg-white rounded-3xl p-12 text-center text-slate-400 border border-slate-100 border-dashed">
        <i class="fa-solid fa-folder-open text-4xl mb-4 opacity-20"></i>
        <p class="font-black">لا يوجد تاسكات في هذا القسم</p>
      </div>`;
        return;
    }

    // Grouping tasks by dueDate
    const groups = {};
    tasks.forEach(task => {
        const key = task.dueDate || 'قريباً';
        if (!groups[key]) groups[key] = [];
        groups[key].push(task);
    });

    // Simple sort: 'أمس' then 'اليوم' should be in correct order for the timeline
    const keys = Object.keys(groups).sort((a, b) => {
        if (a === 'أمس') return -1;
        if (b === 'أمس') return 1;
        if (a === 'اليوم') return 1;
        if (b === 'اليوم') return -1;
        return 0; 
    });

    let html = '';
    keys.forEach(key => {
        const isToday = key === 'اليوم';
        const isYesterday = key === 'أمس';
        html += `
            <div id="${isToday ? 'today-tasks-section' : ''}" class="col-span-full mb-4">
                <div class="flex items-center gap-4 mb-6">
                    <h3 class="font-black text-lg px-6 py-2 bg-white border border-slate-100 rounded-2xl shadow-sm text-ink flex items-center gap-3">
                        <i class="fa-solid ${isToday ? 'fa-calendar-check text-main' : 'fa-calendar-day text-slate-300'}"></i>
                        ${isToday ? 'مهام اليوم' : isYesterday ? 'مهام أمس' : key}
                    </h3>
                    <div class="h-px bg-slate-100 flex-1"></div>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    ${groups[key].map(task => taskCard(task)).join('')}
                </div>
            </div>
        `;
    });

    grid.innerHTML = html;
}

function renderLatestTasks() {
    const tasks = myTasks().slice(0, 3);
    const container = document.getElementById('latestTasks');

    if (!tasks.length) {
        container.innerHTML = '<p class="text-center text-slate-400 py-4">لا يوجد تاسكات مسندة حالياً</p>';
        return;
    }

    container.innerHTML = tasks.map(task => `
      <div class="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
        <div class="flex items-center gap-4">
          <div class="w-2 h-2 rounded-full ${task.status === 'done' ? 'bg-green-500' : 'bg-amber-500'}"></div>
          <div>
            <h4 class="font-black text-sm text-ink">${task.title}</h4>
            <p class="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">${task.dueDate || 'قريباً'}</p>
          </div>
        </div>
        ${statusBadge(task.status)}
      </div>
    `).join('');
}

function taskCard(task) {
    return `
      <div class="bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm card-hover flex flex-col justify-between h-full">
        <div>
          <div class="flex items-start justify-between gap-3 mb-6">
            ${task.type === 'urgent'
                    ? '<span class="bg-red-50 text-red-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">مهمة عاجلة</span>'
                    : ''
                }
            ${task.priority === 'high'
                    ? '<span class="bg-red-50 text-red-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">أولوية عالية</span>'
                    : ''
                }
          </div>

          <h3 class="font-black text-xl text-ink leading-tight">${task.title}</h3>
          <p class="text-sm text-slate-500 leading-relaxed mt-3 mb-6">${task.description || 'لا يوجد وصف مضاف لهذه المهمة.'}</p>
        </div>

        <div>
          <div class="flex items-center justify-between text-xs font-black pt-4 border-t border-slate-50 mb-6">
            <span class="text-slate-400"><i class="fa-solid fa-calendar-day ml-2"></i>${task.dueDate || 'قريباً'}</span>
            ${statusBadge(task.status)}
          </div>

          <div class="grid grid-cols-2 gap-2">
            <button onclick="updateTaskStatus('${task.id}', 'progress')" class="bg-slate-50 hover:bg-main hover:text-white rounded-xl py-3 text-[10px] font-black uppercase tracking-widest transition-all">بدء التنفيذ</button>
            <button onclick="updateTaskStatus('${task.id}', 'done')" class="bg-slate-50 hover:bg-green-600 hover:text-white rounded-xl py-3 text-[10px] font-black uppercase tracking-widest transition-all">إتمام المهمة</button>
          </div>
        </div>
      </div>
    `;
}

function setTaskFilter(filter) {
    taskFilter = filter;
    document.querySelectorAll('.task-filter-btn').forEach(btn => {
        btn.className = btn.dataset.filter === filter
            ? 'task-filter-btn bg-main text-white px-4 py-2 rounded-xl font-black text-sm whitespace-nowrap'
            : 'task-filter-btn text-slate-600 px-4 py-2 rounded-xl font-black text-sm whitespace-nowrap';
    });
    renderTasks();
}

function updateTaskStatus(id, status) {
    const tasks = getTasks().map(task => task.id === id ? { ...task, status, updatedAt: Date.now() } : task);
    saveTasks(tasks);
    renderAll();
}

function buildYearSelect() {
    const select = document.getElementById('yearSelect');
    const currentYear = new Date().getFullYear();
    select.innerHTML = '';

    for (let year = currentYear - 1; year <= currentYear + 1; year++) {
        select.innerHTML += `<option value="${year}" ${year === currentYear ? 'selected' : ''}>${year}</option>`;
    }

    document.getElementById('monthSelect').value = new Date().getMonth();
}

function renderMonthDays() {
    const month = Number(document.getElementById('monthSelect').value);
    const year = Number(document.getElementById('yearSelect').value);
    const daysCount = new Date(year, month + 1, 0).getDate();
    const reports = getDayReports().filter(report => report.employeeEmail === currentUser.email);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const grid = document.getElementById('monthDaysGrid');
    let html = '';

    for (let day = 1; day <= daysCount; day++) {
        const date = new Date(year, month, day);
        const iso = localDateISO(date);
        const dayName = date.toLocaleDateString('ar-EG', { weekday: 'long' });
        const report = reports.find(item => item.dateISO === iso);
        const isFriday = date.getDay() === 5;

        const checkDate = new Date(year, month, day);
        checkDate.setHours(0, 0, 0, 0);
        const isPast = checkDate < today;
        const isToday = iso === localDateISO(today);

        const locked = isFriday || isPast;

        html += `
        <div ${isToday ? 'id="today-card"' : ''} class="bg-white border border-slate-100 rounded-[32px] p-6 shadow-sm flex flex-col justify-between ${isToday ? 'ring-2 ring-main/20 border-main/20' : ''} ${locked ? 'opacity-60 grayscale' : 'ring-2 ring-transparent hover:ring-main/5 transition-all'}">
          <div>
            <div class="flex items-center justify-between gap-3 mb-6">
              <div>
                <div class="flex items-center gap-2">
                    <h4 class="font-black text-lg text-ink">${dayName}</h4>
                    ${isToday ? '<span class="bg-main text-white text-[8px] px-2 py-0.5 rounded-full font-black uppercase">اليوم</span>' : ''}
                </div>
                <p class="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">${day} ${arabicMonths[month]} ${year}</p>
              </div>
              ${isFriday
                ? '<span class="bg-red-50 text-red-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">إجازة</span>'
                : isPast
                    ? '<span class="bg-slate-50 text-slate-400 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">يوم سابق</span>'
                    : report
                        ? '<span class="bg-green-50 text-green-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">تم التوثيق</span>'
                        : '<span class="bg-main/5 text-main px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">مفتوح</span>'
            }
            </div>

            <textarea id="day_${iso}" rows="3" 
              ${locked ? 'disabled' : ''}
              placeholder="${isFriday ? 'يوم الجمعة إجازة' : isPast ? 'انتهى موعد التوثيق' : 'ماذا ستنجز اليوم؟...'}" 
              class="w-full rounded-2xl border border-slate-100 bg-slate-50/50 p-4 text-sm outline-none focus:border-main focus:bg-white transition-all resize-none"
            >${report ? report.text : (isFriday ? 'إجازة' : '')}</textarea>
          </div>

          <button onclick="saveDayReport('${iso}', '${dayName}', '${day} ${arabicMonths[month]} ${year}')" 
            ${locked ? 'disabled' : ''}
            class="w-full mt-6 ${locked ? 'bg-slate-100 text-slate-300' : 'bg-soft hover:bg-main hover:text-white text-main'} rounded-2xl py-3 font-black text-xs uppercase tracking-widest transition-all">
            ${isFriday ? 'إجازة' : isPast ? 'مغلق' : 'حفظ التقرير'}
          </button>
        </div>
      `;
    }

    grid.innerHTML = html;
}

function saveDayReport(dateISO, dayName, dateText) {
    const input = document.getElementById(`day_${dateISO}`);
    const text = input.value.trim();

    if (!text) {
        alert('الرجاء كتابة التقرير أولاً');
        return;
    }

    let reports = getDayReports();
    const oldIndex = reports.findIndex(item => item.employeeEmail === currentUser.email && item.dateISO === dateISO);

    const report = {
        id: oldIndex >= 0 ? reports[oldIndex].id : uid(),
        employeeEmail: currentUser.email,
        employeeName: currentUser.name,
        dateISO,
        dayName,
        dateText,
        text,
        updatedAt: Date.now()
    };

    if (oldIndex >= 0) reports[oldIndex] = report;
    else reports.unshift(report);

    saveDayReports(reports);
    renderMonthDays();
}

function localDateISO(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function renderPerformance() {
    const records = myRecords();
    const totalMs = records.reduce((sum, record) => sum + (record.totalMs || 0), 0);
    const best = records.length ? [...records].sort((a, b) => b.totalMs - a.totalMs)[0] : null;

    document.getElementById('performanceCards').innerHTML = `
      ${performanceCard('أفضل إنجاز', best ? `${best.totalHours}` : '00:00', 'fa-trophy')}
      ${performanceCard('إجمالي الساعات', records.length ? formatTimeSimple(totalMs) : '0س 0د', 'fa-chart-pie')}
      ${performanceCard('تاسكات مكتملة', records.reduce((sum, r) => sum + (r.doneTasks || 0), 0) + ' مهمة', 'fa-check-double')}
    `;
}

function performanceCard(label, value, icon) {
    return `
      <div class="flex items-center gap-4 p-4 bg-white/10 rounded-2xl border border-white/10">
        <div class="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-gold">
          <i class="fa-solid ${icon}"></i>
        </div>
        <div>
          <p class="text-[10px] text-white/50 font-black uppercase tracking-widest">${label}</p>
          <h4 class="font-black text-white">${value}</h4>
        </div>
      </div>
    `;
}

function startWork() {
    if (isWorking) return;

    isWorking = true;
    startTimestamp = Date.now();

    document.getElementById('timerView').innerText = '00 : 00 : 00';
    document.getElementById('startBtn').disabled = true;
    document.getElementById('endBtn').disabled = false;

    workInterval = setInterval(() => {
        document.getElementById('timerView').innerText = formatTime(Date.now() - startTimestamp);
    }, 1000);

    renderSummary();
}

function openEndDayModal() {
    if (!isWorking) return;
    openModal('endDayModal');
}

function endWork() {
    const report = document.getElementById('dailyReportInput').value.trim();
    const notes = document.getElementById('dailyNotesInput').value.trim();

    if (!report) {
        alert('الرجاء كتابة تقرير اليوم قبل الإنهاء');
        return;
    }

    clearInterval(workInterval);

    const endTimestamp = Date.now();
    const totalMs = endTimestamp - startTimestamp;
    const doneTasks = myTasks().filter(task => task.status === 'done').length;

    const record = {
        id: uid(),
        employeeName: currentUser.name,
        employeeEmail: currentUser.email,
        dayName: new Date().toLocaleDateString('ar-EG', { weekday: 'long' }),
        date: new Date().toLocaleDateString('ar-EG'),
        dateISO: todayISO(),
        startTime: new Date(startTimestamp).toLocaleTimeString('ar-EG'),
        endTime: new Date(endTimestamp).toLocaleTimeString('ar-EG'),
        totalHours: formatTime(totalMs),
        totalMs,
        doneTasks,
        report,
        notes,
        deduction: { has: false, amount: 'لا يوجد خصم', reason: 'عمل منتظم' }
    };

    const records = getRecords();
    records.unshift(record);
    saveRecords(records);

    saveAutoDayReport(record);

    isWorking = false;
    startTimestamp = null;

    document.getElementById('timerView').innerText = '00 : 00 : 00';
    document.getElementById('startBtn').disabled = false;
    document.getElementById('endBtn').disabled = true;
    document.getElementById('dailyReportInput').value = '';
    document.getElementById('dailyNotesInput').value = '';

    closeModal('endDayModal');
    renderAll();

    if (shouldLogoutAfterEndWork) {
        localStorage.removeItem(STORAGE.user);
        location.reload();
    }
}

function saveAutoDayReport(record) {
    let reports = getDayReports();
    const oldIndex = reports.findIndex(item => item.employeeEmail === currentUser.email && item.dateISO === record.dateISO);

    const report = {
        id: oldIndex >= 0 ? reports[oldIndex].id : uid(),
        employeeEmail: currentUser.email,
        employeeName: currentUser.name,
        dateISO: record.dateISO,
        dayName: record.dayName,
        dateText: record.date,
        text: record.report,
        updatedAt: Date.now()
    };

    if (oldIndex >= 0) reports[oldIndex] = report;
    else reports.unshift(report);

    saveDayReports(reports);
}

function renderRecords() {
    const records = myRecords();
    const body = document.getElementById('recordsBody');

    if (!records.length) {
        body.innerHTML = `<tr><td colspan="7" class="p-20 text-center text-slate-300 border-none">
        <div class="flex flex-col items-center">
          <div class="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
            <i class="fa-solid fa-folder-open text-3xl opacity-20"></i>
          </div>
          <p class="font-black text-lg">لا يوجد سجل ساعات متاح</p>
          <p class="text-sm mt-1">ابدأ يوم عملك الأول ليظهر السجل هنا</p>
        </div>
      </td></tr>`;
        return;
    }

    body.innerHTML = records.map((record, index) => `
      <tr class="group hover:bg-slate-50/50 transition-all duration-300 border-b border-slate-100 last:border-0">
        <td class="p-6 font-black text-slate-300 group-hover:text-main transition-colors text-sm border-l border-slate-200 last:border-0">${index + 1}</td>
        <td class="p-6 whitespace-nowrap border-l border-slate-200 last:border-0">
          <div class="flex flex-col">
            <span class="font-black text-ink text-base leading-tight">${record.dayName}</span>
            <span class="text-[11px] text-slate-400 font-bold mt-1 tracking-wide">${record.date}</span>
          </div>
        </td>
        <td class="p-6 whitespace-nowrap border-l border-slate-200 last:border-0">
          <div class="flex items-center gap-3 bg-slate-50/50 px-4 py-2 rounded-2xl border border-slate-100 group-hover:bg-white transition-all">
            <div class="flex items-center gap-2">
              <span class="text-[9px] text-slate-400 font-black uppercase">من</span>
              <span class="font-bold text-slate-700 text-sm">${record.startTime}</span>
            </div>
            <div class="h-3 w-px bg-slate-200"></div>
            <div class="flex items-center gap-2">
              <span class="text-[9px] text-slate-400 font-black uppercase">إلى</span>
              <span class="font-bold text-slate-700 text-sm">${record.endTime}</span>
            </div>
          </div>
        </td>
        <td class="p-6 border-l border-slate-200 last:border-0 text-center whitespace-nowrap">
          <div class="inline-flex items-center gap-2 bg-soft text-main px-4 py-2 rounded-2xl font-black text-sm shadow-sm shadow-purple-50">
            <i class="fa-solid fa-clock text-[10px] opacity-50"></i>
            ${formatTimeSimple(record.totalMs)}
          </div>
        </td>
        <td class="p-6 border-l border-slate-200 last:border-0">
          <div class="min-w-[350px]">
            <p class="text-sm text-slate-500 leading-relaxed group-hover:text-ink transition-colors cursor-help" title="${record.report}">
              ${record.report}
            </p>
          </div>
        </td>
        <td class="p-6 border-l border-slate-200 last:border-0 text-center whitespace-nowrap">
          ${record.deduction && record.deduction.has 
            ? `
              <span class="bg-red-50 text-red-600 px-4 py-1.5 rounded-xl font-black text-[10px] uppercase tracking-widest border border-red-100">
                خصم ${record.deduction.amount}
              </span>
            `
            : `
              <span class="bg-green-50 text-green-600 px-4 py-1.5 rounded-xl font-black text-[10px] uppercase tracking-widest border border-green-100">
                لا يوجد خصم
              </span>
            `
          }
        </td>
        <td class="p-6 last:border-0 text-center">
          ${record.deduction && record.deduction.has 
            ? `<span class="text-[11px] text-slate-500 font-bold whitespace-nowrap">${record.deduction.reason}</span>`
            : `<span class="text-[11px] text-slate-300 font-bold">---</span>`
          }
        </td>
      </tr>
    `).join('');
}

function clearMyRecords() {
    if (!confirm('هل أنت متأكد من مسح سجل ساعاتك؟')) return;

    const filtered = getRecords().filter(record => record.employeeEmail !== currentUser.email);
    saveRecords(filtered);
    renderAll();
}

function priorityText(priority) {
    const map = {
        high: 'أولوية عالية',
        medium: 'أولوية متوسطة',
        low: 'أولوية منخفضة'
    };
    return map[priority] || 'أولوية عادية';
}

function priorityClass(priority) {
    return priority === 'high'
        ? 'bg-red-50 text-red-600'
        : priority === 'medium'
            ? 'bg-amber-50 text-amber-700'
            : 'bg-slate-100 text-slate-600';
}

function statusBadge(status) {
    const map = {
        not_started: '<span class="bg-slate-100 text-slate-500 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">بانتظار البدء</span>',
        todo: '<span class="bg-amber-50 text-amber-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">انتظار</span>',
        progress: '<span class="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">قيد التنفيذ</span>',
        done: '<span class="bg-green-50 text-green-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">مكتملة</span>'
    };
    return map[status] || map.not_started;
}

function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
    const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
    const seconds = String(totalSeconds % 60).padStart(2, '0');
    return `${hours} : ${minutes} : ${seconds}`;
}

function formatTimeSimple(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    return `${hours}س ${minutes}د`;
}

function openModal(id) {
    const modal = document.getElementById(id);
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeModal(id) {
    if (id === 'endDayModal') shouldLogoutAfterEndWork = false;
    const modal = document.getElementById(id);
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// Global Initialization
seedDemoTasks();
localStorage.removeItem(STORAGE.records); 
seedDemoRecords();
openApp();
