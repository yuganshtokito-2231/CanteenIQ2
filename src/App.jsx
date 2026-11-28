
import { Routes, Route, Link } from 'react-router-dom'

import {
  ArrowRight,
  GraduationCap,
  ChefHat,
  ShieldCheck,
  Sparkles,
  Clock,
  Zap
} from 'lucide-react'

import StudentLogin from './pages/studentlogin'
import StaffLogin from './pages/stafflogin'
import AdminLogin from './pages/adminlogin'

import StudentDashboard from './pages/StudentDashboard'
import StaffDashboard from './pages/StaffDashboard'
import AdminDashboard from './pages/admindashboard'
import FinancialAnalysis from './pages/financialanalytics'

// HOME PAGE
function Home() {
  const portals = [
    {
      title: 'Student Portal',
      description: 'Explore food, place orders and track your meals.',
      icon: GraduationCap,
      path: '/login/student',
      color: 'from-orange-500 to-amber-500',
      light: 'bg-orange-50',
      text: 'text-orange-600'
    },
    {
      title: 'Staff Portal',
      description: 'Manage incoming orders and verify student pickups.',
      icon: ChefHat,
      path: '/login/staff',
      color: 'from-blue-500 to-indigo-600',
      light: 'bg-blue-50',
      text: 'text-blue-600'
    },
    {
      title: 'Admin Portal',
      description: 'Manage food menus, orders and canteen operations.',
      icon: ShieldCheck,
      path: '/login/admin',
      color: 'from-purple-500 to-violet-600',
      light: 'bg-purple-50',
      text: 'text-purple-600'
    }
  ]

  return (
    <div className="min-h-screen overflow-hidden bg-gray-950 text-white">

      {/* NAVBAR */}
      <nav className="relative z-10 flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-12">
        <Link to="/" className="text-2xl font-black tracking-tight">
          Canteen<span className="text-orange-500">IQ</span>
        </Link>

        <div className="hidden items-center gap-6 text-sm font-semibold text-gray-300 md:flex">
          <a href="#features" className="hover:text-orange-400">
            Features
          </a>
          <a href="#portals" className="hover:text-orange-400">
            Portals
          </a>
        </div>

        <Link
          to="/login/student"
          className="rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-orange-600"
        >
          Get Started
        </Link>
      </nav>

      {/* HERO */}
      <section className="relative px-6 py-20 md:px-12 md:py-28">
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-orange-500/20 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-purple-500/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-xs font-bold text-orange-300">
              <Sparkles size={15} />
              SMART CAMPUS FOOD EXPERIENCE
            </div>

            <h1 className="max-w-2xl text-5xl font-black leading-tight md:text-7xl">
              Your Campus.
              <span className="block text-orange-500">
                Your Canteen.
              </span>
              <span className="block">Reimagined.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-400 md:text-lg">
              A smarter way to order campus food. Discover delicious meals,
              skip long queues, track orders and enjoy a seamless canteen
              experience with CanteenIQ.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/login/student"
                className="flex items-center gap-3 rounded-xl bg-orange-500 px-6 py-4 font-bold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600"
              >
                Explore Canteen
                <ArrowRight size={19} />
              </Link>

              <a
                href="#features"
                className="rounded-xl border border-white/15 px-6 py-4 font-bold text-gray-200 transition hover:bg-white/5"
              >
                Discover Features
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-8">
              <div>
                <p className="text-2xl font-black text-orange-400">Smart</p>
                <p className="mt-1 text-xs text-gray-500">Food Discovery</p>
              </div>
              <div>
                <p className="text-2xl font-black text-orange-400">Live</p>
                <p className="mt-1 text-xs text-gray-500">Order Tracking</p>
              </div>
              <div>
                <p className="text-2xl font-black text-orange-400">QR</p>
                <p className="mt-1 text-xs text-gray-500">Pickup System</p>
              </div>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative">
            <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-gray-800 to-gray-900 p-5 shadow-2xl md:p-8">
              <div className="mb-7 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-400">
                    CanteenIQ Experience
                  </p>
                  <h3 className="mt-1 text-xl font-black">
                    Delicious. Fast. Smart.
                  </h3>
                </div>
                <div className="rounded-xl bg-orange-500/15 p-3 text-orange-400">
                  <UtensilsIcon />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white p-5 text-gray-900">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                    <Clock size={25} />
                  </div>
                  <p className="text-2xl font-black">Save Time</p>
                  <p className="mt-2 text-xs text-gray-500">
                    Skip the long queues.
                  </p>
                </div>

                <div className="rounded-2xl bg-orange-500 p-5 text-white">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                    <Zap size={25} />
                  </div>
                  <p className="text-2xl font-black">Quick Order</p>
                  <p className="mt-2 text-xs text-orange-100">
                    Order with ease.
                  </p>
                </div>

                <div className="col-span-2 rounded-2xl border border-white/10 bg-gray-800 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-gray-400">
                        ORDER STATUS
                      </p>
                      <p className="mt-2 text-lg font-black">
                        Your meal is getting ready!
                      </p>
                    </div>
                    <div className="rounded-xl bg-green-500/15 p-3 text-green-400">
                      <ChefHat size={27} />
                    </div>
                  </div>

                  <div className="mt-5 flex gap-2">
                    <div className="h-2 flex-1 rounded-full bg-green-500" />
                    <div className="h-2 flex-1 rounded-full bg-green-500" />
                    <div className="h-2 flex-1 rounded-full bg-orange-500" />
                    <div className="h-2 flex-1 rounded-full bg-gray-600" />
                  </div>
                  <p className="mt-3 text-xs text-gray-400">
                    Order tracking · Pickup verification
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-white/10 bg-gray-800 p-4 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-green-500/15 p-2 text-green-400">
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <p className="text-sm font-bold">Smart Campus</p>
                  <p className="text-xs text-gray-400">Connected Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="bg-gray-900 px-6 py-20 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-orange-400">
              WHY CANTEENIQ
            </p>
            <h2 className="mt-3 text-3xl font-black md:text-4xl">
              More Than Just Food Ordering
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-400">
              A connected campus canteen ecosystem designed for students,
              staff and administrators.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Clock,
                title: 'Queue-Free Ordering',
                description: 'Place orders before reaching the counter.'
              },
              {
                icon: Sparkles,
                title: 'Personalized Picks',
                description: 'Discover food based on previous orders.'
              },
              {
                icon: Zap,
                title: 'Live Order Tracking',
                description: 'Follow your order preparation progress.'
              },
              {
                icon: ShieldCheck,
                title: 'QR Pickup',
                description: 'Verify orders using a unique pickup QR.'
              }
            ].map((feature, index) => {
              const Icon = feature.icon

              return (
                <div
                  key={index}
                  className="rounded-2xl border border-white/10 bg-gray-950 p-6 transition hover:-translate-y-1 hover:border-orange-500/40"
                >
                  <div className="mb-5 inline-flex rounded-xl bg-orange-500/10 p-3 text-orange-400">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-black">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* PORTALS */}
      <section id="portals" className="px-6 py-20 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-orange-400">
              GET STARTED
            </p>
            <h2 className="mt-3 text-3xl font-black md:text-4xl">
              Choose Your Portal
            </h2>
            <p className="mt-4 text-sm text-gray-400">
              Access your dedicated CanteenIQ workspace.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {portals.map((portal) => {
              const Icon = portal.icon

              return (
                <Link
                  key={portal.path}
                  to={portal.path}
                  className="group rounded-3xl border border-gray-800 bg-gray-900 p-7 transition hover:-translate-y-2 hover:border-orange-500/40 hover:shadow-2xl hover:shadow-orange-500/5"
                >
                  <div className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${portal.color}`}>
                    <Icon size={30} className="text-white" />
                  </div>

                  <h3 className="text-2xl font-black">{portal.title}</h3>
                  <p className="mt-3 min-h-12 text-sm leading-6 text-gray-400">
                    {portal.description}
                  </p>

                  <div className={`mt-7 flex items-center gap-2 font-bold ${portal.text}`}>
                    Open Portal
                    <ArrowRight
                      size={18}
                      className="transition group-hover:translate-x-2"
                    />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-gray-950 px-6 py-8 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="text-xl font-black">
              Canteen<span className="text-orange-500">IQ</span>
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              Smart Campus Canteen Management System
            </p>
          </div>

          <p className="text-xs font-semibold text-gray-500">
            Developed by Not Ordinary Team
          </p>
        </div>
      </footer>
    </div>
  )
}

function UtensilsIcon() {
  return <ChefHat size={25} />
}

// APPLICATION ROUTES
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      {/* LOGIN ROUTES */}
      <Route path="/login/student" element={<StudentLogin />} />
      <Route path="/login/staff" element={<StaffLogin />} />
      <Route path="/login/admin" element={<AdminLogin />} />

      {/* DASHBOARD ROUTES */}
      <Route path="/student/dashboard" element={<StudentDashboard />} />
      <Route path="/staff/dashboard" element={<StaffDashboard />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />

      {/* FINANCIAL ANALYSIS */}
      <Route
        path="/admin/financial-analysis"
        element={<FinancialAnalysis />}
      />

      {/* FALLBACK */}
      <Route path="*" element={<Home />} />
    </Routes>
  )
}

export default App
