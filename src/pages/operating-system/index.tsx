import type { ReactNode } from "react";
import Layout from "@theme/Layout";

export default function OperatingSystem(): ReactNode {
  return (
    <Layout title="Operating System">
      <main
        style={{
          maxWidth: "1200px",
          margin: "40px auto",
          padding: "20px",
        }}
      >
        <h1>Operating System</h1>

        <p>
          This page will contain the Institutional Operating System.
        </p>
      </main>
    </Layout>
  );
}