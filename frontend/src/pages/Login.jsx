import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Login() {
  const navigate = useNavigate();

  return (
    <>
      <Header />

      <div className="min-h-[calc(100vh-140px)] flex items-center justify-center bg-gray-100">

        <div className="bg-white w-[450px] rounded-3xl p-8 shadow-2xl">

          <h1 className="text-3xl font-semibold text-center text-slate-800">
            Employee Management System
          </h1>

          <p className="text-center text-gray-500 text-lg mt-4">
            Select your role to continue
          </p>

          <div className="mt-8 space-y-5">

            <button
              onClick={() => navigate("/admin")}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xl font-semibold py-4 rounded-2xl shadow-lg"
            >
              👨‍💼 Login as Admin
            </button>

            <button
              onClick={() => navigate("/employee")}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white text-xl font-semibold py-4 rounded-2xl shadow-lg"
            >
              👨‍💼 Login as Employee
            </button>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}