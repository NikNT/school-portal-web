import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-60 h-full border-r bg-gray-50 p-4">
      <nav className="flex flex-col gap-2">
        <Link href="/admin" className="text-gray-700 hover:text-black">
          Dashboard
        </Link>
        <Link href="/admin/teachers" className="text-gray-700 hover:text-black">
          Manage Teachers
        </Link>
        <Link href="/admin/students" className="text-gray-700 hover:text-black">
          Manage Students
        </Link>
      </nav>
    </aside>
  );
}
