"use client";

import { OrdersChartCard } from "@/components/application/dashboard/orders-chart-card";
import { RevenueChartCard } from "@/components/application/dashboard/revenue-chart-card";
import { StatCards } from "@/components/application/dashboard/stat-cards";
import { Scaled } from "./frames";

export default {
  "/components/stat-cards": () => (
    <Scaled width={330} insetRight>
      <StatCards variant="footer" count={1} columns={1} />
    </Scaled>
  ),
  "/components/revenue-chart-card": () => (
    <Scaled width={560}>
      <RevenueChartCard />
    </Scaled>
  ),
  "/components/orders-chart-card": () => (
    <Scaled width={560}>
      <OrdersChartCard />
    </Scaled>
  ),
};
