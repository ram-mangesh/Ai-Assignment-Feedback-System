import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import api from "../Api/axios";

const Login = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", formData);

      console.log("LOGIN RESPONSE 👉", res.data);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("name", res.data.name);
      localStorage.setItem("userId", res.data.id);
      localStorage.setItem("standardId", res.data.standardId);
      localStorage.setItem("stdYear", res.data.stdYear);
      localStorage.setItem("division", res.data.division);
      localStorage.setItem("rollNumber", res.data.rollNumber);

      navigate(res.data.role === "ADMIN" ? "/admin" : "/home");
    } catch {
      alert(t("auth.invalidLogin"));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b1020] px-4">

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-[#0d1526] border border-white/10 rounded-2xl p-8 shadow-2xl"
      >
        {/* HEADER */}
        <div className="mb-6 text-center">
          <h2 className="text-3xl font-bold text-white">
            {t("auth.loginTitle")}
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Welcome back, please login
          </p>
        </div>

        {/* EMAIL */}
        <div className="mb-4">
          <label className="block text-sm font-semibold text-slate-300 mb-1">
            {t("auth.email")}
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2.5 rounded-xl bg-[#0b1020] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#00e5c0]/50"
            placeholder="you@example.com"
          />
        </div>

        {/* PASSWORD */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-slate-300 mb-1">
            {t("auth.password")}
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-2.5 rounded-xl bg-[#0b1020] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#00e5c0]/50"
            placeholder="••••••••"
          />
        </div>

        {/* BUTTON */}
        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-[#00e5c0] text-black font-bold tracking-wide hover:bg-[#00ccaa] transition"
        >
          {t("common.login")}
        </button>

        {/* FOOTER */}
        <p className="text-center text-sm text-slate-400 mt-6">
          {t("auth.noAccount")}{" "}
          <Link
            to="/register"
            className="text-[#00e5c0] font-semibold hover:underline"
          >
            {t("common.register")}
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;