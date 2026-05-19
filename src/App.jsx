import React, { useEffect, useMemo, useState } from "react";
import { CheckCircle2, ClipboardCheck, Users, CalendarDays, AlertTriangle, LayoutDashboard, Plus, Search, Trash2, Laptop, BookOpen, MessageCircle, ShieldCheck } from "lucide-react";

const checklistGroups = [
  {
    title: "Parent Communication Check",
    icon: MessageCircle,
    items: [
      "Reminder message sent to parents one day before the session",
      "Teams/online class link sent to parents, if applicable",
      "Any parent messages or special instructions checked before class",
    ],
  },
  {
    title: "Equipment & Classroom Setup",
    icon: Laptop,
    items: [
      "Laptops are charged",
      "Chargers/power extensions are available",
      "Projector/screen/TV is working",
      "Internet/Wi-Fi/mobile hotspot is working",
      "Required kits/components are ready",
      "Batteries are charged or available",
      "Printed worksheets/materials are ready",
      "Tables and chairs are arranged properly",
      "Classroom/workspace is clean and safe",
      "Tools and materials are placed safely",
      "Required software/platforms are installed, working, and ready to use: Scratch, Tinkercad, Code.org, Arduino IDE, CapCut, and Plotagon",
    ],
  },
  {
    title: "Lesson Preparation",
    icon: BookOpen,
    items: [
      "Lesson plan reviewed",
      "Weekly project objective understood",
      "Key concepts to teach are clear",
      "Activity instructions are ready",
      "Student examples/demos are prepared",
      "Differentiation planned for slower/faster students",
      "Instructor knows the expected weekly outcomes",
      "Required online classes, activities, login details, and links are ready for students: Scratch, Tinkercad, and Code.org",
    ],
  },
  {
    title: "Student Readiness",
    icon: Users,
    items: [
      "Attendance sheet/session log is ready",
      "Student files/projects from previous week are accessible",
      "Students who need extra support are identified",
      "New students/trial students are noted",
      "Parent messages or special instructions checked",
      "Students are received/welcomed properly before the session starts",
    ],
  },
  {
    title: "Final Pre-Class Confirmation",
    icon: ShieldCheck,
    items: [
      "I confirm that the classroom, software, materials, lesson plan, and student readiness checks have been completed before starting the session",
    ],
  },
];

const courses = ["KX1", "KX2", "KX3"];
const timeSlots = ["10:00 AM – 12:00 PM", "1:00 PM – 3:00 PM", "3:30 PM – 5:30 PM", "4:00 PM – 6:00 PM"];
const locations = ["Meu Labs Colombo 06", "School Partner Location", "Online"];
const instructors = ["Anish", "Kaushila", "Sachintha", "Sankaja", "Minduli", "Selaka", "Rashini", "Other"];

const emptySession = () => ({
  id: crypto.randomUUID(),
  createdAt: new Date().toISOString(),
  instructor: "",
  course: "KX",
  date: new Date().toISOString().slice(0, 10),
  day: new Date().toLocaleDateString("en-US", { weekday: "long" }),
  sessionWeek: "",
  timeSlot: "10:00 AM – 12:00 PM",
  location: "Meu Labs Colombo 06",
  students: "",
  mainLearningGoal: "",
  notes: "",
  issues: "",
  specialAttention: "",
  checkedItems: {},
  status: "Not Started",
  submittedAt: "",
});

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

function StatCard({ icon: Icon, label, value, tone }) {
  return (
    <div className={classNames("rounded-2xl border p-4 shadow-sm", tone)}>
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-white/70 p-3 shadow-sm">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm text-slate-600">{label}</p>
          <p className="text-2xl font-bold text-slate-900">{value}</p>
        </div>
      </div>
    </div>
  );
}

export default function MeuLabsInstructorChecklistApp() {
  const [sessions, setSessions] = useState(() => {
    try {
      const saved = localStorage.getItem("meuLabsChecklistSessions");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [activeTab, setActiveTab] = useState("checklist");
  const [form, setForm] = useState(emptySession);
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState(new Date().toISOString().slice(0, 10));

  useEffect(() => {
    localStorage.setItem("meuLabsChecklistSessions", JSON.stringify(sessions));
  }, [sessions]);

  const totalItems = useMemo(() => checklistGroups.reduce((sum, group) => sum + group.items.length, 0), []);
  const completedCount = Object.values(form.checkedItems).filter(Boolean).length;
  const progress = Math.round((completedCount / totalItems) * 100);

  const todaySessions = sessions.filter((session) => session.date === dateFilter);
  const filteredSessions = sessions.filter((session) => {
    const term = search.toLowerCase();
    return (
      session.instructor.toLowerCase().includes(term) ||
      session.course.toLowerCase().includes(term) ||
      session.timeSlot.toLowerCase().includes(term) ||
      session.location.toLowerCase().includes(term) ||
      session.students.toLowerCase().includes(term)
    );
  });

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function toggleItem(key) {
    setForm((prev) => ({
      ...prev,
      checkedItems: {
        ...prev.checkedItems,
        [key]: !prev.checkedItems[key],
      },
    }));
  }

  function submitChecklist() {
    const status = progress === 100 && !form.issues.trim() ? "Ready for Class" : progress === 100 ? "Issue Found" : "Incomplete";
    const submission = {
      ...form,
      status,
      submittedAt: new Date().toLocaleString(),
    };
    setSessions((prev) => [submission, ...prev]);
    setForm(emptySession());
    setActiveTab("dashboard");
  }

  function deleteSession(id) {
    setSessions((prev) => prev.filter((session) => session.id !== id));
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-4 text-slate-900 md:p-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6 overflow-hidden rounded-3xl border bg-white shadow-sm">
          <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-700 p-6 text-white md:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-medium">
                  <ClipboardCheck className="h-4 w-4" />
                  Daily Instructor Operations
                </div>
                <h1 className="text-3xl font-bold tracking-tight md:text-5xl">Meu Labs Pre-Session Checklist</h1>
                <p className="mt-3 max-w-2xl text-blue-100">A simple daily web platform for instructors to complete pre-class checks and for admins to monitor readiness across sessions.</p>
              </div>
              <div className="rounded-3xl bg-white/10 p-4 text-center backdrop-blur">
                <p className="text-sm text-blue-100">Current Checklist Progress</p>
                <p className="text-4xl font-bold">{progress}%</p>
                <p className="text-sm text-blue-100">{completedCount} of {totalItems} items checked</p>
              </div>
            </div>
          </div>
          <nav className="flex flex-wrap gap-2 p-3">
            <button
              onClick={() => setActiveTab("checklist")}
              className={classNames("rounded-2xl px-4 py-2 font-semibold transition", activeTab === "checklist" ? "bg-blue-900 text-white shadow" : "bg-slate-100 text-slate-700 hover:bg-slate-200")}
            >
              Submit Checklist
            </button>
            <button
              onClick={() => setActiveTab("dashboard")}
              className={classNames("rounded-2xl px-4 py-2 font-semibold transition", activeTab === "dashboard" ? "bg-blue-900 text-white shadow" : "bg-slate-100 text-slate-700 hover:bg-slate-200")}
            >
              Admin Dashboard
            </button>
          </nav>
        </header>

        {activeTab === "checklist" && (
          <main className="grid gap-6 lg:grid-cols-[380px_1fr]">
            <section className="rounded-3xl border bg-white p-5 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-2xl bg-blue-100 p-3 text-blue-900">
                  <CalendarDays className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">Session Details</h2>
                  <p className="text-sm text-slate-500">Fill this before the checklist.</p>
                </div>
              </div>

              <div className="space-y-4">
                <label className="block">
                  <span className="mb-1 block text-sm font-semibold">Instructor</span>
                  <select value={form.instructor} onChange={(e) => updateField("instructor", e.target.value)} className="w-full rounded-2xl border p-3 outline-none focus:ring-2 focus:ring-blue-400">
                    <option value="">Select instructor</option>
                    {instructors.map((name) => <option key={name}>{name}</option>)}
                  </select>
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label>
                    <span className="mb-1 block text-sm font-semibold">Course</span>
                    <select value={form.course} onChange={(e) => updateField("course", e.target.value)} className="w-full rounded-2xl border p-3 outline-none focus:ring-2 focus:ring-blue-400">
                      {courses.map((course) => <option key={course}>{course}</option>)}
                    </select>
                  </label>
                  <label>
                    <span className="mb-1 block text-sm font-semibold">Session Week</span>
                    <input value={form.sessionWeek} onChange={(e) => updateField("sessionWeek", e.target.value)} placeholder="Week 1" className="w-full rounded-2xl border p-3 outline-none focus:ring-2 focus:ring-blue-400" />
                  </label>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <label>
                    <span className="mb-1 block text-sm font-semibold">Date</span>
                    <input type="date" value={form.date} onChange={(e) => updateField("date", e.target.value)} className="w-full rounded-2xl border p-3 outline-none focus:ring-2 focus:ring-blue-400" />
                  </label>
                  <label>
                    <span className="mb-1 block text-sm font-semibold">Day</span>
                    <input value={form.day} onChange={(e) => updateField("day", e.target.value)} className="w-full rounded-2xl border p-3 outline-none focus:ring-2 focus:ring-blue-400" />
                  </label>
                </div>

                <label>
                  <span className="mb-1 block text-sm font-semibold">Time Slot</span>
                  <select value={form.timeSlot} onChange={(e) => updateField("timeSlot", e.target.value)} className="w-full rounded-2xl border p-3 outline-none focus:ring-2 focus:ring-blue-400">
                    {timeSlots.map((slot) => <option key={slot}>{slot}</option>)}
                  </select>
                </label>

                <label>
                  <span className="mb-1 block text-sm font-semibold">Location</span>
                  <select value={form.location} onChange={(e) => updateField("location", e.target.value)} className="w-full rounded-2xl border p-3 outline-none focus:ring-2 focus:ring-blue-400">
                    {locations.map((location) => <option key={location}>{location}</option>)}
                  </select>
                </label>

                <label>
                  <span className="mb-1 block text-sm font-semibold">Students in the Class</span>
                  <textarea value={form.students} onChange={(e) => updateField("students", e.target.value)} placeholder="Add student names or count" rows={3} className="w-full rounded-2xl border p-3 outline-none focus:ring-2 focus:ring-blue-400" />
                </label>
              </div>
            </section>

            <section className="space-y-5">
              <div className="rounded-3xl border bg-white p-5 shadow-sm">
                <div className="mb-3 flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold">Daily Pre-Class Checks</h2>
                    <p className="text-sm text-slate-500">Tick each item once it is fully ready.</p>
                  </div>
                  <div className="h-3 w-40 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-blue-700 transition-all" style={{ width: `${progress}%` }} />
                  </div>
                </div>
              </div>

              {checklistGroups.map((group, groupIndex) => {
                const Icon = group.icon;
                return (
                  <div key={group.title} className="rounded-3xl border bg-white p-5 shadow-sm">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="rounded-2xl bg-blue-100 p-3 text-blue-900">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-bold">{groupIndex + 1}. {group.title}</h3>
                    </div>
                    <div className="grid gap-3">
                      {group.items.map((item, itemIndex) => {
                        const key = `${group.title}-${itemIndex}`;
                        const checked = !!form.checkedItems[key];
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => toggleItem(key)}
                            className={classNames("flex items-start gap-3 rounded-2xl border p-3 text-left transition", checked ? "border-green-200 bg-green-50" : "border-slate-200 bg-slate-50 hover:bg-slate-100")}
                          >
                            <span className={classNames("mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border", checked ? "border-green-600 bg-green-600 text-white" : "border-slate-300 bg-white")}>
                              {checked && <CheckCircle2 className="h-4 w-4" />}
                            </span>
                            <span className="text-sm font-medium leading-6">{item}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              <div className="grid gap-4 md:grid-cols-2">
                <label className="block rounded-3xl border bg-white p-5 shadow-sm">
                  <span className="mb-2 block font-bold">Today’s Main Learning Goal</span>
                  <textarea value={form.mainLearningGoal} onChange={(e) => updateField("mainLearningGoal", e.target.value)} rows={4} className="w-full rounded-2xl border p-3 outline-none focus:ring-2 focus:ring-blue-400" placeholder="What should students learn or complete today?" />
                </label>
                <label className="block rounded-3xl border bg-white p-5 shadow-sm">
                  <span className="mb-2 block font-bold">Students Who Need Special Attention</span>
                  <textarea value={form.specialAttention} onChange={(e) => updateField("specialAttention", e.target.value)} rows={4} className="w-full rounded-2xl border p-3 outline-none focus:ring-2 focus:ring-blue-400" placeholder="Student names and support notes" />
                </label>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="block rounded-3xl border bg-white p-5 shadow-sm">
                  <span className="mb-2 block font-bold">Notes / Issues</span>
                  <textarea value={form.issues} onChange={(e) => updateField("issues", e.target.value)} rows={4} className="w-full rounded-2xl border p-3 outline-none focus:ring-2 focus:ring-blue-400" placeholder="Missing items, software problems, classroom issues, etc." />
                </label>
                <label className="block rounded-3xl border bg-white p-5 shadow-sm">
                  <span className="mb-2 block font-bold">Extra Comments</span>
                  <textarea value={form.notes} onChange={(e) => updateField("notes", e.target.value)} rows={4} className="w-full rounded-2xl border p-3 outline-none focus:ring-2 focus:ring-blue-400" placeholder="Anything else the admin team should know?" />
                </label>
              </div>

              <button
                onClick={submitChecklist}
                disabled={!form.instructor || !form.sessionWeek}
                className="flex w-full items-center justify-center gap-2 rounded-3xl bg-blue-900 px-6 py-4 text-lg font-bold text-white shadow-lg transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                <Plus className="h-5 w-5" />
                Submit Daily Pre-Checklist
              </button>
            </section>
          </main>
        )}

        {activeTab === "dashboard" && (
          <main className="space-y-6">
            <section className="grid gap-4 md:grid-cols-4">
              <StatCard icon={ClipboardCheck} label="Total Submissions" value={sessions.length} tone="bg-white" />
              <StatCard icon={CalendarDays} label="Selected Date" value={todaySessions.length} tone="bg-blue-50" />
              <StatCard icon={CheckCircle2} label="Ready for Class" value={todaySessions.filter((s) => s.status === "Ready for Class").length} tone="bg-green-50" />
              <StatCard icon={AlertTriangle} label="Issues / Incomplete" value={todaySessions.filter((s) => s.status !== "Ready for Class").length} tone="bg-amber-50" />
            </section>

            <section className="rounded-3xl border bg-white p-5 shadow-sm">
              <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-blue-100 p-3 text-blue-900">
                    <LayoutDashboard className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">Admin Dashboard</h2>
                    <p className="text-sm text-slate-500">Track daily instructor checklist submissions.</p>
                  </div>
                </div>
                <div className="flex flex-col gap-2 md:flex-row">
                  <input type="date" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} className="rounded-2xl border p-3 outline-none focus:ring-2 focus:ring-blue-400" />
                  <div className="relative">
                    <Search className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                    <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search instructor, course, class..." className="w-full rounded-2xl border py-3 pl-9 pr-3 outline-none focus:ring-2 focus:ring-blue-400 md:w-72" />
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border">
                <table className="w-full min-w-[900px] border-collapse text-left text-sm">
                  <thead className="bg-slate-100 text-slate-700">
                    <tr>
                      <th className="p-3 font-bold">Date</th>
                      <th className="p-3 font-bold">Instructor</th>
                      <th className="p-3 font-bold">Course</th>
                      <th className="p-3 font-bold">Week</th>
                      <th className="p-3 font-bold">Time</th>
                      <th className="p-3 font-bold">Location</th>
                      <th className="p-3 font-bold">Status</th>
                      <th className="p-3 font-bold">Submitted</th>
                      <th className="p-3 font-bold">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSessions.length === 0 && (
                      <tr>
                        <td colSpan="9" className="p-6 text-center text-slate-500">No checklist submissions yet.</td>
                      </tr>
                    )}
                    {filteredSessions.map((session) => (
                      <tr key={session.id} className="border-t align-top hover:bg-slate-50">
                        <td className="p-3">{session.date}</td>
                        <td className="p-3 font-semibold">{session.instructor}</td>
                        <td className="p-3">{session.course}</td>
                        <td className="p-3">{session.sessionWeek}</td>
                        <td className="p-3">{session.timeSlot}</td>
                        <td className="p-3">{session.location}</td>
                        <td className="p-3">
                          <span className={classNames("rounded-full px-3 py-1 text-xs font-bold", session.status === "Ready for Class" ? "bg-green-100 text-green-700" : session.status === "Issue Found" ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700")}>
                            {session.status}
                          </span>
                        </td>
                        <td className="p-3 text-slate-500">{session.submittedAt}</td>
                        <td className="p-3">
                          <button onClick={() => deleteSession(session.id)} className="rounded-xl p-2 text-red-600 hover:bg-red-50" title="Delete submission">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="grid gap-4 md:grid-cols-2">
              {filteredSessions.slice(0, 6).map((session) => (
                <article key={session.id} className="rounded-3xl border bg-white p-5 shadow-sm">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold">{session.course} • {session.sessionWeek}</h3>
                      <p className="text-sm text-slate-500">{session.instructor} · {session.date} · {session.timeSlot}</p>
                    </div>
                    <span className={classNames("rounded-full px-3 py-1 text-xs font-bold", session.status === "Ready for Class" ? "bg-green-100 text-green-700" : session.status === "Issue Found" ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700")}>
                      {session.status}
                    </span>
                  </div>
                  {session.mainLearningGoal && <p className="mb-2 text-sm"><strong>Learning goal:</strong> {session.mainLearningGoal}</p>}
                  {session.specialAttention && <p className="mb-2 text-sm"><strong>Special attention:</strong> {session.specialAttention}</p>}
                  {session.issues && <p className="rounded-2xl bg-amber-50 p-3 text-sm text-amber-800"><strong>Issues:</strong> {session.issues}</p>}
                </article>
              ))}
            </section>
          </main>
        )}
      </div>
    </div>
  );
}
