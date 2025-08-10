import { Routes, Route, Navigate } from "react-router-dom";
import { AdminLayout } from "@/components/AdminLayout";
import UserCreation from "./admin/UserCreation";
import ManageUsers from "./admin/ManageUsers";
import StudentDetails from "./admin/StudentDetails";
import Reports from "./admin/Reports";
import AdminAnnouncements from "./admin/AdminAnnouncements";
import AdminSettings from "./admin/AdminSettings";

const AdminPanel = () => {
  return (
    <AdminLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/adminPanel/creation" replace />} />
        <Route path="/creation" element={<UserCreation />} />
        <Route path="/users" element={<ManageUsers />} />
        <Route path="/student-details" element={<StudentDetails />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/announcements" element={<AdminAnnouncements />} />
        <Route path="/settings" element={<AdminSettings />} />
      </Routes>
    </AdminLayout>
  );
};

export default AdminPanel;