"use client";

export default function Sidebar() {
  return (
    <div className="w-[320px] bg-slate-900 h-screen text-white p-4">
      <h2 className="text-xl mb-4 font-semibold">Components</h2>
      <div className="space-y-3">
        <div draggable className="p-4 bg-slate-800 rounded">
          Header
        </div>
        <div draggable className="p-4 bg-slate-800 rounded">
          Card
        </div>
        <div draggable className="p-4 bg-slate-800 rounded">
          Text Content
        </div>
      </div>
    </div>
  );
}
