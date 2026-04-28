import React, { useState, lazy, Suspense } from 'react' // Tambahkan lazy & Suspense
import "./assets/tailwind.css"
import { Route, Routes } from 'react-router-dom'
import Loading from './components/Loading'

// Ganti import statis menjadi lazy loading
const Dashboard = React.lazy(() => import('./pages/Dashboard'))
const Orders = React.lazy(() => import('./pages/Orders'))
const Customers = React.lazy(() => import('./pages/Customers'))
const NotFound = React.lazy(() => import('./pages/NotFound'))
const ErrorPage = React.lazy(() => import('./pages/ErrorPage'))
const Forgot = React.lazy(() => import('./pages/auth/Forgot'))
const Login = React.lazy(() => import('./pages/auth/Login'))
const Register = React.lazy(() => import('./pages/auth/Register'))




// MainLayout & AuthLayout biasanya dibiarkan statis karena sering langsung dipakai
const MainLayout = React.lazy(() => import('./layouts/MainLayout'))
const AuthLayout = React.lazy(() => import('./layouts/AuthLayout'))

export default function App() {
  return (
    <Suspense fallback={<Loading />}>
    <Routes>
      <Route element={<MainLayout />}>
      <Route path="/" element={<Dashboard />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/customers" element={<Customers />} />

      {/* Error Routes */}
      <Route
        path="/error-400"
        element={
          <ErrorPage
            code="400"
            title="Bad Request"
            description="Permintaan tidak dapat diproses oleh server."
            image="https://illustrations.popsy.co/gray/falling.svg"
          />
        }
      />
      <Route
        path="/error-401"
        element={
          <ErrorPage
            code="401"
            title="Unauthorized"
            description="Anda harus login terlebih dahulu."
            image="https://illustrations.popsy.co/gray/shaking-hands.svg"
          />
        }
      />
      <Route
        path="/error-403"
        element={
          <ErrorPage
            code="403"
            title="Forbidden"
            description="Anda tidak memiliki akses ke halaman ini."
            image="https://illustrations.popsy.co/gray/stop.svg"
          />
        }
      />
      <Route
        path="*"
        element={
          <ErrorPage
            code="404"
            title="Page Not Found"
            description="Halaman yang anda cari raib entah kemana."
          />
        }
      />
      </Route>

      <Route element={<AuthLayout/>}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register/>} />
            <Route path="/forgot" element={<Forgot/>} />
        </Route>
    </Routes>
    </Suspense>
  );
}
