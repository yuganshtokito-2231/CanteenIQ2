
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ClipboardList, Clock, CheckCircle, ChefHat,
  PackageCheck, RefreshCw, QrCode, Camera,
  X, AlertCircle, ShieldCheck, Search,
  LayoutDashboard, Bell, TrendingUp, Users,
  Utensils, LogOut, Menu, ArrowRight,
  CircleDot, Timer, IndianRupee, CalendarDays,
  Check, Filter, Activity, ScanLine
} from 'lucide-react'
import { Html5QrcodeScanner } from 'html5-qrcode'

const STORAGE_KEY = 'canteenIQ_orderHistory'

const stages = [
  { value: 'Received', label: 'Received', icon: ClipboardList },
  { value: 'Accepted', label: 'Accepted', icon: CheckCircle },
  { value: 'Preparing', label: 'Preparing', icon: ChefHat },
  { value: 'Prepared', label: 'Ready for Pickup', icon: PackageCheck },
  { value: 'Completed', label: 'Completed', icon: CheckCircle }
]

const filters = [
  'All',
  'Received',
  'Accepted',
  'Preparing',
  'Prepared',
  'Completed'
]

function StaffDashboard() {
  const [orders, setOrders] = useState([])
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [scanOpen, setScanOpen] = useState(false)
  const [scanMessage, setScanMessage] = useState('')
  const [scanError, setScanError] = useState(false)
  const [resultMessage, setResultMessage] = useState('')
  const [resultError, setResultError] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [newOrderCount, setNewOrderCount] = useState(0)
  const [lastUpdated, setLastUpdated] = useState(new Date())

  const scannerRef = useRef(null)
  const scanProcessedRef = useRef(false)
  const knownOrderIds = useRef(null)

  // LOAD ORDERS
  const loadOrders = () => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || '[]'
      )

      const safeOrders = Array.isArray(saved) ? saved : []

      if (knownOrderIds.current === null) {
        knownOrderIds.current = new Set(
          safeOrders.map(order => order.orderId)
        )
      } else {
        const previousIds = knownOrderIds.current
        const currentIds = new Set(
          safeOrders.map(order => order.orderId)
        )

        const newOrders = safeOrders.filter(
          order => !previousIds.has(order.orderId)
        )

        if (newOrders.length > 0) {
          setNewOrderCount(count => count + newOrders.length)
          setResultMessage(
            `${newOrders.length} new order${newOrders.length > 1 ? 's' : ''} received!`
          )
          setResultError(false)
        }

        knownOrderIds.current = currentIds
      }

      setOrders(safeOrders)
      setLastUpdated(new Date())
    } catch {
      setOrders([])
    }
  }

  useEffect(() => {
    loadOrders()

    const handleStorage = event => {
      if (event.key === STORAGE_KEY || event.key === null) {
        loadOrders()
      }
    }

    window.addEventListener('storage', handleStorage)
    window.addEventListener('focus', loadOrders)

    const interval = window.setInterval(loadOrders, 2000)

    return () => {
      window.removeEventListener('storage', handleStorage)
      window.removeEventListener('focus', loadOrders)
      window.clearInterval(interval)
    }
  }, [])

  // UPDATE ORDER STATUS
  const updateStatus = (orderId, newStatus) => {
    try {
      const latestOrders = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || '[]'
      )

      const order = latestOrders.find(
        item => item.orderId === orderId
      )

      if (!order) {
        setResultMessage('Order not found. Please refresh.')
        setResultError(true)
        return
      }

      const currentIndex = stages.findIndex(
        stage => stage.value === (order.orderStatus || 'Received')
      )

      const nextIndex = stages.findIndex(
        stage => stage.value === newStatus
      )

      // Prevent skipping stages or manually completing an order.
      if (
        nextIndex !== currentIndex + 1 ||
        newStatus === 'Completed' ||
        newStatus === 'Prepared'
          ? newStatus === 'Completed' ||
            nextIndex !== currentIndex + 1
          : false
      ) {
        // Prepared is allowed as the normal next stage.
        if (
          nextIndex !== currentIndex + 1 ||
          newStatus === 'Completed'
        ) {
          setResultMessage('Invalid order status transition.')
          setResultError(true)
          return
        }
      }

      const updatedOrders = latestOrders.map(item =>
        item.orderId === orderId
          ? {
              ...item,
              orderStatus: newStatus,
              statusUpdatedAt: new Date().toISOString()
            }
          : item
      )

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedOrders)
      )

      setOrders(updatedOrders)
      setResultMessage(
        `Order #${orderId} moved to ${newStatus}.`
      )
      setResultError(false)
    } catch {
      setResultMessage('Unable to update order.')
      setResultError(true)
    }
  }

  // QR SCANNER OPEN
  const openScanner = () => {
    setScanMessage('')
    setScanError(false)
    scanProcessedRef.current = false
    setScanOpen(true)
  }

  // QR VERIFICATION
  const verifyQRCode = decodedText => {
    if (scanProcessedRef.current) return

    scanProcessedRef.current = true

    try {
      const qrData = JSON.parse(decodedText)

      if (!qrData.orderId || !qrData.pickupToken) {
        throw new Error('Invalid QR format.')
      }

      const latestOrders = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || '[]'
      )

      const matchingOrder = latestOrders.find(
        order => String(order.orderId) === String(qrData.orderId)
      )

      if (!matchingOrder) {
        setScanMessage('Order not found. Please check the QR code.')
        setScanError(true)
        scanProcessedRef.current = false
        return
      }

      if (
        String(matchingOrder.pickupToken) !==
        String(qrData.pickupToken)
      ) {
        setScanMessage('Invalid pickup token. Verification failed.')
        setScanError(true)
        scanProcessedRef.current = false
        return
      }

      if (matchingOrder.orderStatus === 'Completed') {
        setScanMessage('This order has already been collected.')
        setScanError(true)
        scanProcessedRef.current = false
        return
      }

      if (matchingOrder.orderStatus !== 'Prepared') {
        setScanMessage('Order is not ready for pickup yet.')
        setScanError(true)
        scanProcessedRef.current = false
        return
      }

      const updatedOrders = latestOrders.map(order =>
        order.orderId === qrData.orderId
          ? {
              ...order,
              orderStatus: 'Completed',
              verifiedAt: new Date().toISOString()
            }
          : order
      )

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedOrders)
      )

      setOrders(updatedOrders)
      setScanOpen(false)
      setResultMessage(
        `Pickup verified successfully! Order #${qrData.orderId} completed.`
      )
      setResultError(false)
    } catch {
      setScanMessage(
        'Invalid QR code. Please scan a valid CanteenIQ pickup pass.'
      )
      setScanError(true)
      scanProcessedRef.current = false
    }
  }

  // CAMERA LIFECYCLE
  useEffect(() => {
    if (!scanOpen) return

    let scanner
    let cancelled = false

    const timer = window.setTimeout(() => {
      if (cancelled) return

      const element = document.getElementById('canteen-qr-reader')
      if (!element) return

      scanner = new Html5QrcodeScanner(
        'canteen-qr-reader',
        {
          fps: 10,
          qrbox: { width: 230, height: 230 },
          rememberLastUsedCamera: true
        },
        false
      )

      scannerRef.current = scanner

      scanner.render(
        decodedText => {
          if (scannerRef.current) {
            scannerRef.current.pause(true)
          }
          verifyQRCode(decodedText)
        },
        () => {}
      )
    }, 250)

    return () => {
      cancelled = true
      window.clearTimeout(timer)

      if (scannerRef.current) {
        const currentScanner = scannerRef.current
        scannerRef.current = null
        currentScanner.clear().catch(() => {})
      }
    }
  }, [scanOpen])

  // FILTER + SEARCH
  const filteredOrders = useMemo(() => {
    return [...orders]
      .filter(order => {
        const status = order.orderStatus || 'Received'

        const matchesFilter =
          filter === 'All' || status === filter

        const searchText = search.toLowerCase()

        const matchesSearch =
          String(order.orderId || '').toLowerCase().includes(searchText) ||
          String(order.studentName || order.customerName || '').toLowerCase().includes(searchText) ||
          String(order.pickupToken || '').toLowerCase().includes(searchText)

        return matchesFilter && matchesSearch
      })
      .sort((a, b) => {
        return new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
      })
  }, [orders, filter, search])

  // STATISTICS
  const totalOrders = orders.length

  const receivedOrders = orders.filter(
    order => (order.orderStatus || 'Received') === 'Received'
  ).length

  const preparingOrders = orders.filter(
    order => order.orderStatus === 'Preparing'
  ).length

  const preparedOrders = orders.filter(
    order => order.orderStatus === 'Prepared'
  ).length

  const completedOrders = orders.filter(
    order => order.orderStatus === 'Completed'
  ).length

  const activeOrders = totalOrders - completedOrders

  const totalRevenue = orders
    .filter(order => order.orderStatus === 'Completed')
    .reduce((sum, order) => sum + (Number(order.total) || 0), 0)

  const formatDate = date => {
    if (!date) return 'Date unavailable'

    const parsed = new Date(date)

    return Number.isNaN(parsed.getTime())
      ? 'Date unavailable'
      : parsed.toLocaleString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
  }

  const getStatusStyle = status => {
    const styles = {
      Received: 'bg-blue-50 text-blue-700 border-blue-100',
      Accepted: 'bg-indigo-50 text-indigo-700 border-indigo-100',
      Preparing: 'bg-orange-50 text-orange-700 border-orange-100',
      Prepared: 'bg-green-50 text-green-700 border-green-100',
      Completed: 'bg-slate-100 text-slate-700 border-slate-200'
    }

    return styles[status] || styles.Received
  }

  const getNextStage = status => {
    const currentIndex = stages.findIndex(
      stage => stage.value === (status || 'Received')
    )

    if (currentIndex < 0 || currentIndex >= 3) return null

    return stages[currentIndex + 1]
  }

  const getCustomerName = order =>
    order.studentName || order.customerName || 'Student'

  const getCustomerInitial = order =>
    getCustomerName(order).charAt(0).toUpperCase()

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-slate-950 text-white transition-transform duration-300 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0`}>

        <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
          <div className="rounded-xl bg-orange-500 p-2">
            <Utensils size={23} />
          </div>
          <div>
            <h1 className="text-xl font-black">
              Canteen<span className="text-orange-400">IQ</span>
            </h1>
            <p className="text-[10px] uppercase tracking-[2px] text-slate-400">
              Staff workspace
            </p>
          </div>
        </div>

        <div className="px-4 pt-7">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[2px] text-slate-500">
            Workspace
          </p>

          <button
            onClick={() => {
              setFilter('All')
              setSidebarOpen(false)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="flex w-full items-center gap-3 rounded-xl bg-orange-500 px-4 py-3 text-left font-semibold text-white"
          >
            <LayoutDashboard size={19} />
            Dashboard
          </button>

          <button
            onClick={() => {
              setFilter('Received')
              setSidebarOpen(false)
              document.getElementById('orders-section')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-slate-300 transition hover:bg-white/10"
          >
            <ClipboardList size={19} />
            New Orders
            {receivedOrders > 0 && (
              <span className="ml-auto rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold">
                {receivedOrders}
              </span>
            )}
          </button>

          <button
            onClick={() => {
              setFilter('Preparing')
              setSidebarOpen(false)
              document.getElementById('orders-section')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-slate-300 transition hover:bg-white/10"
          >
            <ChefHat size={19} />
            Kitchen Queue
          </button>

          <button
            onClick={() => {
              setFilter('Prepared')
              setSidebarOpen(false)
              document.getElementById('orders-section')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-slate-300 transition hover:bg-white/10"
          >
            <PackageCheck size={19} />
            Ready for Pickup
          </button>
        </div>

        <div className="mt-8 px-4">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[2px] text-slate-500">
            Operations
          </p>

          <button
            onClick={() => {
              openScanner()
              setSidebarOpen(false)
            }}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-slate-300 transition hover:bg-white/10"
          >
            <ScanLine size={19} />
            QR Verification
          </button>

          <button
            onClick={() => {
              setFilter('Completed')
              setSidebarOpen(false)
              document.getElementById('orders-section')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-slate-300 transition hover:bg-white/10"
          >
            <CheckCircle size={19} />
            Completed Orders
          </button>
        </div>

        <div className="mt-auto border-t border-white/10 p-5">
          <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500 font-bold">
              S
            </div>
            <div className="min-w-0">
              <p className="font-bold">Canteen Staff</p>
              <p className="text-xs text-slate-400">Order Management</p>
            </div>
            <Activity className="ml-auto text-green-400" size={17} />
          </div>
          <p className="mt-4 text-center text-[10px] text-slate-500">
            Not Ordinary Team • CanteenIQ
          </p>
        </div>
      </aside>

      {/* MAIN AREA */}
      <div className="min-h-screen lg:ml-64">

        {/* TOP NAVBAR */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur md:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl p-2 hover:bg-slate-100 lg:hidden"
            >
              <Menu size={23} />
            </button>
            <div>
              <p className="text-xs font-semibold text-slate-400">
                CANTEEN OPERATIONS
              </p>
              <h2 className="font-extrabold md:text-lg">
                Staff Dashboard
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-xs font-semibold text-slate-400">
                LAST SYNC
              </p>
              <p className="text-xs font-bold text-slate-700">
                {lastUpdated.toLocaleTimeString('en-IN')}
              </p>
            </div>

            <button
              onClick={() => {
                loadOrders()
                setResultMessage('Dashboard refreshed successfully.')
                setResultError(false)
              }}
              title="Refresh orders"
              className="rounded-xl border border-slate-200 p-3 transition hover:bg-slate-50"
            >
              <RefreshCw size={18} />
            </button>

            <button
              onClick={() => {
                setNewOrderCount(0)
                setResultMessage('Notifications checked.')
                setResultError(false)
              }}
              title="Notifications"
              className="relative rounded-xl border border-slate-200 p-3 transition hover:bg-slate-50"
            >
              <Bell size={18} />
              {newOrderCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                  {newOrderCount}
                </span>
              )}
            </button>
          </div>
        </header>

        <main className="p-4 md:p-8">

          {/* PAGE TITLE */}
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-orange-600">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                Operations Overview
              </p>
              <h1 className="text-3xl font-black tracking-tight md:text-4xl">
                Good day, Staff!
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Manage incoming orders and keep the kitchen running smoothly.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600">
              <CalendarDays size={17} className="text-orange-500" />
              {new Date().toLocaleDateString('en-IN', {
                weekday: 'short',
                day: '2-digit',
                month: 'short',
                year: 'numeric'
              })}
            </div>
          </div>

          {/* RESULT ALERT */}
          {resultMessage && (
            <div className={`mb-6 flex items-center gap-3 rounded-2xl border p-4 ${
              resultError
                ? 'border-red-200 bg-red-50 text-red-700'
                : 'border-green-200 bg-green-50 text-green-700'
            }`}>
              {resultError
                ? <AlertCircle size={20} />
                : <CheckCircle size={20} />
              }
              <p className="flex-1 text-sm font-semibold">
                {resultMessage}
              </p>
              <button onClick={() => setResultMessage('')}>
                <X size={18} />
              </button>
            </div>
          )}

          {/* STATS */}
          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

            <StatCard
              title="Total Orders"
              value={totalOrders}
              subtitle="All received orders"
              icon={ClipboardList}
              color="orange"
            />

            <StatCard
              title="Active Orders"
              value={activeOrders}
              subtitle="Currently in process"
              icon={Clock}
              color="blue"
            />

            <StatCard
              title="Preparing"
              value={preparingOrders}
              subtitle="Orders in kitchen"
              icon={ChefHat}
              color="purple"
            />

            <StatCard
              title="Ready for Pickup"
              value={preparedOrders}
              subtitle="Waiting for collection"
              icon={PackageCheck}
              color="green"
            />

          </div>

          {/* OPERATIONS OVERVIEW */}
          <div className="mb-8 grid grid-cols-1 gap-5 lg:grid-cols-3">

            <div className="relative overflow-hidden rounded-2xl bg-slate-950 p-6 text-white lg:col-span-2">
              <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-orange-500/10" />
              <div className="relative flex flex-wrap items-center justify-between gap-5">
                <div>
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-500/15 px-3 py-1.5 text-xs font-bold text-orange-300">
                    <ShieldCheck size={15} />
                    SECURE PICKUP SYSTEM
                  </div>
                  <h3 className="text-2xl font-black">
                    Digital Pickup Verification
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">
                    Verify student pickup passes using QR scanning. Only prepared orders can be completed.
                  </p>
                  <button
                    onClick={openScanner}
                    className="mt-5 flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 font-bold text-white transition hover:bg-orange-600"
                  >
                    <QrCode size={19} />
                    Scan Pickup QR
                    <ArrowRight size={17} />
                  </button>
                </div>

                <div className="hidden rounded-3xl border border-white/10 bg-white/5 p-7 sm:block">
                  <QrCode size={75} className="text-orange-400" />
                  <p className="mt-3 text-center text-xs text-slate-400">
                    QR Secure Pass
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-green-50 p-3 text-green-600">
                  <IndianRupee size={22} />
                </div>
                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
                  Completed
                </span>
              </div>
              <p className="mt-5 text-sm font-semibold text-slate-500">
                Completed Order Value
              </p>
              <h3 className="mt-1 text-3xl font-black">
                ₹{totalRevenue.toLocaleString('en-IN')}
              </h3>
              <p className="mt-2 text-xs text-slate-400">
                Total value of completed orders in this browser's demo data.
              </p>
              <div className="mt-5 flex items-center gap-2 border-t pt-4 text-sm font-semibold text-slate-600">
                <TrendingUp size={17} className="text-green-500" />
                {completedOrders} completed orders
              </div>
            </div>

          </div>

          {/* ORDER SECTION */}
          <section id="orders-section">

            <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-orange-600">
                  Kitchen Workspace
                </p>
                <h2 className="mt-1 text-2xl font-black">
                  Live Order Queue
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Monitor, accept and process student orders.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600">
                {filteredOrders.length} orders shown
              </div>
            </div>

            {/* SEARCH */}
            <div className="mb-4 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 md:flex-row">
              <div className="relative flex-1">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={event => setSearch(event.target.value)}
                  placeholder="Search order ID, student name or pickup token..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-orange-400 focus:bg-white"
                />
              </div>

              <button
                onClick={() => {
                  setSearch('')
                  setFilter('All')
                }}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50"
              >
                <Filter size={17} />
                Clear Filters
              </button>
            </div>

            {/* FILTER TABS */}
            <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
              {filters.map(status => {
                const count = status === 'All'
                  ? orders.length
                  : orders.filter(order =>
                      (order.orderStatus || 'Received') === status
                    ).length

                return (
                  <button
                    key={status}
                    onClick={() => setFilter(status)}
                    className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition ${
                      filter === status
                        ? 'bg-slate-950 text-white shadow-lg'
                        : 'border border-slate-200 bg-white text-slate-600 hover:border-orange-300'
                    }`}
                  >
                    {status}
                    <span className={`rounded-md px-2 py-0.5 text-xs ${
                      filter === status
                        ? 'bg-white/15 text-white'
                        : 'bg-slate-100 text-slate-500'
                    }`}>
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* ORDER CARDS */}
            <div className="space-y-5">

              {filteredOrders.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                    <PackageCheck size={32} />
                  </div>
                  <h3 className="mt-5 text-xl font-black">
                    No orders found
                  </h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
                    Orders placed by students will automatically appear here. Try changing your filters.
                  </p>
                  <button
                    onClick={() => {
                      setFilter('All')
                      setSearch('')
                      loadOrders()
                    }}
                    className="mt-5 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white hover:bg-orange-600"
                  >
                    Show All Orders
                  </button>
                </div>
              ) : (
                filteredOrders.map(order => {
                  const status = order.orderStatus || 'Received'
                  const nextStage = getNextStage(status)
                  const currentIndex = stages.findIndex(
                    stage => stage.value === status
                  )

                  const items = Array.isArray(order.items)
                    ? order.items
                    : []

                  return (
                    <article
                      key={order.orderId}
                      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
                    >
                      {/* CARD TOP */}
                      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5 md:px-6">
                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
                            <ClipboardList size={23} />
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-slate-400">
                              ORDER REFERENCE
                            </p>
                            <h3 className="mt-1 text-lg font-black">
                              #{order.orderId}
                            </h3>
                            <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                              <Clock size={13} />
                              {formatDate(order.createdAt)}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          <span className={`rounded-full border px-3 py-2 text-xs font-bold ${getStatusStyle(status)}`}>
                            <CircleDot size={11} className="mr-1 inline" />
                            {status}
                          </span>
                          <div className="text-right">
                            <p className="text-[10px] font-bold text-slate-400">
                              PICKUP TOKEN
                            </p>
                            <p className="text-xl font-black tracking-wider text-orange-500">
                              {order.pickupToken || 'N/A'}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="grid gap-6 p-5 md:grid-cols-[1fr_270px] md:p-6">

                        {/* ORDER DETAILS */}
                        <div>
                          <div className="mb-5 flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-lg font-black text-slate-600">
                              {getCustomerInitial(order)}
                            </div>
                            <div>
                              <p className="font-bold">
                                {getCustomerName(order)}
                              </p>
                              <p className="text-xs text-slate-400">
                                Student Order
                              </p>
                            </div>
                          </div>

                          <h4 className="mb-3 flex items-center gap-2 text-sm font-bold">
                            <Utensils size={16} className="text-orange-500" />
                            Ordered Items
                          </h4>

                          <div className="space-y-3">
                            {items.map((item, index) => (
                              <div
                                key={`${item.id || item.name}-${index}`}
                                className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-4 py-3"
                              >
                                <div>
                                  <p className="text-sm font-bold text-slate-700">
                                    {item.name || 'Food Item'}
                                  </p>
                                  <p className="mt-1 text-xs text-slate-400">
                                    Quantity: {Number(item.quantity) || 1}
                                  </p>
                                </div>
                                <p className="text-sm font-bold">
                                  ₹{(Number(item.price) || 0) *
                                    (Number(item.quantity) || 1)}
                                </p>
                              </div>
                            ))}
                          </div>

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 px-4 py-4">
                            <div>
                              <p className="text-xs font-semibold text-slate-400">
                                PAYMENT METHOD
                              </p>
                              <p className="mt-1 text-sm font-bold">
                                {order.paymentMethod || 'Not specified'}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-xs font-semibold text-slate-400">
                                ORDER TOTAL
                              </p>
                              <p className="mt-1 text-xl font-black">
                                ₹{Number(order.total) || 0}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* STATUS + ACTION */}
                        <div className="rounded-2xl bg-slate-50 p-5">
                          <h4 className="mb-4 text-sm font-black">
                            Order Progress
                          </h4>

                          <div className="space-y-3">
                            {stages.map((stage, index) => {
                              const Icon = stage.icon
                              const done = index <= currentIndex

                              return (
                                <div
                                  key={stage.value}
                                  className="flex items-center gap-3"
                                >
                                  <div className={`flex h-8 w-8 items-center justify-center rounded-full ${
                                    done
                                      ? 'bg-green-100 text-green-600'
                                      : 'bg-white text-slate-300'
                                  }`}>
                                    {done
                                      ? <Check size={16} />
                                      : <Icon size={15} />
                                    }
                                  </div>
                                  <span className={`text-xs font-semibold ${
                                    done ? 'text-slate-800' : 'text-slate-400'
                                  }`}>
                                    {stage.label}
                                  </span>
                                </div>
                              )
                            })}
                          </div>

                          <div className="mt-5 border-t border-slate-200 pt-5">
                            {nextStage && (
                              <button
                                onClick={() =>
                                  updateStatus(order.orderId, nextStage.value)
                                }
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
                              >
                                {nextStage.value === 'Accepted'
                                  ? 'Accept Order'
                                  : nextStage.value === 'Preparing'
                                  ? 'Start Preparing'
                                  : 'Mark as Prepared'
                                }
                                <ArrowRight size={16} />
                              </button>
                            )}

                            {status === 'Prepared' && (
                              <button
                                onClick={openScanner}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-green-700"
                              >
                                <QrCode size={17} />
                                Verify Pickup
                              </button>
                            )}

                            {status === 'Completed' && (
                              <div className="rounded-xl bg-green-100 p-3 text-center text-sm font-bold text-green-700">
                                <CheckCircle size={18} className="mr-1 inline" />
                                Pickup Completed
                              </div>
                            )}
                          </div>

                          {status === 'Prepared' && (
                            <p className="mt-3 text-center text-xs leading-5 text-green-700">
                              Food is ready. Scan the student's QR pass to confirm collection.
                            </p>
                          )}

                          {status === 'Completed' && order.verifiedAt && (
                            <p className="mt-3 text-center text-[11px] text-slate-400">
                              Verified: {formatDate(order.verifiedAt)}
                            </p>
                          )}
                        </div>
                      </div>
                    </article>
                  )
                })
              )}

            </div>
          </section>

          {/* FOOTER */}
          <footer className="mt-12 border-t border-slate-200 py-7 text-center">
            <h2 className="font-black text-lg">
              Canteen<span className="text-orange-500">IQ</span>
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Smart Campus Canteen Management System
            </p>
            <p className="mt-2 text-[10px] font-semibold text-slate-400">
              DEVELOPED BY NOT ORDINARY TEAM
            </p>
          </footer>

        </main>
      </div>

      {/* QR SCANNER MODAL */}
      {scanOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">

            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold tracking-widest text-orange-500">
                  CANTEENIQ PICKUP SYSTEM
                </p>
                <h2 className="mt-1 text-2xl font-black">
                  Scan Student QR
                </h2>
              </div>

              <button
                onClick={() => setScanOpen(false)}
                className="rounded-full bg-slate-100 p-2 transition hover:bg-slate-200"
              >
                <X size={21} />
              </button>
            </div>

            <div className="mb-5 flex items-center gap-3 rounded-2xl bg-orange-50 p-4">
              <Camera size={26} className="shrink-0 text-orange-500" />
              <p className="text-sm leading-6 text-slate-600">
                Allow camera permission and place the student's QR code inside the scanning box.
              </p>
            </div>

            <div
              id="canteen-qr-reader"
              className="w-full overflow-hidden rounded-xl"
            />

            {scanMessage && (
              <div className={`mt-5 flex items-start gap-3 rounded-xl p-4 ${
                scanError
                  ? 'bg-red-50 text-red-700'
                  : 'bg-green-50 text-green-700'
              }`}>
                <AlertCircle size={20} className="mt-0.5 shrink-0" />
                <p className="text-sm font-semibold">
                  {scanMessage}
                </p>
              </div>
            )}

            <p className="mt-5 text-center text-xs text-slate-400">
              CanteenIQ Digital Pickup Verification
            </p>

            <button
              onClick={() => setScanOpen(false)}
              className="mt-4 w-full rounded-xl bg-slate-100 py-3 font-bold transition hover:bg-slate-200"
            >
              Close Scanner
            </button>
          </div>
        </div>
      )}

    </div>
  )
}

// REUSABLE STATISTICS CARD
function StatCard({ title, value, subtitle, icon: Icon, color }) {
  const colorStyles = {
    orange: 'bg-orange-50 text-orange-600',
    blue: 'bg-blue-50 text-blue-600',
    purple: 'bg-purple-50 text-purple-600',
    green: 'bg-green-50 text-green-600'
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div className={`rounded-xl p-3 ${colorStyles[color]}`}>
          <Icon size={23} />
        </div>
        <Activity size={17} className="text-slate-300" />
      </div>

      <p className="mt-5 text-sm font-semibold text-slate-500">
        {title}
      </p>
      <h3 className="mt-1 text-3xl font-black tracking-tight">
        {value}
      </h3>
      <p className="mt-2 text-xs text-slate-400">
        {subtitle}
      </p>
    </div>
  )
}

export default StaffDashboard
