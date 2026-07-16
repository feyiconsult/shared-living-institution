type DashboardCardProps = {
  title: string;
  progress: number;
};

export default function DashboardCard({
  title,
  progress,
}: DashboardCardProps) {
  return (
    <div
      style={{
        background: "#ffffff",
        border: "1px solid #dddddd",
        borderRadius: "12px",
        padding: "24px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      }}
    >
      <h3>{title}</h3>

      <p>
        <strong>Progress:</strong> {progress}%
      </p>

      <progress
        value={progress}
        max="100"
        style={{ width: "100%" }}
      />

      <br />
      <br />

      <button>Continue</button>
    </div>
  );
}