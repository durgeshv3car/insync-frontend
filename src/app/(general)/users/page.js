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
              fontSize: "var(--font-size-lg)",
              fontWeight: 600,
              fontFamily: "var(--font-mono)",
            }}
          >
            !
          </div>
          <h2
            style={{
              fontFamily: "var(--font-primary)",
              fontSize: "var(--font-size-2xl)",
              fontWeight: 700,
              lineHeight: 1.35,
              color: "#1d1d1d",
              marginBottom: "6px",
              letterSpacing: "var(--letter-spacing-heading)",
            }}
          >
            Access Restricted
          </h2>
          <p style={{ color: "#7a7169", fontFamily: "var(--font-primary)", fontSize: "var(--font-size-base)", margin: 0, lineHeight: 1.6 }}>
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
