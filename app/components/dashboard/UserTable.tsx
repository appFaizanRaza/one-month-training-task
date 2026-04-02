import { UserTableProps } from "@/app/lib/types/usertable";
import { AvatarInitials } from "./AvatarInitials";
import { StatusBadge } from "./StatusBadge";
import { PurchaseBar } from "./PurchaseBar";

export function UserTable({ users, sortKey, onSortChange }: UserTableProps) {
  const maxPurchase = Math.max(
    ...users.map((u) => u.purchases.reduce((a, b) => a + b, 0)),
  );

  const handlePurchaseSort = () => {
    onSortChange(sortKey === "pd" ? "pa" : "pd");
  };

  if (users.length === 0) {
    return (
      <div className="border border-gray-200 dark:border-gray-800 rounded-xl p-8 text-center text-sm text-gray-400">
        No users match your filters.
      </div>
    );
  }

  return (
    <div className="border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden">
      <table className="w-full text-sm border-collapse">
        <colgroup>
          <col className="w-[35%]" />
          <col className="w-[12%]" />
          <col className="w-[18%]" />
          <col className="w-[35%]" />
        </colgroup>
        <thead className="bg-gray-50 dark:bg-gray-800/60">
          <tr>
            {["Name", "Age", "Status"].map((h) => (
              <th
                key={h}
                className="px-4 py-2.5 text-left text-[11px] font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-800"
              >
                {h}
              </th>
            ))}
            <th
              onClick={handlePurchaseSort}
              className="px-4 py-2.5 text-left text-[11px] font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-800 cursor-pointer hover:text-gray-900 dark:hover:text-gray-100 select-none"
            >
              Purchase{" "}
              <span
                className={`text-[9px] ml-0.5 ${sortKey === "pd" || sortKey === "pa" ? "opacity-100" : "opacity-30"}`}
              >
                {sortKey === "pa" ? "▲" : "▼"}
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => {
            const total = user.purchases.reduce((a, b) => a + b, 0);
            return (
              <tr
                key={user.id}
                className="border-b border-gray-100 dark:border-gray-800 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <AvatarInitials name={user.name} />
                    <span className="font-medium text-gray-900 dark:text-gray-100 truncate">
                      {user.name}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-10 text-gray-600 dark:text-gray-400">
                  {user.age}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge active={user.active} />
                </td>
                <td className="px-4 py-3">
                  <PurchaseBar value={total} max={maxPurchase} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
