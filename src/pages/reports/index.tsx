import type { ReactNode } from "react";
import Layout from "@theme/Layout";

export default function Reports(): ReactNode {
  return (
    <Layout title="Reports">
      <main
        style={{
          maxWidth: "1200px",
          margin: "40px auto",
          padding: "20px",
        }}
      >
        <h1>Reports</h1>

        <p>
          This page will contain institutional reports.
        </p>
      </main>
    </Layout>
  );
}