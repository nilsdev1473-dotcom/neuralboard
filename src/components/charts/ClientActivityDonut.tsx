"use client";

import dynamic from "next/dynamic";

const ClientActivityDonut = dynamic(() => import("./ActivityDonut"), {
  ssr: false,
  loading: () => <div style={{ width: "100%", height: 240 }} />,
});

export default ClientActivityDonut;
