import type { ReactNode } from "react";
import Layout from "@theme/Layout";

export default function Projects(): ReactNode {
  return (
    <Layout title="Projects">
      <main
        style={{
          maxWidth: "1200px",
          margin: "40px auto",
          padding: "20px",
        }}
      >
        <h1>Projects</h1>

        <p>
          This page will contain institutional projects.
        </p>
      </main>
    </Layout>
  );
}