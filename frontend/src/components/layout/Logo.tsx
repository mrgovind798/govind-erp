export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white shadow-lg">
        G
      </div>

      <div>
        <h1 className="text-lg font-bold text-gray-900 dark:text-white">
          Govind ERP
        </h1>

        <p className="text-xs text-gray-500">
          Enterprise Manufacturing Solution
        </p>
      </div>
    </div>
  );
}