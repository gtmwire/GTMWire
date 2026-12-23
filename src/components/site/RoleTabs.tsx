import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { MiniWire } from "./MiniWire";

const ROLES = [
  {
    id: "founder",
    label: "Founder",
    line: "Outbound activity keeps rising, yet qualified pipeline stays flat and unpredictable.",
    breakAt: 0,
  },
  {
    id: "sales",
    label: "Sales",
    line: "Account executives spend selling hours fixing stale contact records and walking into meetings with no context.",
    breakAt: 3,
  },
  {
    id: "marketing",
    label: "Marketing",
    line: "Buying signals and demand are captured, but outbound still runs on static lists disconnected from timing.",
    breakAt: 2,
  },
  {
    id: "revops",
    label: "RevOps",
    line: "Data vendors, enrichment tools, and sequencers operate in silos while duplicate records pile up in the CRM.",
    breakAt: 1,
  },
] as const;

export function RoleTabs() {
  const [value, setValue] = useState<string>(ROLES[0].id);
  // Only tab changes animate; the first panel renders in place.
  const [changed, setChanged] = useState(false);
  const reduced = useReducedMotion();

  return (
    <Tabs
      value={value}
      onValueChange={(next) => {
        setChanged(true);
        setValue(next);
      }}
    >
      <TabsList
        aria-label="Your role"
        className="grid h-auto w-full grid-cols-2 gap-1 rounded-lg border border-mist-line bg-white p-1 sm:inline-grid sm:w-auto sm:grid-cols-4"
      >
        {ROLES.map((role) => (
          <TabsTrigger
            key={role.id}
            value={role.id}
            className="rounded-md px-5 py-2.5 text-base font-medium text-slate hover:text-navy focus-visible:ring-0 focus-visible:ring-offset-0 data-[state=active]:bg-navy data-[state=active]:text-white data-[state=active]:shadow-none"
          >
            {role.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {ROLES.map((role) => (
        <TabsContent
          key={role.id}
          value={role.id}
          className="mt-5 rounded-xl border border-mist-line bg-white p-6 md:p-10"
        >
          <motion.div
            initial={changed && !reduced ? { opacity: 0, y: 10 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12"
          >
            <p className="font-display text-2xl leading-snug font-bold tracking-tight text-navy md:text-[32px] md:leading-[1.2] lg:col-span-7">
              {role.line}
            </p>
            <div className="lg:col-span-5">
              <MiniWire breakAt={role.breakAt} />
            </div>
          </motion.div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
