"use client";

import { useState } from "react";

const feedPosts = [
  {title:"Summer Internship Fair: Now accepting student registrations", desc:"Connect with over 50+ global industry leaders and Fortune 500 companies in the main hall...", time:"2h ago"},
  {title:"Campus Library: Extended 24/7 access during finals week", desc:"Starting Monday, the central library will remain open 24 hours to support student preparation...", time:"Yesterday"},
  {title:"System Update: New course registration module is live", desc:"We have upgraded the portal to provide a more seamless experience for elective selection...", time:"2 days ago"},
];

const assignments = [
  {month:"OCT",day:"12",priority:"Critical",title:"Financial Statement Analysis",prof:"Professor Sarah Jenkins",urgent:true},
  {month:"OCT",day:"15",priority:"Normal",title:"Statistical Modeling Essay",prof:"Math Department",urgent:false},
  {month:"OCT",day:"19",priority:"Low",title:"Global Trade Case Study",prof:"Business Ethics",urgent:false},
];

const clubs = [
  {name:"Debate Club",time:"Weekly Mock Trial • 17:00"},
  {name:"Chess Society",time:"Ladder Tournament • 18:30"},
  {name:"AI Research Lab",time:"Ethics Workshop • 16:00"},
];

export default function StudentDashboard() {
  const [expandedPost, setExpandedPost] = useState(null);
  const [joinedStream, setJoinedStream] = useState(false);

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="mb-12 animate-fade-in-up">
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400 mb-2 block">Student Portal</span>
        <h1 className="text-6xl font-black tracking-tighter text-primary leading-none">Welcome back, <br/>Alexander.</h1>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Main Content */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Next Session Card */}
            <div className="bg-primary text-on-primary p-8 flex flex-col justify-between min-h-[220px] relative overflow-hidden">
              <div className="relative z-10">
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">Next Session</span>
                <h3 className="text-3xl font-bold tracking-tight mt-2">Advanced Macroeconomics</h3>
                <p className="text-sm mt-1 opacity-80">Room 402 • 14:00 PM</p>
              </div>
              <div className="relative z-10 flex items-end justify-between">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-stone-700 border-2 border-primary flex items-center justify-center text-[10px]">+12</div>
                </div>
                <button
                  onClick={() => setJoinedStream(!joinedStream)}
                  className={`text-[10px] font-black px-4 py-2 uppercase tracking-widest transition-all ${
                    joinedStream
                      ? "bg-emerald-500 text-white"
                      : "bg-surface-container-lowest text-primary hover:bg-on-primary-fixed-variant"
                  }`}
                >
                  {joinedStream ? "✓ Joined" : "Join Stream"}
                </button>
              </div>
              <div className="absolute -right-4 -bottom-4 opacity-10">
                <span className="material-symbols-outlined text-[120px]">auto_stories</span>
              </div>
            </div>

            {/* Attendance Health */}
            <div className="bg-surface-container-low p-8 flex flex-col justify-between min-h-[220px]">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-stone-500">Attendance Health</span>
                <div className="flex items-baseline gap-2 mt-2">
                  <h3 className="text-5xl font-black tracking-tighter">94.2%</h3>
                  <span className="text-xs font-bold text-stone-400 tracking-tight">+2.4% vs last month</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[94.2%] transition-all duration-1000"></div>
                </div>
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-stone-500">
                  <span>Threshold: 75%</span><span>Excellent</span>
                </div>
              </div>
            </div>
          </div>

          {/* Home Feed */}
          <div className="bg-surface-container-low p-8">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-xl font-black tracking-tight uppercase">Home Feed</h3>
                <p className="text-xs text-stone-500 font-medium mt-1">Latest updates from University administration</p>
              </div>
              <button className="text-[10px] font-bold uppercase tracking-widest border-b border-black">View all posts</button>
            </div>
            <div className="space-y-6">
              {feedPosts.map((post, i) => (
                <div
                  key={i}
                  className="flex gap-6 group cursor-pointer"
                  onClick={() => setExpandedPost(expandedPost === i ? null : i)}
                >
                  <div className="w-16 h-16 shrink-0 bg-stone-200 flex items-center justify-center">
                    <span className="material-symbols-outlined text-stone-400">article</span>
                  </div>
                  <div className={`flex-1 ${i < 2 ? "border-b border-outline-variant/20 pb-6" : "pb-2"}`}>
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-base leading-tight group-hover:underline">{post.title}</h4>
                      <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest shrink-0 ml-4">{post.time}</span>
                    </div>
                    <p className={`text-sm text-stone-500 mt-2 ${expandedPost === i ? "" : "line-clamp-1"}`}>{post.desc}</p>
                    {expandedPost === i && (
                      <button className="mt-3 text-[10px] font-bold uppercase tracking-widest text-primary hover:underline">
                        Read full article →
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Content */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          {/* Assignments */}
          <div className="bg-surface-container-lowest p-8 border border-outline-variant/20">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-[11px] font-bold uppercase tracking-widest text-primary">Assignment Deadlines</h3>
              <span className="material-symbols-outlined text-stone-400">more_horiz</span>
            </div>
            <div className="space-y-6">
              {assignments.map((a, i) => (
                <div key={i} className={`flex gap-4 ${i === 2 ? "opacity-50" : ""}`}>
                  <div className="shrink-0 flex flex-col items-center">
                    <span className={`text-xs font-black ${a.urgent ? "text-primary" : "text-stone-300"}`}>{a.month}</span>
                    <span className={`text-xl font-black ${a.urgent ? "text-primary" : "text-stone-300"}`}>{a.day}</span>
                  </div>
                  <div className="flex-1">
                    <p className={`text-xs font-bold uppercase tracking-tight ${a.urgent ? "text-error" : "text-stone-400"}`}>{a.priority}</p>
                    <h4 className="text-sm font-bold mt-1">{a.title}</h4>
                    <p className="text-[11px] text-stone-500 mt-0.5">{a.prof}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-3 bg-stone-100 hover:bg-stone-200 text-stone-600 text-[10px] font-bold uppercase tracking-widest transition-all">Submit Assignments</button>
          </div>

          {/* Active Clubs */}
          <div className="bg-surface-container-low p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-[11px] font-bold uppercase tracking-widest text-primary">Active Club Activities</h3>
              <span className="material-symbols-outlined text-stone-400 text-sm">groups</span>
            </div>
            <div className="space-y-4">
              {clubs.map(c => (
                <div key={c.name} className="group flex items-center justify-between p-3 hover:bg-surface-container-lowest transition-all cursor-pointer border-l-2 border-transparent hover:border-primary">
                  <div>
                    <h4 className="text-sm font-bold">{c.name}</h4>
                    <p className="text-[11px] text-stone-500">{c.time}</p>
                  </div>
                  <span className="material-symbols-outlined text-stone-300 group-hover:text-primary transition-colors">chevron_right</span>
                </div>
              ))}
            </div>
          </div>

          {/* Portfolio CTA */}
          <div className="relative overflow-hidden group h-40 bg-stone-900 flex items-end">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="relative z-10 p-6">
              <span className="text-[10px] font-bold text-white uppercase tracking-widest opacity-80">Portfolio Project</span>
              <h4 className="text-white font-bold text-lg leading-tight mt-1">Submit your senior thesis proposal by Friday.</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
