import UserPage from "./components/User";
import { checkPermissions } from "../checkPermissions";


export default async function Page() {
  const isSuperAdmin = await checkPermissions();

  if (!isSuperAdmin) {
    return (
      <div className="app-page-wrapper">
        <div
          style={{
            maxWidth: "520px",
            margin: "60px auto",
            backgroundColor: "#ffffff",
            border: "1px solid #eee1d4",
            borderRadius: "8px",
            padding: "40px 32px",
            textAlign: "center",
            boxShadow: "0 1px 4px rgba(50, 48, 47, 0.04)",
          }}
        >
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "6px",
              backgroundColor: "#fdf5f5",
              border: "1px solid #f5dcdc",
              color: "#85242b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 12px",
              fontSize: "0.95rem",
              fontWeight: 700,
              fontFamily: '"DM Mono", monospace',
            }}
          >
            !
          </div>
          <h2
            style={{
              fontFamily: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
              fontSize: "1.05rem",
              fontWeight: 700,
              color: "#1d1d1d",
              marginBottom: "6px",
              letterSpacing: "-0.01em",
            }}
          >
            Access Restricted
          </h2>
          <p style={{ color: "#7a7169", fontSize: "0.78rem", margin: 0, lineHeight: 1.45 }}>
            You do not have administrative privileges to manage user credentials and campaign allocations.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <UserPage />
    </>
  );
}
