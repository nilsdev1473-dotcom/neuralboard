"use client";

import dynamic from "next/dynamic";

const ClientBurndown = dynamic(() => import("./BurndownChart"), {
  ssr: false,
  loading: () => <div style={{ width: "100%", height: 300 }} />,
});

export default ClientBurndown;
