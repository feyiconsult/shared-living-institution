import type { ReactNode } from "react";
import Layout from "@theme/Layout";

export default function Governance(): ReactNode {
  return (
    <Layout title="Governance">
      <main
        style={{
          maxWidth: "1200px",
          margin: "40px auto",
          padding: "20px",
        }}
      >
        <h1>Governance</h1>

        <p>
          Governance policies, authorities and decision rights.
        </p>
      </main>
    </Layout>
  );
}