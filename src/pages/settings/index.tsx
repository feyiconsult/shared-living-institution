import type { ReactNode } from "react";
import Layout from "@theme/Layout";

export default function Settings(): ReactNode {
  return (
    <Layout title="Settings">
      <main
        style={{
          maxWidth: "1200px",
          margin: "40px auto",
          padding: "20px",
        }}
      >
        <h1>Settings</h1>

        <p>
          This page will contain system settings.
        </p>
      </main>
    </Layout>
  );
}