
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function AdminPage() {
  const supabase = createClient();

  // Check whether a user is signed in
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/admin/login");
  }

  // Check the user's administrator role
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profileError || profile?.role !== "super_admin") {
    redirect("/");
  }

  return (
    <main style={{ padding: "40px", maxWidth: "1100px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "32px", fontWeight: "bold" }}>
        Chanani Hub Admin
      </h1>

      <p style={{ color: "#666", marginTop: "8px" }}>
        Welcome to your store management dashboard.
      </p>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginTop: "35px",
        }}
      >
        <div style={{ border: "1px solid #ddd", padding: "24px", borderRadius: "10px" }}>
          <h2>Products</h2>
          <p>Manage your footwear catalogue.</p>
          <p><strong>Coming next</strong></p>
        </div>

        <div style={{ border: "1px solid #ddd", padding: "24px", borderRadius: "10px" }}>
          <h2>Orders</h2>
          <p>View and manage customer orders.</p>
          <p><strong>Coming next</strong></p>
        </div>

        <div style={{ border: "1px solid #ddd", padding: "24px", borderRadius: "10px" }}>
          <h2>Store Settings</h2>
          <p>Manage your store information.</p>
          <p><strong>Coming next</strong></p>
        </div>
      </section>
    </main>
  );
}
