export default function ExecutiveSummary() {
  return (
    <section
      style={{
        border: "1px solid #ddd",
        borderRadius: "12px",
        padding: "24px",
        marginBottom: "40px",
        background: "#ffffff",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
      }}
    >
      <h2>Executive Summary</h2>

      <table style={{ width: "100%" }}>
        <tbody>

          <tr>
            <td><strong>Institution Progress</strong></td>
            <td>35%</td>
          </tr>

          <tr>
            <td><strong>Current Sprint</strong></td>
            <td>Sprint 8</td>
          </tr>

          <tr>
            <td><strong>Institution Health</strong></td>
            <td>Healthy</td>
          </tr>

          <tr>
            <td><strong>Next Milestone</strong></td>
            <td>Governance Framework</td>
          </tr>

        </tbody>
      </table>

    </section>
  );
}