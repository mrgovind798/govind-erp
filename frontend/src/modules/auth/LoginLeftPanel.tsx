export default function LoginLeftPanel() {
  return (
    <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-blue-900 via-blue-700 to-indigo-600 text-white p-12 flex-col justify-between rounded-l-3xl">

      {/* Logo & Title */}
      <div>
        <h1 className="text-5xl font-bold tracking-wide">
          Govind ERP
        </h1>

        <p className="mt-4 text-xl text-blue-100">
          Enterprise Manufacturing Resource Planning
        </p>
      </div>

      {/* Welcome Section */}
      <div>
        <h2 className="text-6xl font-extrabold leading-tight">
          Hello,
          <br />
          Welcome!
        </h2>

        <p className="mt-6 text-lg text-blue-100 leading-8">
          Streamline your manufacturing business with a modern ERP
          solution for Purchase, Sales, Inventory, Production,
          Finance, HR and Reports.
        </p>
      </div>

      {/* Features */}
      <div className="grid grid-cols-2 gap-4">

        <div className="rounded-xl bg-white/10 p-4">
          🏭 Manufacturing
        </div>

        <div className="rounded-xl bg-white/10 p-4">
          📦 Inventory
        </div>

        <div className="rounded-xl bg-white/10 p-4">
          💰 Finance
        </div>

        <div className="rounded-xl bg-white/10 p-4">
          📊 Reports
        </div>

      </div>

      {/* Footer */}
      <div className="text-sm text-blue-200">
        Version 1.0 • © 2026 Govind ERP
      </div>

    </div>
  );
}