# Source of the portfolio's built-in content.
# Run:  python3 tools/content.py   -> writes public/assets/data.js and supabase/seed.sql
import json, os

def T(ar, en): return {"ar": ar, "en": en}
def L(ar, en): return {"ar": ar, "en": en}   # lists: one item per entry

PROFILE = {
  "name": T("مصطفى ربيع", "Mostafa Rabie"),
  "role": T("أبني أنظمة إدارة الشركات وأحلل بياناتها", "I build the systems companies run on, and read the data they produce"),
  "headline": T("شغل شركتك كله في نظام واحد بتفهمه.", "Your whole operation, in one system you understand."),
  "intro": T(
    "من 2022 وأنا ببني أنظمة تشغيل كاملة لشركات في مصر والإمارات والسعودية: مقاولات، مكاتب هندسية، مكافحة حريق، شحن وتوصيل، مستشفيات، صيدليات، مصانع ومخازن. كل نظام بيتعمل على مقاس طريقة شغل الشركة، بالعربي والإنجليزي، ويشتغل من الكمبيوتر والموبايل. وبحول بيانات الشركة لتقارير ولوحات Power BI توضح فين الفلوس بتدخل وفين بتضيع.",
    "Since 2022 I have built complete operating systems for companies in Egypt, the UAE and Saudi Arabia: contracting, engineering offices, fire protection, shipping and delivery, hospitals, pharmacies, factories and warehouses. Each one is shaped around how the company already works, in Arabic and English, on desktop and phone. I also turn company data into reports and Power BI dashboards that show where money comes in and where it leaks."),
  "location": T("دبي، الإمارات. وأشتغل عن بُعد مع أي دولة", "Dubai, UAE. Working remotely with any country"),
  "available": T("متاح لمشروعات جديدة", "Taking new projects"),
  "since": 2022,
}
CONTACT = {
  "email": "rabie5453@gmail.com",
  "whatsapp": "971543321519",
  "phone": "+971 54 332 1519",
  "linkedin": "https://www.linkedin.com/in/mostafa-rabie-475179180",
}

CATS = [
  {"id": "build",   "name": T("إنشاءات وهندسة وعقارات", "Construction, engineering & property")},
  {"id": "field",   "name": T("فرق ميدانية ولوجستيات", "Field teams & logistics")},
  {"id": "health",  "name": T("صحة وأدوية", "Healthcare & pharma")},
  {"id": "trade",   "name": T("تجارة ومخازن ومحلات", "Trading, stock & retail")},
  {"id": "service", "name": T("خدمات وضيافة", "Services & hospitality")},
]

P = []
def proj(**k): P.append(k)

# ------------------------------------------------------------------ live, with a demo
proj(slug="zawaya", cat="build", platform="web", status="live", year="2026", accent="#17323A", featured=True,
  name=T("زوايا: نظام إدارة المكاتب الهندسية", "Zawaya: engineering office management"),
  client=T("منتج للمكاتب الهندسية في أي دولة", "A product for engineering offices in any country"),
  summary=T("المشاريع ومراحلها، المخططات وإصداراتها، التراخيص، الإشراف على الموقع، العقود والفواتير وساعات المهندسين وربحية كل مشروع. كل مكتب ليه بياناته المعزولة، والعميل ليه بوابة يتابع منها.",
            "Projects and stages, drawings and revisions, permits, site supervision, contracts, invoices, engineer hours and the profit of every project. Each office's data is isolated, and its clients get their own portal."),
  problem=T("المكتب الهندسي بيشتغل على شيتات وواتساب: مين ماسك أنهي مرحلة، المخطط اتعدّل كام مرة، العميل دفع ولا لأ، والمشروع كسبان ولا خسران. الإجابة بتيجي متأخرة أو مبتجيش.",
            "Engineering offices run on spreadsheets and WhatsApp: who holds which stage, how many times a drawing changed, whether the client paid, whether a project makes or loses money. The answers come late or not at all."),
  solution=T("نظام واحد يربط المشروع بمراحله ومهامه ومخططاته وعقده وفواتيره وساعات الفريق عليه. اعتماد المخططات بإصدارات، تراخيص البلدية بمتابعتها، زيارات الموقع والملاحظات، وبوابة للعميل يشوف فيها اللي يخصه بس. ومعمول كمنتج: مكاتب كتير على نفس النظام وكل واحد في مساحته.",
            "One system ties each project to its stages, tasks, drawings, contract, invoices and team hours. Drawing approvals with revisions, municipality permits with follow-up, site visits and snags, and a client portal that shows only what belongs to the client. Built as a product: many offices on one platform, each in its own space."),
  outcomes=L(["ربحية كل مشروع ظاهرة من ساعات المهندسين والمصروفات والتحصيل", "كل مخطط ليه سجل إصدارات واعتماد", "حساب تجربة للعميل بيتعمل في دقيقة"],
             ["Profit per project from engineer hours, expenses and collections", "Every drawing keeps its revisions and approvals", "A customer trial account in one minute"]),
  modules=L(["المشاريع والمراحل والمهام", "المخططات والإصدارات والاعتماد", "تراخيص البلدية", "الإشراف على الموقع والملاحظات", "التشطيبات واختيارات العميل", "العقود والدفعات والفواتير", "ساعات المهندسين وتكلفتها", "بوابة العميل", "التقارير والربحية", "صلاحيات لكل دور"],
            ["Projects, stages and tasks", "Drawings, revisions and approval", "Municipality permits", "Site supervision and snags", "Finishes and client selections", "Contracts, installments and invoices", "Engineer hours and their cost", "Client portal", "Reports and profitability", "Permissions per role"]),
  demo={"url": "https://zawaya-office.mrabie.workers.dev", "user": T("demo@zawaya.demo", "demo-en@zawaya.demo"), "pass": "TryZawaya#26",
        "note": T("مكتب تجريبي فيه 4 مشاريع وبيانات وهمية. الحساب العربي والإنجليزي منفصلين.", "A sample office with 4 projects and made-up data. Arabic and English accounts are separate.")},
  videos=[{"lang": "ar", "src": "media/zawaya/zawaya-ar.mp4", "poster": "media/zawaya/poster.jpg", "title": T("جولة في زوايا", "A tour of Zawaya")}],
  shots=[{"src": "media/zawaya/%s.webp" % n, "kind": k, "cap": T(a, e)} for n, k, a, e in [
    ("d_home", "desktop", "لوحة المكتب", "Office dashboard"), ("d_project", "desktop", "صفحة المشروع", "Project page"),
    ("d_plan", "desktop", "المراحل والجدول", "Stages and plan"), ("d_drawings", "desktop", "المخططات والإصدارات", "Drawings and revisions"),
    ("d_finance", "desktop", "العقود والتحصيل", "Contracts and collections"), ("d_permits", "desktop", "التراخيص", "Permits"),
    ("m_home", "phone", "على الموبايل", "On the phone"), ("m_project", "phone", "المشروع من الموبايل", "Project on the phone"),
    ("m_portal", "phone", "بوابة العميل", "Client portal"), ("m_site", "phone", "زيارة الموقع", "Site visit")]]
)
proj(slug="bunyan", cat="build", platform="web", status="live", year="2026", accent="#8A5A1F", featured=True,
  name=T("بُنيان: نظام إدارة شركات المقاولات", "Bunyan: contracting company ERP"),
  client=T("شركات مقاولات", "Contracting companies"),
  summary=T("المشروعات والمقايسات والجدول الزمني، المستخلصات والتحصيل، المناقصات وعروض الأسعار، خطابات الضمان، مقاولو الباطن، المخازن والمعدات، الحضور والرواتب، الخزينة والشيكات والحسابات.",
            "Projects, bills of quantities and schedules, progress invoices and collections, tenders and quotations, bank guarantees, subcontractors, stores and equipment, attendance and payroll, treasury, cheques and accounts."),
  problem=T("كل موقع ليه شيت، والمستخلصات بتتحسب يدوي، وتكلفة المشروع الحقيقية ما بتبانش غير بعد ما يخلص.",
            "Every site had its own spreadsheet, progress invoices were calculated by hand, and the true cost of a project only showed up after it ended."),
  solution=T("نظام واحد بصلاحيات: الموقع يسجل اليوميات والمواد، الحسابات تطلع المستخلص والفاتورة بالضريبة، والمدير يشوف الميزانية مقابل المصروف لكل مشروع يوم بيوم. القيود والمخزون بتتحسب جوه قاعدة البيانات نفسها، ونسخة احتياطية كاملة كل ليلة.",
            "One system with permissions: sites log daily work and materials, accounts issue progress invoices with VAT, and the owner sees budget against spend for every project daily. Ledger and stock rules run inside the database itself, with a full backup every night."),
  outcomes=L(["تكلفة كل مشروع ظاهرة يوميًا", "المستخلص بيطلع من النظام بدل الحساب اليدوي", "يشتغل كتطبيق على الموبايل"],
             ["Project cost visible every day", "Progress invoices come out of the system", "Installs as an app on the phone"]),
  modules=L(["المشروعات والمقايسات", "الجدول الزمني", "المستخلصات والتحصيل", "المناقصات وعروض الأسعار", "خطابات الضمان", "مقاولو الباطن", "المشتريات والمخازن", "المعدات", "الحضور والرواتب", "الخزينة والشيكات", "الحسابات والتقارير", "نسخ احتياطي ليلي"],
            ["Projects and bills of quantities", "Schedule", "Progress invoices and collections", "Tenders and quotations", "Bank guarantees", "Subcontractors", "Purchasing and stores", "Equipment", "Attendance and payroll", "Treasury and cheques", "Accounts and reports", "Nightly backup"]),
  demo={"url": "https://bunyan-erp.mrabie.workers.dev", "user": "", "pass": "", "note": T("التجربة بتتفتح عند الطلب", "Trial opened on request")},
  videos=[], shots=[]
)
proj(slug="riser", cat="build", platform="web", status="live", year="2026", accent="#7C1A15", featured=True,
  name=T("رايزر: نظام شركات مكافحة الحريق", "Riser: ERP for fire protection companies"),
  client=T("شركات مكافحة وحماية من الحريق في الإمارات", "Fire fighting and fire protection companies in the UAE"),
  summary=T("من أول العميل المحتمل وعرض السعر، للمشروع والتعديلات والاعتمادات، لعقود الصيانة السنوية وأوامر الشغل وشهادات الفحص، للمخازن والمشتريات والحسابات والموظفين والرواتب.",
            "From lead and quotation, to project, variations and submittals, to annual maintenance contracts, service jobs and inspection certificates, to stock, purchasing, finance, staff and payroll."),
  problem=T("شركة الحريق بتدير مشاريع تركيب وعقود صيانة وفحوصات دورية في نفس الوقت، وكل واحدة ليها مستنداتها ومواعيدها، والتجديد بيفوت والفني بيشتغل من غير ما المكتب يعرف.",
            "A fire company runs installation projects, maintenance contracts and periodic inspections at once, each with its own documents and dates. Renewals get missed and technicians work without the office knowing."),
  solution=T("دورة كاملة مترابطة: عرض السعر يتحول لمشروع، العقد السنوي يولّد زيارات الصيانة لوحده، الفني يقفل أمر الشغل ويطلع شهادة الفحص من الموقع، والمخزن يستلم من غير ما يشوف الأسعار. صلاحيات دقيقة لكل دور، وحقول تقدر تضيفها بنفسك.",
            "One connected cycle: a quotation becomes a project, an annual contract generates its maintenance visits, the technician closes the job and issues the inspection certificate on site, and the storekeeper receives goods without seeing prices. Fine-grained permissions per role, and fields you can add yourself."),
  outcomes=L(["تجديدات عقود الصيانة ما بتفوتش", "شهادة الفحص بتطلع من الموقع", "حسابات كاملة: قيود، تسويات بنكية، أصول ثابتة"],
             ["Maintenance renewals are not missed", "Inspection certificates issued on site", "Full accounting: journals, bank reconciliation, fixed assets"]),
  modules=L(["العملاء والمواقع", "العملاء المحتملون وعروض الأسعار", "المشاريع والتعديلات والاعتمادات", "عقود الصيانة السنوية", "أوامر الشغل والفنيين", "الأصول وشهادات الفحص", "الأصناف والمخازن والحركات", "الموردون وأوامر الشراء", "الفواتير والإشعارات الدائنة والتحصيل", "المصروفات والقيود والتسويات البنكية", "الأصول الثابتة", "الموظفون والإجازات والرواتب"],
            ["Customers and sites", "Leads and quotations", "Projects, variations and submittals", "Annual maintenance contracts", "Service jobs and technicians", "Assets and inspection certificates", "Items, warehouses and stock moves", "Suppliers and purchase orders", "Invoices, credit notes and receipts", "Expenses, journals and bank reconciliation", "Fixed assets", "Employees, leave and payroll"]),
  demo={"url": "/demo/riser/", "user": "", "pass": "", "open": True,
        "note": T("من غير تسجيل دخول. شركة تجريبية ببيانات وهمية، وأي تعديل بيفضل في المتصفح بتاعك بس. غيّر الدور من أعلى الشاشة عشان تشوف النظام بعين الفني أو المخزن.",
                  "No sign-in needed. A sample company with made-up data; any change stays in your browser only. Switch the role at the top to see the system as a technician or storekeeper.")},
  videos=[{"lang": l, "src": "media/riser/riser-%s.mp4" % l, "poster": "media/riser/poster-%s.jpg" % l, "title": T("جولة في رايزر", "A tour of Riser")} for l in ("ar", "en")],
  shots=[{"src": "media/riser/%s_%s.webp" % (n, l), "kind": k, "lang": l, "cap": T(a, e)} for l in ("ar", "en") for n, k, a, e in [
    ("dashboard", "desktop", "الأسبوع والمتأخر والفلوس", "The week, what is overdue, the money"), ("quote", "desktop", "عرض السعر وهامش الربح", "Quotation and margin"),
    ("contracts", "desktop", "عقود الصيانة السنوية", "Annual maintenance contracts"), ("job", "desktop", "أمر الشغل وقائمة الفحص", "Service job and checklist"),
    ("stock", "desktop", "المخزون لكل مخزن", "Stock per warehouse"), ("invoices", "desktop", "الفواتير الضريبية", "Tax invoices"),
    ("reports", "desktop", "التقارير", "Reports"), ("tech", "desktop", "شاشة الفني", "The technician's screen"),
    ("m_home", "phone", "على الموبايل", "On the phone"), ("m_jobs", "phone", "أوامر الشغل", "Service jobs"), ("m_contracts", "phone", "العقود", "Contracts")]]
)
proj(slug="maydan", cat="field", platform="mobile-web", status="live", year="2026", accent="#1D5C4A", featured=True,
  name=T("ميدان: متابعة المناديب بالـ GPS", "Maydan: GPS tracking for field reps"),
  client=T("شركات عندها مناديب مبيعات أو زيارات ميدانية", "Companies with sales reps or field visits"),
  summary=T("الزيارة بصورة حية وموقع GPS، خط سير المندوب طول اليوم، تنبيهات ذكية، خطط الزيارات، التارجت والمصروفات والتقارير. والمدير شايف الفريق كله على الخريطة لحظة بلحظة.",
            "Visits with a live photo and GPS location, each rep's route through the day, smart alerts, visit plans, targets, expenses and reports. The manager sees the whole team on a live map."),
  problem=T("المدير ما يعرفش المندوب راح فعلًا ولا لأ، والزيارة بتتسجل من البيت، وخط السير مش معروف، والتقارير بتتجمع آخر الشهر.",
            "Managers cannot tell whether a rep really visited, visits get logged from home, routes are unknown, and reports are gathered at month end."),
  solution=T("الزيارة ما تتسجلش غير بصورة من الكاميرا وموقع حقيقي جنب العميل. السيرفر بيكشف السرعة المستحيلة والإحداثيات المتجمدة وتغيير الساعة، والموقع لو اتقفل بيتسجل كفجوة وبيوصل تنبيه. وبيشتغل من غير نت ويرفع لما النت يرجع.",
            "A visit only counts with a camera photo and a real location near the client. The server catches impossible speeds, frozen coordinates and clock changes; if location is switched off it is logged as a gap and an alert goes out. Works offline and syncs when the connection returns."),
  outcomes=L(["كل زيارة ليها صورة وموقع ووقت", "خط سير كل مندوب على الخريطة", "تنبيهات للمدير أول ما يحصل حاجة غلط"],
             ["Every visit has a photo, location and time", "Each rep's route on the map", "The manager is alerted the moment something is off"]),
  modules=L(["الزيارات بالصورة والموقع", "خط السير اليومي", "الخريطة الحية", "التنبيهات الذكية", "خطط الزيارات", "العملاء", "التارجت", "المصروفات", "التقارير والتحليلات", "شغل من غير نت", "الإعدادات وكل حاجة قابلة للتعديل"],
            ["Visits with photo and location", "Daily route", "Live map", "Smart alerts", "Visit plans", "Clients", "Targets", "Expenses", "Reports and analytics", "Offline mode", "Settings, everything adjustable"]),
  demo={"url": "https://maydan-field.mrabie.workers.dev", "user": "", "pass": "",
        "note": T("النسخة دي شغالة عند عميل دلوقتي، فحساب التجربة بيتعمل عند الطلب على نسخة منفصلة.", "This instance is in use by a client, so a trial account is set up on request on a separate copy.")},
  videos=[{"lang": l, "src": "media/maydan/maydan-%s.mp4" % l, "poster": "media/maydan/poster-%s.jpg" % l, "title": T("جولة في ميدان", "A tour of Maydan")} for l in ("ar", "en")],
  shots=[{"src": "media/maydan/%s_%s.webp" % (n, l), "kind": k, "lang": l, "cap": T(a, e)} for l in ("ar", "en") for n, k, a, e in [
    ("overview", "desktop", "الفريق كله على الخريطة", "The whole team on the map"), ("alerts", "desktop", "التنبيهات", "Alerts"),
    ("visit", "desktop", "الزيارة بالصورة والموقع", "A visit with photo and location"), ("plans", "desktop", "خطط الزيارات", "Visit plans"),
    ("targets", "desktop", "التارجت", "Targets"), ("analytics", "desktop", "التحليلات", "Analytics"),
    ("m_today", "phone", "يوم المندوب", "The rep's day"), ("m_clients", "phone", "العملاء", "Clients"), ("m_alerts", "phone", "تنبيهات المندوب", "Rep alerts")]]
)

# ------------------------------------------------------------------ in daily use
proj(slug="glove-desk", cat="trade", platform="web", status="inuse", year="2026", accent="#0F6E8C", featured=True,
  name=T("Glove Desk: مخزون وقوائم أسعار ومبيعات", "Glove Desk: stock, price lists and sales"),
  client=T("موزع مستلزمات طبية في الإمارات والسعودية", "A medical supplies distributor in the UAE and KSA"),
  summary=T("مخزون الجوانتيات والمستلزمات بالشحنات والحجوزات، قائمة أسعار حية بتتصدّر PDF، فواتير بموافقة الإدارة لو السعر أقل من القائمة، وصلاحيات لكل دولة.",
            "Gloves and disposables stock by shipment and booking, a live price list exported to PDF, invoices that need management approval when priced under the list, and permissions per country."),
  problem=T("المخزون والحجوزات والشحنات الجاية كانت في شيتات كتير، وكل تحديث في السعر أو الكمية بيتعمل يدوي في أكتر من مكان.",
            "Stock, bookings and incoming shipments lived in many sheets, and every price or quantity change was made by hand in several places."),
  solution=T("الشحنة بتترفع من شيت المتابعة نفسه، والفاتورة بتخصم من العرض أو من برا العرض حسب الاختيار، والشيت المجمع للإدارة بيطلع بنفس شكله. أي سعر تحت القائمة بيستنى موافقة، وكل تعديل متسجل.",
            "Shipments are loaded from the tracking sheet itself, invoices deduct from the offer or outside it as chosen, and management's combined sheet comes out in its familiar layout. Any price under the list waits for approval, and every change is logged."),
  outcomes=L(["قائمة أسعار حية بدل التحديث اليدوي", "موافقة الإدارة على أي سعر استثنائي", "دولتين في نظام واحد"],
             ["A live price list instead of manual updates", "Management approval on exceptional prices", "Two countries in one system"]),
  modules=L(["الأصناف والمقاسات", "الشحنات الجاية", "الحجوزات", "الفواتير والموافقات", "قائمة الأسعار وتصدير PDF", "الشيت المجمع", "تقارير المبيعات", "المستخدمين والصلاحيات", "سجل التعديلات"],
            ["Items and sizes", "Incoming shipments", "Bookings", "Invoices and approvals", "Price list and PDF export", "Combined management sheet", "Sales reports", "Users and permissions", "Change log"]),
  demo={}, videos=[], shots=[]
)
proj(slug="maintenance-desk", cat="field", platform="mobile-web", status="inuse", year="2026", accent="#2F5D8A",
  name=T("مكتب الصيانة: طلبات الفروع وحساب الحوافز", "Maintenance Desk: branch requests and incentives"),
  client=T("سلسلة مطاعم ومنتجات غذائية في الإمارات", "A UAE restaurant and food chain"),
  summary=T("المشرفين بيطلبوا شغل فروعهم، فريق الصيانة بيقفل البنود، والمستفيد بيأكد. والنظام بيحسب حافز فريق الصيانة كل شهر بقواعد الشركة، بالضمان 90 يوم على نفس الموقع والفئة.",
            "Supervisors request work for their branches, the maintenance team closes items, and the beneficiary confirms. The system calculates the team's monthly incentive by the company's rules, with a 90-day warranty lock per site and category."),
  problem=T("حساب حافز الصيانة كان بيتعمل يدوي وبيختلف عليه، والشغل المتكرر في نفس الموقع كان بيتحسب أكتر من مرة.",
            "The maintenance incentive was calculated by hand and disputed, and repeat work at the same site was counted more than once."),
  solution=T("كل طلب ليه دورة واضحة: طلب، تنفيذ، تأكيد. قواعد الحافز قابلة للتعديل من الإعدادات، والشغل المتكرر جوه فترة الضمان بيتسجل ضمان ومش بيتحسب. قطاعات A وB وC وكل مدير قطاع شايف قطاعه.",
            "Every request has a clear cycle: request, work, confirmation. Incentive rules are editable in settings, and repeat work inside the warranty window is logged as warranty and not counted. Sectors A, B and C, each manager seeing their own."),
  outcomes=L(["حافز الشهر بيطلع محسوب ومتفق عليه", "مفيش شغل بيتحسب مرتين", "ملاحظات صوتية على البنود"],
             ["The monthly incentive comes out calculated and agreed", "No job counted twice", "Voice notes on items"]),
  modules=L(["طلبات الفروع الشهرية والطارئة", "المخازن والمبنى الرئيسي والعقارات", "تأكيد المستفيد", "قواعد الحافز", "أقفال الضمان", "القطاعات ومديريها", "المستخدمين والمواقع", "ملاحظات صوتية"],
            ["Monthly and emergency branch requests", "Warehouses, main building and property", "Beneficiary confirmation", "Incentive rules", "Warranty locks", "Sectors and their managers", "Users and sites", "Voice notes"]),
  demo={}, videos=[], shots=[]
)
proj(slug="staff-meals", cat="service", platform="web", status="inuse", year="2026", accent="#2E7D4F",
  name=T("منصة وجبات الموظفين", "Staff meals platform"),
  client=T("مطعم بيخدم موظفي شركة", "A restaurant serving a company's staff"),
  summary=T("المنصة بين المطعم وموظفي الشركة: الموظف بيطلب وجبته برقمه، والمطعم بيسلّم، والإدارة شايفة كل وجبة اتصرفت على مين. لوحة للمالك ورسوم بيانية وتصدير خصومات الرواتب الشهرية للموارد البشرية.",
            "The platform between the restaurant and the company's employees: staff order with their ID, the restaurant hands over, and management sees every meal and who it was charged to. An owner dashboard with charts and a monthly payroll-deduction export for HR."),
  problem=T("أرقام موظفين غلط ووجبات بتتحسب على ناس ما أكلتهاش، وآخر الشهر الخصم بيتراجع يدوي.",
            "Wrong employee IDs and meals charged to people who never ate them, with deductions checked by hand at month end."),
  solution=T("كل طلب بيتأكد برقم الموظف وبيتسجل لحظيًا، والتنبيهات بتوصل للطرفين، والخصم الشهري بيطلع ملف جاهز للموارد البشرية.",
            "Every order is checked against the employee ID and logged in real time, both sides get notified, and the monthly deduction comes out as a file ready for HR."),
  outcomes=L(["مفيش وجبة بتتحسب على حد غلط", "ملف خصومات جاهز كل شهر"], ["No meal charged to the wrong person", "A deductions file ready every month"]),
  modules=L(["طلبات الموظفين", "شاشة المطعم", "تحديثات لحظية وتنبيهات", "لوحة المالك", "تصدير خصومات الرواتب", "عربي وإنجليزي"],
            ["Staff orders", "Restaurant screen", "Real-time updates and alerts", "Owner dashboard", "Payroll deduction export", "Arabic and English"]),
  demo={}, videos=[], shots=[]
)

# ------------------------------------------------------------------ delivered to clients
proj(slug="textile-erp", cat="trade", platform="web", status="delivered", year="2026", accent="#5B3E8C",
  name=T("نظام تجارة الأقمشة", "Textile trading ERP"),
  client=T("شركة تجارة أقمشة", "A textile trading company"),
  summary=T("المشتريات والمبيعات والمخزون بالمتر مع عدد الأتواب، سعر شراء وسعر بيع لكل صنف، الخزينة والشيكات، وسجل لكل عملية.",
            "Purchasing, sales and stock in meters with roll counts, a purchase and a sale price per item, cash and cheques, and a log of every action."),
  problem=T("القماش بيتباع بالمتر وبيتعد بالتوب، والشيكات بتأثر على الرصيد قبل ما تتحصّل، والجرد صعب.",
            "Fabric is sold by the meter but counted by the roll, cheques hit the balance before they clear, and stock counts are hard."),
  solution=T("الصنف بيتحسب بالمتر والتوب للمتابعة بس، الشيك ما يأثرش على الرصيد غير لما يتحصّل، وشاشة جرد لعدد الأتواب.",
            "Items are costed per meter with rolls tracked alongside, a cheque only affects the balance once collected, and a stock-count screen sets roll counts."),
  outcomes=L(["رصيد خزينة حقيقي", "جرد سريع بالتوب"], ["A true cash balance", "Fast roll-based stock counts"]),
  modules=L(["الأصناف بالمتر والتوب", "المشتريات", "المبيعات", "المخزون والجرد", "الخزينة والشيكات", "العملاء والموردين", "سجل العمليات", "التقارير"],
            ["Items by meter and roll", "Purchasing", "Sales", "Stock and counts", "Cash and cheques", "Customers and suppliers", "Audit log", "Reports"]),
  demo={}, videos=[], shots=[]
)
proj(slug="studio-ops", cat="service", platform="web", status="delivered", year="2026", accent="#8E4A5C",
  name=T("تشغيل استوديو مونتاج وسوشيال ميديا", "Video editing and social media studio operations"),
  client=T("شركة سوشيال ميديا ومونتاج في مصر", "A social media and video editing company in Egypt"),
  summary=T("العميل بيرفع شغله من حسابه، المدير بيوزع كل ملف على المونتير أو الميديا باير المناسب، والتسليم بيرجع من نفس النظام، مع الإيراد والتكلفة والربح وكشف حساب لكل عميل.",
            "Clients upload work from their own account, the manager assigns each file to the right editor or media buyer, delivery comes back through the same system, with revenue, cost, profit and a statement per client."),
  problem=T("الطلبات جاية من واتساب وإيميل ودرايف، والملفات بتضيع بين المونتيرين، ومحدش عارف مين سلّم إيه.",
            "Orders arrived over WhatsApp, email and Drive, files got lost between editors, and nobody knew who delivered what."),
  solution=T("بوابة عملاء بعملاء فرعيين، توزيع كل ملف على موظف مختلف، تسليم برفع حقيقي على درايف الشركة، طلب تعديل على ملف بعينه، إشعارات لكل حدث، وتقارير إنتاجية وعائد لكل موظف.",
            "A client portal with sub-clients, per-file assignment to different staff, delivery as a real upload to the company Drive, revision requests on a single file, notifications for every event, and output and return reports per staff member."),
  outcomes=L(["الطلب ما يتقفلش غير لما كل جزء يتسلم", "ربح كل عميل وإنتاجية كل موظف"], ["An order only closes when every piece is delivered", "Profit per client and output per staff member"]),
  modules=L(["بوابة العملاء والعملاء الفرعيين", "رفع ملفات وروابط", "توزيع على الفريق", "صفحة لكل موظف", "التسليم وطلبات التعديل", "الإشعارات", "المقبوضات والمصروفات والخصومات", "كشف حساب عميل", "تقارير الإنتاجية"],
            ["Client portal and sub-clients", "File and link uploads", "Team assignment", "A page per staff member", "Delivery and revisions", "Notifications", "Receipts, expenses and deductions", "Client statement", "Productivity reports"]),
  demo={}, videos=[], shots=[]
)
proj(slug="shipping", cat="field", platform="web", status="delivered", year="2026", accent="#3D6B4F",
  name=T("نظام شركة شحن وتوصيل", "Shipping and delivery company system"),
  client=T("شركة شحن وتوصيل في مصر", "A shipping and delivery company in Egypt"),
  summary=T("شحنات التجار والتحصيل عند الاستلام والشحن بين الفروع والمحافظات، بواجهة للإدارة وبوابة للتاجر وتطبيق للمندوب وصفحة تتبع للعميل.",
            "Merchant shipments, cash on delivery and shipping between branches and governorates, with a staff console, a merchant portal, a driver app and a public tracking page."),
  problem=T("الشحنات في شيتات، والتحصيل بيتراجع آخر اليوم بالورقة، والتاجر بيتصل يسأل شحنته فين.",
            "Shipments in spreadsheets, cash reconciled on paper at day end, and merchants calling to ask where their parcels are."),
  solution=T("كل شحنة ليها رقم ومسار وحالة. التاجر بيسجل من بوابته، المندوب بيحدّث ويسجل التحصيل من الموبايل، والإدارة بتقفل عهدة المندوب وتسوي مستحقات التاجر من النظام.",
            "Every shipment has a number, route and status. Merchants create shipments from their portal, drivers update and record cash on the phone, and the office closes driver cash and settles merchants in the system."),
  outcomes=L(["التاجر بيتابع بنفسه", "تقفيل عهدة المندوب في دقايق"], ["Merchants track on their own", "Driver cash closed in minutes"]),
  modules=L(["التوصيل المحلي بالتحصيل", "الشحن بين الفروع والمحافظات", "بوابة التاجر", "تطبيق المندوب", "صفحة التتبع", "الأدوار والصلاحيات", "تسوية التجار وعهدة المناديب", "تقارير بالفرع والمندوب"],
            ["Local delivery with COD", "Branch and governorate shipping", "Merchant portal", "Driver app", "Tracking page", "Roles and permissions", "Merchant settlement and driver cash", "Reports by branch and driver"]),
  demo={}, videos=[], shots=[]
)
proj(slug="pharmacy-b2b", cat="health", platform="web", status="delivered", year="2026", accent="#1E6B6B",
  name=T("دورة البيع للصيدليات من الطلب للتحصيل", "Order-to-cash for pharmacy distribution"),
  client=T("شركة توزيع منتجات للصيدليات", "A pharmacy products distributor"),
  summary=T("من طلب المندوب للتوزيع للتسليم لتقفيل الحساب، مع مخزون بتواريخ صلاحية وحد أدنى، مخازن متعددة، قنوات بيع زي أمازون ونون، وعملات ووحدات مختلفة.",
            "From the rep's order to distribution, delivery and account closing, with expiry-dated stock and minimum levels, multiple warehouses, sales channels such as Amazon and noon, and several currencies and units."),
  problem=T("الطلب بيضيع بين المندوب والمخزن والتوصيل، ومحدش عارف الصنف هيخلص امتى ولا صلاحيته.", "Orders got lost between rep, warehouse and delivery, with no view of when stock runs out or expires."),
  solution=T("دورة واحدة متسجلة خطوة بخطوة، تنبيهات حد أدنى وصلاحية، خصم على الطلب، رقم فاتورة مستقل، وسجل نشاط كامل.", "One cycle logged step by step, minimum-stock and expiry alerts, per-order discounts, separate invoice numbers and a full activity log."),
  outcomes=L(["كل طلب معروف هو فين", "تنبيه قبل ما الصنف يخلص أو تخلص صلاحيته"], ["Every order's position is known", "Alerts before stock runs out or expires"]),
  modules=L(["طلبات المناديب", "التوزيع والتسليم", "المخازن المتعددة", "تواريخ الصلاحية والحد الأدنى", "قنوات البيع", "العملات والوحدات", "الحسابات والتحصيل", "سجل النشاط والتقارير"],
            ["Rep orders", "Distribution and delivery", "Multiple warehouses", "Expiry dates and minimums", "Sales channels", "Currencies and units", "Accounts and collections", "Activity log and reports"]),
  demo={}, videos=[], shots=[]
)
proj(slug="hospital", cat="health", platform="web", status="product", year="2026", accent="#24557A",
  name=T("نظام إدارة المستشفيات", "Hospital management system"),
  client=T("مستشفيات ومراكز طبية", "Hospitals and medical centers"),
  summary=T("المرضى والمواعيد والعيادات، الإقامة والأسرّة، الملف الطبي، المعمل والأشعة، الصيدلية والمخزون، الفواتير والتأمين، الطوارئ والعمليات، الموظفين والرواتب.",
            "Patients, appointments and clinics, admissions and beds, medical records, lab and radiology, pharmacy and stock, billing and insurance, ER and theatre, staff and payroll."),
  problem=T("كل قسم في المستشفى ليه برنامجه أو ورقه، والمريض بيلف بين الأقسام والبيانات مش بتنتقل معاه.", "Every department had its own program or paper, and patients moved between departments while their data did not."),
  solution=T("ملف واحد للمريض بيتنقل معاه من الاستقبال للعيادة للمعمل للصيدلية للفاتورة، بصلاحيات لكل قسم.", "One patient record that follows the patient from reception to clinic, lab, pharmacy and billing, with permissions per department."),
  outcomes=L(["ملف مريض واحد لكل الأقسام", "الفاتورة بتتجمع لوحدها من الخدمات"], ["One patient record across departments", "The bill builds itself from services given"]),
  modules=L(["المرضى", "المواعيد والعيادات", "الإقامة والأسرّة", "الملف الطبي", "المعمل", "الأشعة", "الصيدلية والمخزون", "الفواتير والتأمين", "الطوارئ", "العمليات", "الموظفين والرواتب", "التقارير"],
            ["Patients", "Appointments and clinics", "Admissions and beds", "Medical records", "Laboratory", "Radiology", "Pharmacy and stock", "Billing and insurance", "Emergency", "Operating theatre", "Staff and payroll", "Reports"]),
  demo={}, videos=[], shots=[]
)
proj(slug="medical-reps", cat="health", platform="web", status="product", year="2026", accent="#3A6EA5",
  name=T("نظام المندوبين الطبيين", "Medical rep CRM"),
  client=T("شركات أدوية ومستلزمات طبية", "Pharma and medical supply companies"),
  summary=T("الأطباء والصيدليات والزيارات وخطط الزيارة، طلبات البيع والتارجت، المصروفات ومخزون العينات، وهيكل المديرين والتقارير.",
            "Doctors, pharmacies, visits and visit plans, sales orders and targets, expenses and sample stock, the manager hierarchy and reports."),
  problem=T("المدير مش شايف المندوب زار مين وصرف كام وحقق كام من التارجت.", "Managers could not see whom a rep visited, what they spent and how far they were from target."),
  solution=T("كل مندوب ليه خطته وزياراته وطلباته وعيناته، والمشرف شايف فريقه، والإدارة شايفة الكل.", "Each rep has their plan, visits, orders and samples; supervisors see their team and management sees everyone."),
  outcomes=L(["التارجت متابع يوم بيوم", "عينات متحسوبة على كل مندوب"], ["Targets followed daily", "Samples accounted per rep"]),
  modules=L(["العملاء والزيارات", "خطط الزيارة", "طلبات البيع والتارجت", "المصروفات", "مخزون العينات", "هيكل المديرين", "التقارير"],
            ["Customers and visits", "Visit plans", "Sales orders and targets", "Expenses", "Sample stock", "Manager hierarchy", "Reports"]),
  demo={}, videos=[], shots=[]
)
proj(slug="contact-center", cat="service", platform="web", status="product", year="2026", accent="#4A5A8C",
  name=T("نظام مركز خدمة العملاء", "Customer service center system"),
  client=T("منتج لأي شركة عندها خدمة عملاء", "A product for any company with customer service"),
  summary=T("كل القنوات في مكان واحد: التليفون وواتساب والإيميل ونموذج الموقع والزيارة. قاعدة معرفة، استبيانات رضا، ورديات ومراجعة جودة، وبوابة للعميل.",
            "All channels in one place: phone, WhatsApp, email, web form and walk-ins. A knowledge base, satisfaction surveys, shifts and quality review, and a customer portal."),
  problem=T("الشكوى بتيجي من قناة وبتتابع من قناة تانية، ومحدش عارف وقت الرد ولا رضا العميل.", "A complaint arrives on one channel and is followed up on another, with no view of response time or satisfaction."),
  solution=T("تذكرة واحدة لكل طلب مهما كانت القناة، توزيع على الموظفين، مدد خدمة متابعة، واستبيان بعد القفل.", "One ticket per request whatever the channel, assignment to agents, tracked service times and a survey after closing."),
  outcomes=L(["كل طلب ليه صاحب ووقت", "رضا العملاء متقاس"], ["Every request has an owner and a clock", "Customer satisfaction measured"]),
  modules=L(["التذاكر من كل القنوات", "التوزيع والتصعيد", "قاعدة المعرفة", "استبيانات الرضا", "الورديات", "مراجعة الجودة", "بوابة العميل", "التقارير"],
            ["Tickets from every channel", "Assignment and escalation", "Knowledge base", "Satisfaction surveys", "Shifts", "Quality review", "Customer portal", "Reports"]),
  demo={}, videos=[], shots=[]
)
proj(slug="library", cat="service", platform="web", status="delivered", year="2026", accent="#6B5B2E",
  name=T("حجز وتوزيع الكتب في المكتبة", "Library book reservation and distribution"),
  client=T("مكتبة بتحجز كتب المدرسين للطلاب في مصر", "A library reserving teachers' books for students in Egypt"),
  summary=T("موظف الحجز بيسجل الطالب والكتب، موظف التسليم بيسلّم، والمدير شايف الحجوزات والتسليمات يوم بيوم. والتحديث لحظي من غير ما حد يعمل ريفرش.",
            "The booking clerk registers the student and books, the delivery clerk hands them over, and the admin sees bookings and deliveries day by day. Updates are live without refreshing."),
  problem=T("الحجوزات في دفاتر، والكتاب بيتسلم مرتين أو ما يتسلمش.", "Bookings were in notebooks, and books were handed over twice or not at all."),
  solution=T("تلات أدوار بشاشات بسيطة، وكل حجز ليه حالة واحدة واضحة بتتحدث عند الكل في نفس اللحظة.", "Three roles with simple screens, and every booking has one clear status that updates for everyone at once."),
  outcomes=L(["مفيش كتاب بيتسلم مرتين", "لوحة يومية للمدير"], ["No book handed over twice", "A daily board for the admin"]),
  modules=L(["حجز الطالب والكتب", "التسليم", "لوحة يومية", "المستخدمين والصلاحيات", "التقارير", "تحديث لحظي"],
            ["Student and book booking", "Hand-over", "Daily board", "Users and permissions", "Reports", "Live updates"]),
  demo={}, videos=[], shots=[]
)
proj(slug="gaming-cafe", cat="service", platform="web", status="delivered", year="2026", accent="#3B3F8F",
  name=T("إدارة محل بلايستيشن وكافيه", "PlayStation lounge and café management"),
  client=T("محل ألعاب وكافيه", "A gaming lounge and café"),
  summary=T("الأجهزة والجلسات بالوقت، طلبات الكافيه على الجلسة، الفاتورة، المخزون، الوردية والخزينة، والتقارير.", "Consoles and timed sessions, café orders on the session, the bill, stock, shifts, cash and reports."),
  problem=T("الوقت بيتحسب بالساعة اليدوية والطلبات بتتنسى على الفاتورة.", "Time was tracked by hand and café orders were forgotten on the bill."),
  solution=T("كل جهاز ليه عداد، والطلبات بتنضاف على جلسته، والفاتورة بتطلع كاملة، والوردية بتتقفل بالخزينة.", "Each console has a timer, orders attach to its session, the bill comes out complete, and each shift closes against the cash drawer."),
  outcomes=L(["مفيش دقيقة ولا طلب بيضيع", "تقفيل الوردية في دقيقة"], ["No minute or order lost", "Shift closed in a minute"]),
  modules=L(["الأجهزة والجلسات", "طلبات الكافيه", "الفواتير", "المخزون", "الورديات والخزينة", "التقارير"], ["Consoles and sessions", "Café orders", "Bills", "Stock", "Shifts and cash", "Reports"]),
  demo={}, videos=[], shots=[]
)
proj(slug="business-suite", cat="trade", platform="web", status="product", year="2026", accent="#2E5E6B",
  name=T("نظام أعمال مرن لأي نشاط", "A flexible business suite for any trade"),
  client=T("منتج يتظبط على أي نشاط", "A product that adapts to any business"),
  summary=T("مبيعات ومشتريات ومخزون وحسابات ومستخدمين وتقارير، وكل حاجة بتتظبط من شاشة الإعدادات على طريقة شغل العميل.", "Sales, purchasing, stock, accounts, users and reports, all adjusted from the settings screen to the client's way of working."),
  problem=T("الأنظمة الجاهزة بتفرض طريقة شغلها على الشركة.", "Off-the-shelf systems force their own way of working on the company."),
  solution=T("نسخة لكل عميل، والحقول والقوائم والصلاحيات بتتظبط من الإعدادات من غير برمجة.", "One copy per client, with fields, lists and permissions set from settings without programming."),
  outcomes=L(["بيتظبط على أي نشاط", "كل عميل بياناته في نسخته"], ["Fits any business", "Each client's data in its own copy"]),
  modules=L(["المبيعات", "المشتريات", "المخزون", "الحسابات", "المستخدمين والصلاحيات", "الإعدادات والتخصيص", "التقارير"], ["Sales", "Purchasing", "Stock", "Accounts", "Users and permissions", "Settings and customization", "Reports"]),
  demo={}, videos=[], shots=[]
)
proj(slug="branch-monitor", cat="service", platform="web", status="inuse", year="2025", accent="#26506B",
  name=T("متابعة فتح وقفل الفروع", "Branch opening and closing monitor"),
  client=T("سلسلة فروع", "A branch chain"),
  summary=T("الموظف بيسجل فتح وقفل الفرع والوقت بيتسجل من السيرفر، والإدارة بتشوف المتأخر والمبكر والمقفول.", "Staff log branch opening and closing with a server timestamp, and management sees late, early and unopened branches."),
  problem=T("محدش عارف الفرع فتح في ميعاده ولا لأ.", "Nobody knew whether branches opened on time."),
  solution=T("مواعيد افتراضية لكل فرع وتقرير انضباط بسماحية 5 دقايق.", "A default schedule per branch and a punctuality report with a 5-minute tolerance."),
  outcomes=L(["انضباط الفروع متقاس يوميًا"], ["Branch punctuality measured daily"]),
  modules=L(["تسجيل الفتح والقفل", "مواعيد الفروع", "تقرير الانضباط", "صلاحيات الموظف والمدير"], ["Open and close logging", "Branch schedules", "Punctuality report", "Staff and admin roles"]),
  demo={}, videos=[], shots=[]
)
proj(slug="fire-shop", cat="trade", platform="desktop", status="delivered", year="2026", accent="#9A3B1F",
  name=T("برنامج محل مستلزمات إطفاء وسلامة", "Fire and safety supplies shop program"),
  client=T("محل أنظمة إطفاء ومستلزمات سلامة", "A fire-fighting and safety supplies shop"),
  summary=T("برنامج كمبيوتر بيشتغل من غير نت: المخزون، فواتير البيع والشراء، العملاء والموردين ومديونياتهم، المصروفات والإيرادات، الربح، التقارير اليومية والشهرية، الطباعة والنسخ الاحتياطي.",
            "A desktop program that works offline: stock, sales and purchase invoices, customers and suppliers with their balances, expenses and income, profit, daily and monthly reports, printing and backup."),
  problem=T("صاحب المحل مش محاسب، ومحتاج يعرف كسب كام وعليه كام ومين عليه فلوس.", "The owner is not an accountant and needs to know what he earned, what he owes and who owes him."),
  solution=T("شاشات بسيطة بالعربي، وأيقونة واحدة بتثبّت كل اللي البرنامج محتاجه على أي ويندوز.", "Simple Arabic screens, and one icon that installs everything the program needs on any Windows."),
  outcomes=L(["الربح والمديونيات بضغطة", "بيشتغل من غير نت"], ["Profit and balances in one click", "Works offline"]),
  modules=L(["المخزون", "فواتير البيع والشراء", "العملاء والموردين", "المصروفات والإيرادات", "الأرباح", "التقارير", "الطباعة", "النسخ الاحتياطي"], ["Stock", "Sales and purchase invoices", "Customers and suppliers", "Expenses and income", "Profit", "Reports", "Printing", "Backup"]),
  demo={}, videos=[], shots=[]
)
proj(slug="repairbench", cat="trade", platform="desktop", status="product", year="2026", accent="#3F5E3A",
  name=T("RepairBench: محل صيانة إلكترونيات", "RepairBench: electronics repair shop"),
  client=T("محلات صيانة وبيع إلكترونيات في مصر", "Electronics repair and sales shops in Egypt"),
  summary=T("استلام الجهاز وحالته، التشخيص والتكلفة، قطع الغيار، التسليم والضمان، والبيع والمخزون. بيشتغل على أي ويندوز.", "Device intake and condition, diagnosis and cost, spare parts, hand-over and warranty, plus sales and stock. Runs on any Windows."),
  problem=T("الأجهزة بتتستلم في ورق، والعميل بيسأل جهازه وصل لفين.", "Devices were received on paper and customers kept asking about their device."),
  solution=T("كل جهاز ليه إيصال ورقم وحالة، وقطع الغيار بتتخصم من المخزون، والضمان بيتحسب لوحده.", "Every device has a receipt, number and status, parts deduct from stock and the warranty is tracked automatically."),
  outcomes=L(["حالة كل جهاز معروفة", "عربي وإنجليزي"], ["Every device's status known", "Arabic and English"]),
  modules=L(["استلام الأجهزة", "التشخيص والتكلفة", "قطع الغيار", "التسليم والضمان", "المبيعات", "المخزون", "التقارير"], ["Device intake", "Diagnosis and cost", "Spare parts", "Hand-over and warranty", "Sales", "Stock", "Reports"]),
  demo={}, videos=[], shots=[]
)
proj(slug="noon-tracker", cat="trade", platform="desktop", status="inuse", year="2025", accent="#B8860B",
  name=T("متابعة منتجات البائعين على نون", "noon seller product tracker"),
  client=T("بائعين على نون الإمارات", "Sellers on noon UAE"),
  summary=T("متابعة أسعار المنتجات وحركتها على نون في شاشة واحدة، مع التأكد إن المنتج هو نفسه قبل تسجيل السعر.", "Product prices and movement on noon in one screen, checking it is the same product before recording a price."),
  problem=T("المتابعة اليدوية للأسعار بتاخد ساعات.", "Checking prices by hand took hours."),
  solution=T("أداة محلية بتجيب المنتج بالبحث وتتأكد من الكود قبل ما تسجل.", "A local tool that finds each product by search and verifies its code before recording."),
  outcomes=L(["متابعة الأسعار في دقايق"], ["Price checks in minutes"]),
  modules=L(["قائمة المنتجات", "متابعة الأسعار", "التأكد من المنتج", "التقارير"], ["Product list", "Price tracking", "Product verification", "Reports"]),
  demo={}, videos=[], shots=[]
)
proj(slug="mulk", cat="build", platform="web", status="product", year="2026", accent="#6E4E2E",
  name=T("مُلك: إدارة العقارات وحساباتها", "Mulk: property management and accounting"),
  client=T("ملاك ومديرو عقارات", "Property owners and managers"),
  summary=T("العقارات والوحدات، المستأجرين والعقود، الإيجارات والتحصيل والتنبيهات، الصيانة، والحسابات الكاملة. يتباع مرة واحدة من غير اشتراك سنوي.", "Properties and units, tenants and leases, rent, collections and reminders, maintenance and full accounting. Sold once, with no yearly subscription."),
  problem=T("الإيجارات والعقود والمصروفات متوزعة، والمالك مش شايف صافي كل عقار.", "Rents, leases and expenses were scattered, and owners could not see each property's net income."),
  solution=T("كل وحدة ليها عقدها ومستأجرها ودفعاتها ومصروفاتها، والقيود بتتعمل لوحدها.", "Every unit has its lease, tenant, payments and expenses, with entries posted automatically."),
  outcomes=L(["صافي كل عقار ووحدة", "تنبيه قبل انتهاء العقد"], ["Net income per property and unit", "Reminders before leases end"]),
  modules=L(["العقارات والوحدات", "المستأجرين", "العقود", "الإيجارات والتحصيل", "التنبيهات", "الصيانة", "الحسابات", "التقارير"], ["Properties and units", "Tenants", "Leases", "Rent and collections", "Reminders", "Maintenance", "Accounting", "Reports"]),
  demo={}, videos=[], shots=[]
)

for i, p in enumerate(P):
  p["sort"] = (i + 1) * 10
  p.setdefault("published", True)

SERVICES = [
  dict(id="systems", title=T("نظام إدارة كامل لشركتك", "A complete management system for your company"),
       summary=T("نظام واحد يجمع العملاء والطلبات والموظفين والمخازن والحسابات، بصلاحيات لكل دور وتقارير للمدير.", "One system for clients, orders, staff, stock and accounts, with permissions per role and reports for the owner."),
       items=L(["جلسة لفهم دورة الشغل", "واجهات عربي وإنجليزي للكمبيوتر والموبايل", "صلاحيات لكل دور", "تقارير وطباعة وتصدير Excel", "تدريب الفريق وشهر دعم"], ["A workshop to map your cycle", "Arabic and English screens for desktop and phone", "Permissions per role", "Reports, printing and Excel export", "Team training and a month of support"]),
       duration=T("٤ إلى ١٠ أسابيع", "4 to 10 weeks")),
  dict(id="product", title=T("منتج تبيعه لعملائك", "A product you sell to your customers"),
       summary=T("نظام بيشتغل لكذا عميل، كل واحد في مساحته، مع حسابات تجربة واشتراكات.", "A system that serves many customers, each in their own space, with trial accounts and subscriptions."),
       items=L(["عزل بيانات كل عميل", "حسابات تجربة جاهزة", "إدارة الاشتراكات", "بوابة للعميل"], ["Data isolated per customer", "Ready trial accounts", "Subscription management", "A customer portal"]),
       duration=T("٦ إلى ١٢ أسبوع", "6 to 12 weeks")),
  dict(id="field", title=T("تطبيق للفرق الميدانية", "An app for field teams"),
       summary=T("مناديب وفنيين وسواقين: موقع وصور ومهام وتحصيل من الموبايل، ويشتغل من غير نت.", "Reps, technicians and drivers: location, photos, jobs and cash on the phone, working offline."),
       items=L(["تتبع الموقع وخط السير", "صور حية بالموقع والوقت", "شغل من غير نت", "تنبيهات للمدير"], ["Location and route tracking", "Live photos with place and time", "Offline mode", "Alerts for the manager"]),
       duration=T("٣ إلى ٨ أسابيع", "3 to 8 weeks")),
  dict(id="data", title=T("لوحات Power BI وتحليل بيانات", "Power BI dashboards and data analysis"),
       summary=T("بنضّف بياناتك المتفرقة ونطلع منها لوحة واحدة: مبيعات، تكلفة، ربح، أداء، ومقارنة فترات.", "Your scattered data cleaned and joined into one dashboard: sales, cost, profit, performance and period comparison."),
       items=L(["تنظيف وتوحيد المصادر", "نموذج بيانات صحيح", "لوحة تفاعلية بفلاتر", "تحديث تلقائي"], ["Cleaning and merging sources", "A proper data model", "An interactive dashboard with filters", "Scheduled refresh"]),
       duration=T("أسبوع إلى ٣ أسابيع", "1 to 3 weeks")),
  dict(id="desktop", title=T("برنامج كمبيوتر يشتغل من غير نت", "A desktop program that works offline"),
       summary=T("للمحلات والشركات الصغيرة: أيقونة واحدة بتثبّت كل حاجة على أي ويندوز.", "For shops and small companies: one icon installs everything on any Windows."),
       items=L(["يشتغل من غير نت", "نسخ احتياطي", "طباعة الفواتير", "عربي وإنجليزي"], ["Works offline", "Backup", "Invoice printing", "Arabic and English"]),
       duration=T("٢ إلى ٥ أسابيع", "2 to 5 weeks")),
  dict(id="automation", title=T("أتمتة الشغل المتكرر وملفات Excel", "Automating repeated work and Excel files"),
       summary=T("شيتات متربطة بمعادلات مقفولة، تقارير بضغطة، وإيميلات وتنبيهات بتتبعت لوحدها.", "Linked sheets with locked formulas, one-click reports, and emails and alerts sent on their own."),
       items=L(["ملفات Excel منظمة", "تقارير مجدولة", "تنبيهات تلقائية", "توثيق كل خطوة"], ["Structured Excel files", "Scheduled reports", "Automatic alerts", "Every step documented"]),
       duration=T("أيام إلى ٣ أسابيع", "Days to 3 weeks")),
]

FAQS = [
  (T("النظام هيبقى ملكي؟", "Will the system be mine?"), T("أيوه. قاعدة البيانات والاستضافة بتتعمل على حسابات شركتك، وتقدر تصدّر بياناتك Excel في أي وقت.", "Yes. The database and hosting are created under your company's accounts, and you can export your data to Excel at any time.")),
  (T("في اشتراكات شهرية أو سيرفرات لازم أدفعها؟", "Are there monthly fees or servers to pay for?"), T("في البداية غالبًا لأ، لأن الاستضافة اللي بستخدمها ليها خطط مجانية تكفي شركة صغيرة ومتوسطة. لما الشغل يكبر بنرقّي الخطة وقتها.", "Usually not at the start: the hosting I use has free plans that cover a small or mid-size company. When volume grows, we upgrade then.")),
  (T("المشروع بياخد وقت قد إيه؟", "How long does a project take?"), T("نظام كامل من ٤ لـ ١٠ أسابيع حسب عدد الأقسام. وبتستلم أجزاء شغالة كل أسبوع تجربها وتعلق عليها.", "A full system takes 4 to 10 weeks depending on the departments. You receive working parts every week to try and comment on.")),
  (T("أقدر أجرّب قبل ما أدفع؟", "Can I try before paying?"), T("أيوه. الأنظمة اللي عليها رابط تجربة تقدر تدخلها دلوقتي، وأي نظام تاني بعملك نسخة تجربة ببيانات وهمية.", "Yes. The systems with a trial link are open now, and for any other one I set up a trial copy with sample data.")),
  (T("بيشتغل على الموبايل؟", "Does it work on mobile?"), T("كل الشاشات بتشتغل على الموبايل والتابلت والكمبيوتر، وتقدر تثبّته على الموبايل كتطبيق من المتصفح.", "Every screen works on phone, tablet and desktop, and you can install it on the phone as an app from the browser.")),
  (T("ينفع أعدّل بعد التسليم؟", "Can it change after handover?"), T("أكيد. معاك شهر دعم بعد التسليم، وأي إضافة بعدها بنتفق عليها كمرحلة جديدة.", "Of course. You get a month of support after handover, and later additions are agreed as a new phase.")),
]

STEPS = [
  (T("مكالمة تعارف", "Intro call"), T("٣٠ دقيقة مجانًا. بتحكيلي شركتك شغالة إزاي وإيه اللي بيعطلها.", "30 minutes, free. You tell me how the company runs and what slows it down.")),
  (T("خريطة الشغل والعرض", "Work map and proposal"), T("برسم الدورة كاملة وأبعتلك عرض مكتوب بالنطاق والمدة والتكلفة.", "I map the full cycle and send a written proposal with scope, timeline and cost.")),
  (T("بناء على مراحل", "Built in stages"), T("كل أسبوع بتستلم جزء شغال تجربه وتعلق عليه.", "Every week you get a working part to try and comment on.")),
  (T("تسليم وتدريب", "Handover and training"), T("بدرّب فريقك وبسلمك كل الحسابات باسم شركتك، ومعاك شهر دعم.", "I train your team, hand over every account in your company's name, and support you for a month.")),
]

DATA = dict(profile=PROFILE, contact=CONTACT, cats=CATS, projects=P, services=SERVICES,
            faqs=[dict(q=q, a=a) for q, a in FAQS], steps=[dict(t=t, d=d) for t, d in STEPS],
            booking=dict(timezone="Asia/Dubai", days=14, hours={"0": [[11, 18]], "1": [[11, 18]], "2": [[11, 18]], "3": [[11, 18]], "4": [[11, 18]], "6": [[12, 16]]}, minutes=30))

if __name__ == "__main__":
  here = os.path.dirname(os.path.abspath(__file__))
  root = os.path.dirname(here)
  out = "window.SITE=" + json.dumps(DATA, ensure_ascii=False, separators=(",", ":")) + ";\n"
  open(os.path.join(root, "public/assets/data.js"), "w").write(out)
  print("projects:", len(P), "bytes:", len(out))
