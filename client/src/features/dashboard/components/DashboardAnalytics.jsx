import React from 'react';
import { DollarSign, Eye, Users, Heart } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Data placed right here for easy backend integration later
const CHART_DATA = [
  { name: 'Mon', revenue: 240, views: 400 },
  { name: 'Tue', revenue: 139, views: 300 },
  { name: 'Wed', revenue: 980, views: 200 },
  { name: 'Thu', revenue: 390, views: 278 },
  { name: 'Fri', revenue: 480, views: 189 },
  { name: 'Sat', revenue: 380, views: 239 },
  { name: 'Sun', revenue: 430, views: 349 },
];

export function DashboardStats({ totalViews, totalLikes, followers }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="bg-white dark:bg-[#121212] p-2 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition"><DollarSign size={48}/></div>
        <div className="flex items-center gap-2 text-gray-500 dark:text-zinc-400 mb-2"><span className="text-[10px] font-bold uppercase tracking-wider text-[#5C1A24] dark:text-[#b06060]">Revenue</span></div>
        <div className="text-2xl font-bold">$12,450</div>
      </div>
      <div className="bg-white dark:bg-[#121212] p-2 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition"><Eye size={48}/></div>
        <div className="flex items-center gap-2 text-gray-500 dark:text-zinc-400 mb-2"><span className="text-[10px] font-bold uppercase tracking-wider text-[#5C1A24] dark:text-[#b06060]">Total Views</span></div>
        <div className="text-2xl font-bold">{totalViews}</div>
      </div>
      <div className="bg-white dark:bg-[#121212] p-2 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition"><Users size={48}/></div>
        <div className="flex items-center gap-2 text-gray-500 dark:text-zinc-400 mb-2"><span className="text-[10px] font-bold uppercase tracking-wider text-[#5C1A24] dark:text-[#b06060]">Followers</span></div>
        <div className="text-2xl font-bold">{followers || 0}</div>
      </div>
      <div className="bg-white dark:bg-[#121212] p-2 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition"><Heart size={48}/></div>
        <div className="flex items-center gap-2 text-gray-500 dark:text-zinc-400 mb-2"><span className="text-[10px] font-bold uppercase tracking-wider text-[#5C1A24] dark:text-[#b06060]">Total Likes</span></div>
        <div className="text-2xl font-bold">{totalLikes}</div>
      </div>
    </div>
  );
}

export function DashboardChart() {
  return (
    <div className="bg-white dark:bg-[#121212] border border-gray-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm">
      <h2 className="text-lg font-bold mb-6 text-gray-900 dark:text-white">Growth Analytics</h2>
      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={CHART_DATA} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#5C1A24" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#5C1A24" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#3f3f46" opacity={0.2} />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#71717a' }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#71717a' }} />
            <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #27272a', backgroundColor: '#18181b', color: '#fff' }} itemStyle={{ color: '#fff' }} />
            <Area type="monotone" dataKey="views" stroke="#5C1A24" strokeWidth={3} fill="url(#colorViews)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}