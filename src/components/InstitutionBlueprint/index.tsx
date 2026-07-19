import ModuleTemplate from "@site/src/components/ModuleTemplate";
import InstitutionRecord from "@site/src/components/InstitutionRecord";
import InstitutionNavigator from "@site/src/components/InstitutionNavigator";

export default function InstitutionBlueprint() {
  return (
    <ModuleTemplate
      title="Institution Blueprint"

      navigation={
        <InstitutionNavigator
          title="Sections"
          items={[
            { id: "purpose", label: "Purpose" },
            { id: "vision", label: "Vision" },
            { id: "mission", label: "Mission" },
            { id: "principles", label: "Core Principles" },
            { id: "objectives", label: "Strategic Objectives" },
            { id: "values", label: "Institutional Values" },
            { id: "structure", label: "Organizational Structure" },
            { id: "identity", label: "Institutional Identity" },
          ]}
        />
      }

      inspector={
        <>
          <h3>Institution Status</h3>

          <p><strong>Completion</strong></p>
          <p>35%</p>

          <hr />

          <p><strong>Current Sprint</strong></p>
          <p>20</p>

          <hr />

          <p><strong>Status</strong></p>
          <p>Active</p>
        </>
      }
    >
      <section id="purpose">
       <InstitutionRecord
  title="Purpose"
  status="Draft"
  owner="Institution Design Team"
  version="0.1"
  updated="17 July 2026"
  reviewCycle="Quarterly"
>
          <p>
            The purpose defines why the Shared-Living Institution exists.
          </p>

          <p>
            It serves as the institution's enduring reason for existence
            and becomes the reference point for every major decision,
            programme, policy and initiative.
          </p>

          <div
            style={{
              marginTop: "30px",
              padding: "20px",
              background: "#F8FAFC",
              borderRadius: "10px",
              border: "1px solid #E5E7EB",
            }}
          >
            <strong>Current Task</strong>

            <p>
              Draft the official institutional Purpose statement.
            </p>
          </div>
        </InstitutionRecord>
      </section>
    </ModuleTemplate>
  );
}