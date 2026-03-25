// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// const API_BASE = "http://localhost:5000/api/auth";

// // ── Helper: decode JWT payload ─────────────────────────────────────────────────
// const decodeToken = (token) => {
//   try {
//     return JSON.parse(atob(token.split(".")[1]));
//   } catch {
//     return null;
//   }
// };

// // ── Sidebar nav item ───────────────────────────────────────────────────────────
// const NavItem = ({ icon, label, active, onClick }) => (
//   <button
//     onClick={onClick}
//     className={`w-full flex items-center gap-3 px-5 py-2.5 text-sm text-left transition-all border-l-2 ${
//       active
//         ? "bg-blue-50 text-blue-700 border-blue-500 font-medium"
//         : "text-gray-500 border-transparent hover:bg-gray-50 hover:text-gray-800"
//     }`}
//   >
//     {icon}
//     {label}
//   </button>
// );

// // ── Stat card ──────────────────────────────────────────────────────────────────
// const StatCard = ({ label, value, delta, deltaType, iconBg, icon }) => (
//   <div className="bg-white border border-gray-100 rounded-xl p-4">
//     <div
//       className="w-8 h-8 rounded-lg flex items-center justify-center mb-3"
//       style={{ background: iconBg }}
//     >
//       {icon}
//     </div>
//     <p className="text-xs text-gray-400 mb-1">{label}</p>
//     <p className="text-2xl font-medium text-gray-900 leading-none">{value}</p>
//     <p
//       className={`text-xs mt-1.5 ${
//         deltaType === "up"
//           ? "text-green-600"
//           : deltaType === "down"
//           ? "text-red-500"
//           : "text-gray-400"
//       }`}
//     >
//       {delta}
//     </p>
//   </div>
// );

// // ── Main Dashboard ─────────────────────────────────────────────────────────────
// export default function Dashboard() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState({ name: "", email: "" });
//   const [activeNav, setActiveNav] = useState("dashboard");
//   const [loginTime] = useState(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
//   const [today] = useState(
//     new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })
//   );

//   // ── Load user from token or /me endpoint ─────────────────────────────────────
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) {
//       navigate("/login");
//       return;
//     }

//     // Optimistically decode token for instant display
//     const payload = decodeToken(token);
//     if (payload?.name) setUser({ name: payload.name, email: payload.email || "" });

//     // Then verify with server and get fresh data
//     axios
//       .get(`${API_BASE}/me`, { headers: { Authorization: `Bearer ${token}` } })
//       .then((res) => setUser({ name: res.data.user.name, email: res.data.user.email }))
//       .catch(() => {
//         // Token invalid/expired — force logout
//         localStorage.removeItem("token");
//         navigate("/login");
//       });
//   }, [navigate]);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     navigate("/login");
//   };

//   const initials = user.name
//     .split(" ")
//     .map((w) => w[0])
//     .join("")
//     .slice(0, 2)
//     .toUpperCase();

//   const firstName = user.name.split(" ")[0] || "there";

//   // ── Profile completion ────────────────────────────────────────────────────────
//   const profileItems = [
//     { label: "Email", status: "done", pct: 100 },
//     { label: "Password", status: "done", pct: 100 },
//     { label: "Profile photo", status: "missing", pct: 0 },
//     { label: "Email verified", status: "pending", pct: 0 },
//     { label: "2FA enabled", status: "off", pct: 0 },
//   ];

//   const profilePct = Math.round(
//     (profileItems.filter((i) => i.status === "done").length / profileItems.length) * 100
//   );

//   return (
//     <div className="flex h-screen bg-gray-50 font-sans">
//       {/* ── Sidebar ── */}
//       <aside className="w-56 min-w-[224px] bg-white border-r border-gray-100 flex flex-col">
//         {/* Logo */}
//         <div className="px-5 py-5 border-b border-gray-100">
//           <span className="text-lg font-medium tracking-tight">
//             Inside<span className="text-blue-500">Box</span>
//           </span>
//         </div>

//         {/* Nav */}
//         <nav className="flex-1 py-3">
//           <p className="px-5 pt-3 pb-1 text-[11px] font-medium text-gray-400 uppercase tracking-wider">
//             Main
//           </p>
//           <NavItem
//             active={activeNav === "dashboard"}
//             onClick={() => setActiveNav("dashboard")}
//             label="Dashboard"
//             icon={
//               <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
//                 <rect x="1" y="1" width="6" height="6" rx="1.5" fill="currentColor" opacity="0.8" />
//                 <rect x="9" y="1" width="6" height="6" rx="1.5" fill="currentColor" opacity="0.4" />
//                 <rect x="1" y="9" width="6" height="6" rx="1.5" fill="currentColor" opacity="0.4" />
//                 <rect x="9" y="9" width="6" height="6" rx="1.5" fill="currentColor" opacity="0.4" />
//               </svg>
//             }
//           />
//           <NavItem
//             active={activeNav === "analytics"}
//             onClick={() => setActiveNav("analytics")}
//             label="Analytics"
//             icon={
//               <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
//                 <polyline points="1,11 5,7 8,9 12,4 15,6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
//               </svg>
//             }
//           />
//           <NavItem
//             active={activeNav === "users"}
//             onClick={() => setActiveNav("users")}
//             label="Users"
//             icon={
//               <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
//                 <circle cx="6" cy="5" r="3" stroke="currentColor" strokeWidth="1.4" />
//                 <path d="M1 13c0-2.8 2.2-4 5-4s5 1.2 5 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
//                 <path d="M12 7v4M10 9h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
//               </svg>
//             }
//           />
//           <p className="px-5 pt-4 pb-1 text-[11px] font-medium text-gray-400 uppercase tracking-wider">
//             Account
//           </p>
//           <NavItem
//             active={activeNav === "password"}
//             onClick={() => navigate("/dashboard/change-password")}
//             label="Change password"
//             icon={
//               <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
//                 <rect x="3" y="7" width="10" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
//                 <path d="M5 7V5a3 3 0 016 0v2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
//                 <circle cx="8" cy="11" r="1" fill="currentColor" />
//               </svg>
//             }
//           />
//           <NavItem
//             active={activeNav === "settings"}
//             onClick={() => setActiveNav("settings")}
//             label="Settings"
//             icon={
//               <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
//                 <circle cx="8" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.4" />
//                 <path d="M8 1v2M8 13v2M1 8h2M13 8h2M2.93 2.93l1.41 1.41M11.66 11.66l1.41 1.41M2.93 13.07l1.41-1.41M11.66 4.34l1.41-1.41" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
//               </svg>
//             }
//           />
//         </nav>

//         {/* User footer */}
//         <div className="px-5 py-4 border-t border-gray-100">
//           <div className="flex items-center gap-2.5">
//             <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-700 text-xs font-medium flex-shrink-0">
//               {initials || "?"}
//             </div>
//             <div className="min-w-0">
//               <p className="text-sm font-medium text-gray-800 truncate">{user.name || "Loading…"}</p>
//               <p className="text-[11px] text-gray-400 truncate">{user.email}</p>
//             </div>
//             <button
//               onClick={handleLogout}
//               title="Logout"
//               className="ml-auto text-gray-300 hover:text-red-500 hover:bg-red-50 rounded p-1 transition-colors flex-shrink-0"
//             >
//               <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none">
//                 <path d="M6 2H3a1 1 0 00-1 1v10a1 1 0 001 1h3M11 11l3-3-3-3M14 8H6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
//               </svg>
//             </button>
//           </div>
//         </div>
//       </aside>

//       {/* ── Main content ── */}
//       <div className="flex-1 flex flex-col overflow-hidden">
//         {/* Topbar */}
//         <header className="bg-white border-b border-gray-100 px-7 py-3.5 flex items-center justify-between">
//           <div>
//             <p className="text-base font-medium text-gray-900">
//               Good morning, {firstName} 👋
//             </p>
//             <p className="text-xs text-gray-400 mt-0.5">{today}</p>
//           </div>
//           <span className="text-xs bg-blue-50 text-blue-700 font-medium px-3 py-1 rounded-md">
//             Free Plan
//           </span>
//         </header>

//         {/* Page content */}
//         <main className="flex-1 overflow-y-auto p-7">

//           {/* Stats grid */}
//           <div className="grid grid-cols-4 gap-3.5 mb-6">
//             <StatCard
//               label="Sessions today"
//               value="1"
//               delta="First login today"
//               deltaType="up"
//               iconBg="#E6F1FB"
//               icon={
//                 <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
//                   <path d="M8 1a7 7 0 100 14A7 7 0 008 1zm0 3v4l3 2" stroke="#185FA5" strokeWidth="1.4" strokeLinecap="round" />
//                 </svg>
//               }
//             />
//             <StatCard
//               label="Account status"
//               value="Active"
//               delta="Verified"
//               deltaType="up"
//               iconBg="#EAF3DE"
//               icon={
//                 <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
//                   <circle cx="8" cy="6" r="3" stroke="#3B6D11" strokeWidth="1.4" />
//                   <path d="M2 14c0-3 2.7-5 6-5s6 2 6 5" stroke="#3B6D11" strokeWidth="1.4" strokeLinecap="round" />
//                 </svg>
//               }
//             />
//             <StatCard
//               label="Days since joined"
//               value="1"
//               delta="Member since today"
//               deltaType="neutral"
//               iconBg="#FAEEDA"
//               icon={
//                 <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
//                   <rect x="2" y="4" width="12" height="9" rx="1.5" stroke="#854F0B" strokeWidth="1.4" />
//                   <path d="M5 4V3a3 3 0 016 0v1" stroke="#854F0B" strokeWidth="1.4" strokeLinecap="round" />
//                 </svg>
//               }
//             />
//             <StatCard
//               label="Plan"
//               value="Free"
//               delta="Upgrade →"
//               deltaType="neutral"
//               iconBg="#FBEAF0"
//               icon={
//                 <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
//                   <path d="M8 1l1.8 3.6L14 5.6l-3 2.9.7 4.1L8 10.5l-3.7 2.1.7-4.1-3-2.9 4.2-.6L8 1z" stroke="#993556" strokeWidth="1.3" strokeLinejoin="round" />
//                 </svg>
//               }
//             />
//           </div>

//           {/* Two columns */}
//           <div className="grid grid-cols-[1fr_320px] gap-4">

//             {/* Activity table */}
//             <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
//               <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between">
//                 <p className="text-sm font-medium text-gray-900">Recent activity</p>
//                 <span className="text-[11px] bg-blue-50 text-blue-700 font-medium px-2.5 py-0.5 rounded-full">
//                   Live
//                 </span>
//               </div>
//               <table className="w-full text-sm">
//                 <thead>
//                   <tr className="bg-gray-50 border-b border-gray-100">
//                     <th className="text-left px-5 py-2.5 text-[11px] font-medium text-gray-400 uppercase tracking-wide">Event</th>
//                     <th className="text-left px-5 py-2.5 text-[11px] font-medium text-gray-400 uppercase tracking-wide">Time</th>
//                     <th className="text-left px-5 py-2.5 text-[11px] font-medium text-gray-400 uppercase tracking-wide">IP Address</th>
//                     <th className="text-left px-5 py-2.5 text-[11px] font-medium text-gray-400 uppercase tracking-wide">Status</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {[
//                     { event: "Login", time: loginTime, ip: "127.0.0.1", status: "Success", color: "green" },
//                     { event: "Account created", time: "Today", ip: "127.0.0.1", status: "New", color: "blue" },
//                     { event: "Email verified", time: "Pending", ip: "—", status: "Pending", color: "amber" },
//                   ].map((row, i) => (
//                     <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
//                       <td className="px-5 py-3 text-gray-800">{row.event}</td>
//                       <td className="px-5 py-3 text-gray-500">{row.time}</td>
//                       <td className="px-5 py-3 text-gray-500 font-mono text-xs">{row.ip}</td>
//                       <td className="px-5 py-3">
//                         <span className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full ${
//                           row.color === "green" ? "bg-green-50 text-green-700" :
//                           row.color === "blue"  ? "bg-blue-50 text-blue-700" :
//                           "bg-amber-50 text-amber-700"
//                         }`}>
//                           {row.status}
//                         </span>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>

//             {/* Right column */}
//             <div className="flex flex-col gap-4">

//               {/* Profile completion */}
//               <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
//                 <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between">
//                   <p className="text-sm font-medium text-gray-900">Profile completion</p>
//                   <span className="text-xs text-gray-400">{profilePct}%</span>
//                 </div>
//                 <div className="p-4 space-y-3">
//                   {profileItems.map((item, i) => (
//                     <div key={i}>
//                       <div className="flex justify-between text-xs mb-1.5">
//                         <span className="text-gray-500">{item.label}</span>
//                         <span className={
//                           item.status === "done" ? "text-green-600" :
//                           item.status === "pending" ? "text-amber-600" :
//                           "text-red-500"
//                         }>
//                           {item.status === "done" ? "Done" :
//                            item.status === "pending" ? "Pending" :
//                            item.status === "missing" ? "Missing" : "Off"}
//                         </span>
//                       </div>
//                       <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
//                         <div
//                           className={`h-full rounded-full ${
//                             item.status === "done" ? "bg-green-500" :
//                             item.status === "pending" ? "bg-amber-400" : "bg-red-400"
//                           }`}
//                           style={{ width: `${item.pct}%` }}
//                         />
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Quick actions */}
//               <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
//                 <div className="px-5 py-3.5 border-b border-gray-100">
//                   <p className="text-sm font-medium text-gray-900">Quick actions</p>
//                 </div>
//                 <div className="divide-y divide-gray-50">
//                   {[
//                     { dot: "#378ADD", title: "Edit profile", sub: "Update your name or email", path: "/dashboard/profile" },
//                     { dot: "#639922", title: "Change password", sub: "Recommended every 90 days", path: "/dashboard/change-password" },
//                     { dot: "#E24B4A", title: "Enable 2FA", sub: "Secure your account", path: "/dashboard/2fa" },
//                   ].map((item, i) => (
//                     <button
//                       key={i}
//                       onClick={() => navigate(item.path)}
//                       className="w-full flex items-start gap-3 px-5 py-3 hover:bg-gray-50 transition-colors text-left"
//                     >
//                       <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: item.dot }} />
//                       <div>
//                         <p className="text-sm text-gray-800">{item.title}</p>
//                         <p className="text-xs text-gray-400 mt-0.5">{item.sub}</p>
//                       </div>
//                     </button>
//                   ))}
//                 </div>
//               </div>

//             </div>
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// }
