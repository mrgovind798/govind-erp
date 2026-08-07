import LoginLeftPanel from "./LoginLeftPanel";
import LoginRightPanel from "./LoginRightPanel";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="flex w-full max-w-7xl overflow-hidden rounded-3xl shadow-2xl">

        <LoginLeftPanel />

        <LoginRightPanel />

      </div>
    </div>
  );
}