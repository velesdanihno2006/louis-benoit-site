import { AdminDashboard } from "@/components/admin-dashboard";
import { requireAdminAuth } from "@/lib/auth";
import { listOrders, listProducts, listWorks } from "@/lib/repository";

export default async function AdminPage() {
  await requireAdminAuth();

  const [works, products, orders] = await Promise.all([listWorks(), listProducts(), listOrders()]);

  return (
    <main className="admin-page">
      <div className="admin-hero">
        <p className="eyebrow">Управление</p>
        <h1>Личный кабинет кондитера</h1>
      </div>
      <AdminDashboard initialWorks={works} initialProducts={products} initialOrders={orders} />
    </main>
  );
}
