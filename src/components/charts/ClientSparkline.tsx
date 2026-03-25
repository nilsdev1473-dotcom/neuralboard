"use client";

import dynamic from "next/dynamic";

const ClientSparkline = dynamic(() => import("./SparklineChart"), {
  ssr: false,
  loading: () => <div style={{ width: "100%", height: 40 }} />,
});

export default ClientSparkline;
