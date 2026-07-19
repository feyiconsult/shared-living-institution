import Layout from "@theme/Layout";
import InstitutionDocument from "@site/src/components/InstitutionDocument";

export default function InstitutionBlueprint() {
  return (
    <Layout title="Institution Blueprint">
      <InstitutionDocument
  documentId="BP-001"
  title="Institution Blueprint"
  purpose="Defines the permanent strategic structure and institutional architecture of the Shared-Living Institution."

  version="1.0"

  status="Draft"

  owner="Institution Development Office"

  lastUpdated="19 July 2026"

  progress={30}

  relatedDocuments={[
    "North Star",
    "Project Charter",
    "Governance Framework",
    "Institutional Functions Framework",
  ]}
>
        <h2>Executive Summary</h2>

        <p>
          The Shared-Living Institution exists to reduce the cost of urban
          living through trusted collaboration.
        </p>

        <p>
          It begins with shared housing and evolves into an institution for
          collaborative living and shared prosperity.
        </p>

        <h2>Current Focus</h2>

        <p>
          Version 1 focuses on trusted shared housing as the entry point into
          the institution.
        </p>
      </InstitutionDocument>
    </Layout>
  );
}