"use client";

import { useState, useMemo } from "react";
import { StatCard } from "@/app/components/dashboard/StatCard";
import { SearchInput } from "@/app/components/dashboard/SearchInput";
import { Toggle } from "@/app/components/dashboard/Toggle";
import { SortSelect } from "@/app/components/dashboard/SortSelect";
import { UserTable } from "@/app/components/dashboard/UserTable";
import { SortKey } from "@/app/lib/types/dashboard.types";
import { LABELS } from "@/app/constants/labels";
import { USERS } from "@/app/data/user.data";
import { getTotal } from "@/app/lib/helpers/user.helpers";

export default function UserDashboard() {
  const [search, setSearch] = useState("");
  const [activeOnly, setActiveOnly] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>("pd");

  const stats = useMemo(() => {
    const active = USERS.filter((u) => u.active);
    const avgAge = (
      USERS.reduce((s, u) => s + u.age, 0) / USERS.length
    ).toFixed(1);
    const totalRev = USERS.reduce((s, u) => s + getTotal(u), 0);
    const top = [...USERS].sort((a, b) => getTotal(b) - getTotal(a))[0];
    return { active: active.length, avgAge, totalRev, top };
  }, []);

  const filtered = useMemo(() => {
    let list = USERS.slice();
    if (search)
      list = list.filter((u) =>
        u.name.toLowerCase().includes(search.toLowerCase()),
      );
    if (activeOnly) list = list.filter((u) => u.active);
    if (sortKey === "pd") list.sort((a, b) => getTotal(b) - getTotal(a));
    if (sortKey === "pa") list.sort((a, b) => getTotal(a) - getTotal(b));
    if (sortKey === "aa") list.sort((a, b) => a.age - b.age);
    if (sortKey === "ad") list.sort((a, b) => b.age - a.age);
    return list;
  }, [search, activeOnly, sortKey]);

  return (
    <div className="p-6 flex flex-col gap-5 min-h-screen bg-gray-50 dark:bg-gray-950">
      <h1 className="text-3xl text-center">{LABELS.DASHBOARD.HEADING}</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        <StatCard
          label={LABELS.DASHBOARD.ACTIVE_USERS}
          value={`${stats.active} / ${USERS.length}`}
          sub={`${Math.round((stats.active / USERS.length) * 100)}% active rate`}
        />
        <StatCard
          label={LABELS.DASHBOARD.AVG_AGE}
          value={stats.avgAge}
          sub={LABELS.DASHBOARD.YEARS}
        />
        <StatCard
          label={LABELS.DASHBOARD.TOTAL_REVENUE}
          value={`₹${stats.totalRev.toLocaleString("en-IN")}`}
          sub={LABELS.DASHBOARD.ACROSS_USERS.replace(
            "{count}",
            USERS.length.toString(),
          )}
          accent
        />
        <StatCard
          label={LABELS.DASHBOARD.TOP_BUYER}
          value={stats.top.name.split(" ")[0]}
          sub={`₹${getTotal(stats.top).toLocaleString("en-IN")}`}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <SearchInput value={search} onChange={setSearch} />
        <Toggle
          checked={activeOnly}
          onChange={setActiveOnly}
          label={LABELS.DASHBOARD.ACTIVE_ONLY}
        />
        <SortSelect value={sortKey} onChange={setSortKey} />
      </div>

      <UserTable users={filtered} sortKey={sortKey} onSortChange={setSortKey} />
    </div>
  );
}
