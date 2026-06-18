import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import EmployeeProfile from "./pages/EmployeeProfile";

import EmployeeManagement from "./pages/EmployeeManagement";
import InvoiceManagement from "./pages/InvoiceManagement";
import PaymentManagement from "./pages/PaymentManagement";
import CourseManagement from "./pages/CourseManagement";
import StudentManagement from "./pages/StudentManagement";
import InternManagement from "./pages/InternManagement";

function App() {
  return (
    <BrowserRouter>
     <Routes>
  <Route path="/" element={<Login />} />
  <Route path="/admin" element={<AdminDashboard />} />
  <Route path="/admin/employees" element={<EmployeeManagement />} />
  <Route path="/admin/invoice" element={<InvoiceManagement />} />
  <Route path="/admin/payment" element={<PaymentManagement />} />
  <Route path="/admin/course" element={<CourseManagement />} />
  <Route path="/admin/student" element={<StudentManagement />} />
  <Route path="/admin/intern" element={<InternManagement />} />
  <Route path="/employee" element={<EmployeeDashboard />} />
  <Route path="/employee/profile" element={<EmployeeProfile />} />
</Routes>
    </BrowserRouter>
  );
}

export default App;