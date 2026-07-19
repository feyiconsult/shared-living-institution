import type { ReactNode } from "react";
import Layout from "@theme/Layout";

export default function KnowledgeCentre(): ReactNode {
  return (
    <Layout title="Knowledge Centre">
      <main
        style={{
          maxWidth: "1200px",
          margin: "40px auto",
          padding: "20px",
        }}
      >
        <h1>Knowledge Centre</h1>

        <p>
          This page will contain the institutional knowledge repository.
        </p>
      </main>
    </Layout>
  );
}