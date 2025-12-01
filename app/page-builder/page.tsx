import Sidebar from "./Sidebar";

export default function PageBuilder() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 bg-slate-100">Canvas will be added</div>
    </div>
  );
}
