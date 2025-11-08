import AdminLayout from "@/components/layout/AdminLayout";

export default function AdminPage() {
  return (
    <AdminLayout>
      <h2 className="text-xl font-semibold mb-4">Welcome, Admin!</h2>
      <p className="text-gray-600">
        This is your admin dashboard. You will be able to manage teachers,
        students, and view reports here.
      </p>
    </AdminLayout>
  );
}
