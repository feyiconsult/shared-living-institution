import type { ReactNode } from "react";
import Layout from "@theme/Layout";

export default function Programmes(): ReactNode {
  return (
    <Layout title="Programmes">
      <main
        style={{
          maxWidth: "1200px",
          margin: "40px auto",
          padding: "20px",
        }}
      >
        <h1>Programmes</h1>

        <p>
          This page will contain the institution's programmes.
        </p>
      </main>
    </Layout>
  );
}