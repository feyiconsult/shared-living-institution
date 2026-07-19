import type { ReactNode } from "react";

import PageLayout from "@site/src/layouts/PageLayout";
import ModuleTemplate from "@site/src/components/ModuleTemplate";
import InstitutionNavigator from "@site/src/components/InstitutionNavigator";

export default function DevelopmentHistoryPage(): ReactNode {
  return (
    <PageLayout title="Development History">

      <ModuleTemplate
        title="Development History"

        navigation={
          <InstitutionNavigator
            title="Development Sprints"
            items={[
              { id: "sprint20", label: "Sprint 20" },
            ]}
          />
        }

        inspector={
          <>
            <h3>Development Status</h3>

            <p><strong>Current Sprint</strong></p>
            <p>22</p>

            <hr />

            <p><strong>Total Modules</strong></p>
            <p>2</p>

            <hr />

            <p><strong>Status</strong></p>
            <p>Active</p>
          </>
        }
      >

        <section id="sprint20">

          <h2>Sprint 20</h2>

          <p>
            Institutional Record Standard
          </p>

          <p>
            Created the first reusable Institutional Record component.
          </p>

        </section>

      </ModuleTemplate>

    </PageLayout>
  );
}