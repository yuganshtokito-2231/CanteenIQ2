import { useEffect, useMemo, useState } from 'react'
import {
  LayoutDashboard,
  Utensils,
  ShoppingBag,
  IndianRupee,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Save,
  CheckCircle,
  Clock,
  Package,
  Menu,
  Boxes,
  AlertTriangle,
  Minus,
  Wallet
} from 'lucide-react'

import { foodItems as defaultFoodItems } from './StudentDashboard'
import FinancialAnalysis from './financialanalytics'

const MENU_KEY = 'canteenIQ_foodMenu'
const ORDERS_KEY = 'canteenIQ_orderHistory'
const INVENTORY_KEY = 'canteenIQ_inventory'

const categories = [
  'Starters',
  'Beverages',
  'Fast Foods',
  'Snacks',
  'Main Course',
  'Gym & High Protein'
]

const units = ['kg', 'g', 'litre', 'ml', 'pieces', 'packets']

const emptyForm = {
  name: '',
  category: 'Starters',
  type: 'Veg',
  price: '',
  time: '10',
  popular: false,
  available: true,
  image: ''
}

const emptyIngredientForm = {
  name: '',
  quantity: '',
  unit: 'kg',
  minimumStock: ''
}

const readStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

const formatCurrency = value =>
  `₹${Number(value || 0).toLocaleString('en-IN')}`

const getOrderStatus = order =>
  String(order?.orderStatus ?? order?.status ?? '')
    .trim()
    .toLowerCase()

const getOrderIdentifier = order =>
  order?.orderId ?? order?.id ?? order?.pickupToken ?? 'Order'

const getDisplayStatus = order => {
  const status = getOrderStatus(order)

  const labels = {
    received: 'Received',
    accepted: 'Accepted',
    preparing: 'Preparing',
    prepared: 'Prepared',
    completed: 'Completed',
    cancelled: 'Cancelled'
  }

  return labels[status] || status || 'Unknown'
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('Overview')

  const [menuItems, setMenuItems] = useState(() =>
    readStorage(MENU_KEY, defaultFoodItems)
  )

  const [orders, setOrders] = useState(() =>
    readStorage(ORDERS_KEY, [])
  )

  const [inventory, setInventory] = useState(() =>
    readStorage(INVENTORY_KEY, [])
  )

  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)

  const [showInventoryForm, setShowInventoryForm] = useState(false)
  const [editingIngredientId, setEditingIngredientId] = useState(null)
  const [ingredientForm, setIngredientForm] = useState(emptyIngredientForm)
  const [inventorySearch, setInventorySearch] = useState('')
  const [inventoryFilter, setInventoryFilter] = useState('All')

  const [message, setMessage] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // SAVE MENU
  useEffect(() => {
    try {
      localStorage.setItem(MENU_KEY, JSON.stringify(menuItems))
    } catch (error) {
      console.error('Menu save error:', error)
      setMessage('Unable to save menu. Please try again.')
    }
  }, [menuItems])

  // SAVE INVENTORY
  useEffect(() => {
    try {
      localStorage.setItem(INVENTORY_KEY, JSON.stringify(inventory))
    } catch (error) {
      console.error('Inventory save error:', error)
      setMessage('Unable to save inventory. Please try again.')
    }
  }, [inventory])

  // REFRESH ORDERS AND SYNC OTHER TABS
  useEffect(() => {
    const refreshOrders = () => {
      setOrders(readStorage(ORDERS_KEY, []))
    }

    const handleStorage = event => {
      if (event.key === ORDERS_KEY || event.key === null) {
        refreshOrders()
      }

      if (event.key === MENU_KEY || event.key === null) {
        setMenuItems(readStorage(MENU_KEY, defaultFoodItems))
      }

      if (event.key === INVENTORY_KEY || event.key === null) {
        setInventory(readStorage(INVENTORY_KEY, []))
      }
    }

    const interval = window.setInterval(refreshOrders, 2000)

    window.addEventListener('storage', handleStorage)
    window.addEventListener('focus', refreshOrders)

    return () => {
      window.clearInterval(interval)
      window.removeEventListener('storage', handleStorage)
      window.removeEventListener('focus', refreshOrders)
    }
  }, [])

  // SALES
  const totalSales = useMemo(() => {
    return orders
      .filter(order => getOrderStatus(order) === 'completed')
      .reduce((total, order) => {
        return total + Number(order.total || order.amount || 0)
      }, 0)
  }, [orders])

  const activeOrders = orders.filter(order =>
    ['received', 'accepted', 'preparing', 'prepared'].includes(
      getOrderStatus(order)
    )
  )

  const completedOrders = orders.filter(
    order => getOrderStatus(order) === 'completed'
  )

  const availableItems = menuItems.filter(item => item.available).length

  // INVENTORY CALCULATIONS
  const lowStockItems = inventory.filter(
    item =>
      Number(item.quantity) > 0 &&
      Number(item.quantity) <= Number(item.minimumStock)
  )

  const outOfStockItems = inventory.filter(
    item => Number(item.quantity) <= 0
  )

  const inStockItems = inventory.filter(
    item => Number(item.quantity) > Number(item.minimumStock)
  )

  // MENU FILTER
  const filteredItems = menuItems.filter(item => {
    const matchesSearch = String(item.name || '')
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesCategory =
      categoryFilter === 'All' || item.category === categoryFilter

    return matchesSearch && matchesCategory
  })

  // INVENTORY FILTER
  const filteredInventory = inventory.filter(item => {
    const matchesSearch = String(item.name || '')
      .toLowerCase()
      .includes(inventorySearch.toLowerCase())

    const quantity = Number(item.quantity)
    const minimum = Number(item.minimumStock)

    let status = 'In Stock'

    if (quantity <= 0) {
      status = 'Out of Stock'
    } else if (quantity <= minimum) {
      status = 'Low Stock'
    }

    const matchesFilter =
      inventoryFilter === 'All' || inventoryFilter === status

    return matchesSearch && matchesFilter
  })

  // MENU FUNCTIONS
  const openAddForm = () => {
    setEditingId(null)
    setForm(emptyForm)
    setMessage('')
    setShowForm(true)
  }

  const openEditForm = item => {
    setEditingId(item.id)

    setForm({
      name: item.name || '',
      category: item.category || 'Starters',
      type: item.type || 'Veg',
      price: String(item.price ?? ''),
      time: String(item.time ?? 10),
      popular: Boolean(item.popular),
      available: Boolean(item.available),
      image: item.image || ''
    })

    setMessage('')
    setShowForm(true)
  }

  const handleSaveItem = event => {
    event.preventDefault()

    const foodName = form.name.trim()
    const foodPrice = Number(form.price)
    const preparationTime = Number(form.time) || 10

    if (
      !foodName ||
      form.price === '' ||
      !Number.isFinite(foodPrice) ||
      foodPrice < 0
    ) {
      setMessage('Please enter a valid food name and price.')
      return
    }

    if (preparationTime < 1) {
      setMessage('Preparation time must be at least 1 minute.')
      return
    }

    const itemData = {
      name: foodName,
      category: form.category,
      type: form.type,
      price: foodPrice,
      time: preparationTime,
      popular: Boolean(form.popular),
      available: Boolean(form.available),
      image: form.image.trim()
    }

    let updatedMenu

    if (editingId !== null) {
      updatedMenu = menuItems.map(item =>
        item.id === editingId
          ? { ...item, ...itemData }
          : item
      )
    } else {
      const newId =
        Math.max(0, ...menuItems.map(item => Number(item.id) || 0)) + 1

      updatedMenu = [
        ...menuItems,
        { id: newId, ...itemData }
      ]
    }

    try {
      localStorage.setItem(MENU_KEY, JSON.stringify(updatedMenu))

      setMenuItems(updatedMenu)
      setMessage(
        editingId !== null
          ? 'Food item updated successfully!'
          : 'New food item added successfully!'
      )

      setShowForm(false)
      setEditingId(null)
      setForm(emptyForm)
    } catch (error) {
      console.error('Menu save error:', error)
      setMessage('Unable to save food item. Please try again.')
    }
  }

  const toggleAvailability = id => {
    const updatedMenu = menuItems.map(item =>
      item.id === id
        ? { ...item, available: !item.available }
        : item
    )

    try {
      localStorage.setItem(MENU_KEY, JSON.stringify(updatedMenu))
      setMenuItems(updatedMenu)
    } catch (error) {
      console.error('Availability update error:', error)
      setMessage('Could not update availability.')
    }
  }

  const deleteItem = id => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this food item?'
    )

    if (!confirmed) return

    const updatedMenu = menuItems.filter(item => item.id !== id)

    try {
      localStorage.setItem(MENU_KEY, JSON.stringify(updatedMenu))
      setMenuItems(updatedMenu)
      setMessage('Food item deleted successfully!')
    } catch (error) {
      console.error('Delete error:', error)
      setMessage('Unable to delete this food item.')
    }
  }

  // INVENTORY FUNCTIONS
  const openAddIngredientForm = () => {
    setEditingIngredientId(null)
    setIngredientForm(emptyIngredientForm)
    setMessage('')
    setShowInventoryForm(true)
  }

  const openEditIngredientForm = item => {
    setEditingIngredientId(item.id)

    setIngredientForm({
      name: item.name || '',
      quantity: String(item.quantity ?? ''),
      unit: item.unit || 'kg',
      minimumStock: String(item.minimumStock ?? '')
    })

    setMessage('')
    setShowInventoryForm(true)
  }

  const handleSaveIngredient = event => {
    event.preventDefault()

    const name = ingredientForm.name.trim()
    const quantity = Number(ingredientForm.quantity)
    const minimumStock = Number(ingredientForm.minimumStock)

    if (
      !name ||
      ingredientForm.quantity === '' ||
      ingredientForm.minimumStock === ''
    ) {
      setMessage('Please fill in all ingredient details.')
      return
    }

    if (
      !Number.isFinite(quantity) ||
      !Number.isFinite(minimumStock) ||
      quantity < 0 ||
      minimumStock < 0
    ) {
      setMessage('Quantity and minimum stock must be zero or greater.')
      return
    }

    const ingredientData = {
      name,
      quantity,
      unit: ingredientForm.unit,
      minimumStock
    }

    let updatedInventory

    if (editingIngredientId !== null) {
      updatedInventory = inventory.map(item =>
        item.id === editingIngredientId
          ? { ...item, ...ingredientData }
          : item
      )
    } else {
      const newId =
        Math.max(0, ...inventory.map(item => Number(item.id) || 0)) + 1

      updatedInventory = [
        ...inventory,
        { id: newId, ...ingredientData }
      ]
    }

    try {
      localStorage.setItem(
        INVENTORY_KEY,
        JSON.stringify(updatedInventory)
      )

      setInventory(updatedInventory)
      setShowInventoryForm(false)
      setEditingIngredientId(null)
      setIngredientForm(emptyIngredientForm)
      setMessage(
        editingIngredientId !== null
          ? 'Ingredient updated successfully!'
          : 'Ingredient added successfully!'
      )
    } catch (error) {
      console.error('Inventory save error:', error)
      setMessage('Unable to save ingredient.')
    }
  }

  const updateStock = (id, change) => {
    const updatedInventory = inventory.map(item => {
      if (item.id !== id) return item

      return {
        ...item,
        quantity: Math.max(
          0,
          Number(item.quantity) + change
        )
      }
    })

    try {
      localStorage.setItem(
        INVENTORY_KEY,
        JSON.stringify(updatedInventory)
      )

      setInventory(updatedInventory)
    } catch (error) {
      console.error('Stock update error:', error)
      setMessage('Unable to update stock.')
    }
  }

  const deleteIngredient = id => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this ingredient?'
    )

    if (!confirmed) return

    const updatedInventory = inventory.filter(
      item => item.id !== id
    )

    try {
      localStorage.setItem(
        INVENTORY_KEY,
        JSON.stringify(updatedInventory)
      )

      setInventory(updatedInventory)
      setMessage('Ingredient deleted successfully!')
    } catch (error) {
      console.error('Ingredient delete error:', error)
      setMessage('Unable to delete ingredient.')
    }
  }

  // NAVIGATION
  const navigation = [
    { name: 'Overview', icon: LayoutDashboard },
    { name: 'Menu Management', icon: Utensils },
    { name: 'Orders', icon: ShoppingBag },
    { name: 'Inventory', icon: Boxes },
    { name: 'Financial Analysis', icon: Wallet }
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="flex min-h-screen">

        {/* SIDEBAR */}
        <aside className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-white/10 bg-slate-900 p-6 transition-transform lg:static lg:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}>

          <div className="mb-12 flex items-center gap-3">
            <div className="rounded-2xl bg-orange-500 p-3">
              <Utensils size={24} />
            </div>

            <div>
              <h1 className="text-xl font-black">
                Canteen<span className="text-orange-400">IQ</span>
              </h1>
              <p className="text-xs text-slate-400">Admin Control Panel</p>
            </div>
          </div>

          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-500">
            Management
          </p>

          <div className="space-y-2">
            {navigation.map(item => {
              const Icon = item.icon

              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActiveTab(item.name)
                    setMobileMenuOpen(false)
                    setMessage('')
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left font-semibold transition ${
                    activeTab === item.name
                      ? 'bg-orange-500 text-white'
                      : 'text-slate-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon size={19} />
                  {item.name}

                  {item.name === 'Inventory' &&
                    lowStockItems.length + outOfStockItems.length > 0 && (
                    <span className="ml-auto rounded-full bg-red-500 px-2 py-0.5 text-xs text-white">
                      {lowStockItems.length + outOfStockItems.length}
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          <div className="mt-16 rounded-2xl border border-orange-400/20 bg-orange-500/10 p-4">
            <div className="mb-2 flex items-center gap-2 text-orange-300">
              <CheckCircle size={18} />
              <span className="text-sm font-bold">System Status</span>
            </div>
            <p className="text-xs text-slate-400">
              CanteenIQ admin panel is running.
            </p>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="min-w-0 flex-1">

          {/* HEADER */}
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-slate-950/90 px-5 py-5 backdrop-blur-xl md:px-8">

            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="rounded-lg p-2 hover:bg-white/10 lg:hidden"
              >
                <Menu size={22} />
              </button>

              <div>
                <h2 className="text-xl font-bold md:text-2xl">
                  {activeTab}
                </h2>
                <p className="text-xs text-slate-400">
                  Manage your campus canteen
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-bold">Administrator</p>
                <p className="text-xs text-slate-400">Canteen Owner</p>
              </div>

              <div className="rounded-xl bg-orange-500/15 p-3 text-orange-400">
                <LayoutDashboard size={22} />
              </div>
            </div>
          </header>

          <div className="p-5 md:p-8">

            {/* GLOBAL MESSAGE */}
            {message && !showForm && !showInventoryForm && (
              <div className="mb-5 flex items-center justify-between rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
                <span>{message}</span>
                <button onClick={() => setMessage('')}>
                  <X size={17} />
                </button>
              </div>
            )}

            {/* OVERVIEW */}
            {activeTab === 'Overview' && (
              <div className="space-y-8">

                <div className="rounded-3xl border border-orange-400/20 bg-gradient-to-r from-orange-500/20 to-slate-900 p-7 md:p-10">
                  <p className="mb-3 text-sm font-semibold text-orange-300">
                    ADMIN DASHBOARD
                  </p>

                  <h2 className="max-w-2xl text-3xl font-black md:text-4xl">
                    Welcome to your CanteenIQ control center.
                  </h2>

                  <p className="mt-3 max-w-xl text-sm text-slate-300">
                    Monitor canteen activity, manage food items, track orders and control ingredient inventory.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      onClick={() => setActiveTab('Menu Management')}
                      className="flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 font-bold hover:bg-orange-400"
                    >
                      Manage Menu <Utensils size={18} />
                    </button>

                    <button
                      onClick={() => setActiveTab('Inventory')}
                      className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 font-bold hover:bg-white/10"
                    >
                      Manage Inventory <Boxes size={18} />
                    </button>

                    <button
                      onClick={() => setActiveTab('Financial Analysis')}
                      className="flex items-center gap-2 rounded-xl border border-orange-400/30 bg-orange-500/10 px-5 py-3 font-bold text-orange-300 hover:bg-orange-500/20"
                    >
                      Financial Analysis <Wallet size={18} />
                    </button>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                  <StatCard
                    title="Total Food Items"
                    value={menuItems.length}
                    icon={Utensils}
                    color="orange"
                  />

                  <StatCard
                    title="Available Items"
                    value={availableItems}
                    icon={CheckCircle}
                    color="emerald"
                  />

                  <StatCard
                    title="Active Orders"
                    value={activeOrders.length}
                    icon={Clock}
                    color="blue"
                  />

                  <StatCard
                    title="Completed Sales"
                    value={formatCurrency(totalSales)}
                    icon={IndianRupee}
                    color="purple"
                  />
                </div>

                <div>
                  <h3 className="mb-4 text-xl font-black">
                    Inventory Overview
                  </h3>

                  <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard
                      title="Total Ingredients"
                      value={inventory.length}
                      icon={Boxes}
                      color="blue"
                    />

                    <StatCard
                      title="In Stock"
                      value={inStockItems.length}
                      icon={CheckCircle}
                      color="emerald"
                    />

                    <StatCard
                      title="Low Stock"
                      value={lowStockItems.length}
                      icon={AlertTriangle}
                      color="orange"
                    />

                    <StatCard
                      title="Out of Stock"
                      value={outOfStockItems.length}
                      icon={Package}
                      color="purple"
                    />
                  </div>
                </div>

                {(lowStockItems.length > 0 || outOfStockItems.length > 0) && (
                  <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-5">
                    <div className="mb-4 flex items-center gap-2 text-red-400">
                      <AlertTriangle size={21} />
                      <h3 className="font-bold">Inventory Alerts</h3>
                    </div>

                    <div className="space-y-3">
                      {[...outOfStockItems, ...lowStockItems].slice(0, 5).map(item => (
                        <div
                          key={item.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-900 p-3"
                        >
                          <span className="font-semibold">{item.name}</span>
                          <span className="text-sm text-red-400">
                            {item.quantity} {item.unit} remaining
                          </span>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => setActiveTab('Inventory')}
                      className="mt-4 text-sm font-bold text-orange-400 hover:text-orange-300"
                    >
                      Open Inventory →
                    </button>
                  </div>
                )}

                <div className="grid gap-6 xl:grid-cols-2">

                  <section className="rounded-2xl border border-white/10 bg-slate-900 p-6">
                    <div className="mb-5 flex items-center justify-between">
                      <h3 className="text-lg font-bold">Recent Orders</h3>
                      <button
                        onClick={() => setActiveTab('Orders')}
                        className="text-sm font-semibold text-orange-400"
                      >
                        View all
                      </button>
                    </div>

                    {orders.length === 0 ? (
                      <EmptyState text="No orders received yet." />
                    ) : (
                      <div className="space-y-3">
                        {orders.slice(0, 5).map((order, index) => (
                          <div
                            key={getOrderIdentifier(order) || index}
                            className="flex items-center justify-between gap-3 rounded-xl bg-slate-800/70 p-4"
                          >
                            <div>
                              <p className="font-bold">
                                {getOrderIdentifier(order)}
                              </p>
                              <p className="text-xs text-slate-400">
                                {order.studentName || order.customerName || 'Student'}
                              </p>
                            </div>

                            <div className="text-right">
                              <p className="font-bold text-orange-400">
                                {formatCurrency(order.total)}
                              </p>
                              <StatusBadge status={getDisplayStatus(order)} />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>

                  <section className="rounded-2xl border border-white/10 bg-slate-900 p-6">
                    <h3 className="mb-5 text-lg font-bold">Menu Summary</h3>

                    <div className="space-y-4">
                      {categories.map(category => {
                        const count = menuItems.filter(
                          item => item.category === category
                        ).length

                        return (
                          <div key={category}>
                            <div className="mb-2 flex justify-between text-sm">
                              <span className="text-slate-300">{category}</span>
                              <span className="font-bold">{count}</span>
                            </div>

                            <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                              <div
                                className="h-full rounded-full bg-orange-500"
                                style={{
                                  width: `${menuItems.length ? (count / menuItems.length) * 100 : 0}%`
                                }}
                              />
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </section>

                </div>
              </div>
            )}

            {/* MENU MANAGEMENT */}
            {activeTab === 'Menu Management' && (
              <div className="space-y-6">

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-2xl font-black">Food Menu</h3>
                    <p className="mt-1 text-sm text-slate-400">
                      Add, edit and manage your canteen food items.
                    </p>
                  </div>

                  <button
                    onClick={openAddForm}
                    className="flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 font-bold hover:bg-orange-400"
                  >
                    <Plus size={19} />
                    Add New Food
                  </button>
                </div>

                <div className="flex flex-col gap-3 md:flex-row">
                  <div className="relative flex-1">
                    <Search
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                      size={19}
                    />
                    <input
                      value={searchTerm}
                      onChange={event => setSearchTerm(event.target.value)}
                      placeholder="Search food items..."
                      className="w-full rounded-xl border border-white/10 bg-slate-900 py-3 pl-12 pr-4 outline-none focus:border-orange-400"
                    />
                  </div>

                  <select
                    value={categoryFilter}
                    onChange={event => setCategoryFilter(event.target.value)}
                    className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3 outline-none"
                  >
                    <option value="All">All Categories</option>
                    {categories.map(category => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[750px] text-left">
                      <thead className="bg-slate-800 text-xs uppercase tracking-wider text-slate-400">
                        <tr>
                          <th className="px-5 py-4">Food Item</th>
                          <th className="px-5 py-4">Category</th>
                          <th className="px-5 py-4">Price</th>
                          <th className="px-5 py-4">Availability</th>
                          <th className="px-5 py-4">Actions</th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-white/5">
                        {filteredItems.map(item => (
                          <tr key={item.id} className="hover:bg-white/[0.03]">
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-3">
                                <img
                                  src={item.image || 'https://placehold.co/64x64?text=Food'}
                                  alt={item.name}
                                  className="h-12 w-12 rounded-xl object-cover"
                                  onError={event => {
                                    event.currentTarget.src =
                                      'https://placehold.co/64x64?text=Food'
                                  }}
                                />

                                <div>
                                  <p className="font-bold">{item.name}</p>
                                  <p className="text-xs text-slate-400">
                                    {item.type || 'Veg'} · {item.time || 10} min
                                  </p>
                                </div>
                              </div>
                            </td>

                            <td className="px-5 py-4 text-sm text-slate-300">
                              {item.category}
                            </td>

                            <td className="px-5 py-4 font-bold text-orange-400">
                              {formatCurrency(item.price)}
                            </td>

                            <td className="px-5 py-4">
                              <button
                                onClick={() => toggleAvailability(item.id)}
                                className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                                  item.available
                                    ? 'bg-emerald-500/15 text-emerald-400'
                                    : 'bg-red-500/15 text-red-400'
                                }`}
                              >
                                {item.available ? 'Available' : 'Unavailable'}
                              </button>
                            </td>

                            <td className="px-5 py-4">
                              <div className="flex gap-2">
                                <button
                                  onClick={() => openEditForm(item)}
                                  className="rounded-lg bg-blue-500/15 p-2 text-blue-400 hover:bg-blue-500/25"
                                  title="Edit"
                                >
                                  <Pencil size={17} />
                                </button>

                                <button
                                  onClick={() => deleteItem(item.id)}
                                  className="rounded-lg bg-red-500/15 p-2 text-red-400 hover:bg-red-500/25"
                                  title="Delete"
                                >
                                  <Trash2 size={17} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {filteredItems.length === 0 && (
                    <EmptyState text="No matching food items found." />
                  )}
                </div>

                <p className="text-sm text-slate-500">
                  Showing {filteredItems.length} of {menuItems.length} food items.
                </p>
              </div>
            )}

            {/* ORDERS */}
            {activeTab === 'Orders' && (
              <div className="space-y-6">

                <div>
                  <h3 className="text-2xl font-black">Order Management</h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Monitor orders placed by students.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <StatCard
                    title="Total Orders"
                    value={orders.length}
                    icon={ShoppingBag}
                    color="blue"
                  />
                  <StatCard
                    title="Active Orders"
                    value={activeOrders.length}
                    icon={Clock}
                    color="orange"
                  />
                  <StatCard
                    title="Completed Orders"
                    value={completedOrders.length}
                    icon={Package}
                    color="emerald"
                  />
                </div>

                <div className="space-y-4">
                  {orders.length === 0 ? (
                    <EmptyState text="No orders available yet." />
                  ) : (
                    [...orders].reverse().map((order, index) => (
                      <div
                        key={getOrderIdentifier(order) || index}
                        className="rounded-2xl border border-white/10 bg-slate-900 p-5"
                      >
                        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                          <div>
                            <p className="text-lg font-black">
                              {getOrderIdentifier(order)}
                            </p>
                            <p className="mt-1 text-sm text-slate-400">
                              {order.studentName || order.customerName || 'Student'}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                              {order.date || order.createdAt || ''}
                            </p>
                          </div>

                          <div className="sm:text-right">
                            <p className="text-xl font-black text-orange-400">
                              {formatCurrency(order.total)}
                            </p>
                            <StatusBadge status={getDisplayStatus(order)} />
                          </div>
                        </div>

                        <div className="mt-4 border-t border-white/10 pt-4">
                          <p className="mb-2 text-xs font-bold uppercase text-slate-500">
                            Order Items
                          </p>

                          {(Array.isArray(order.items) ? order.items : []).map((item, itemIndex) => (
                            <div
                              key={item.id || itemIndex}
                              className="flex justify-between py-1 text-sm"
                            >
                              <span className="text-slate-300">
                                {item.name || item.title || 'Food Item'} × {item.quantity ?? item.qty ?? 1}
                              </span>
                              <span className="text-slate-400">
                                {formatCurrency(
                                  Number(item.price ?? item.unitPrice ?? 0) *
                                  Number(item.quantity ?? item.qty ?? 1)
                                )}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-400">
                          <span>Payment: {order.paymentMethod || 'Not specified'}</span>
                          <span>Pickup: {order.pickupToken || 'Not available'}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* INVENTORY MANAGEMENT */}
            {activeTab === 'Inventory' && (
              <div className="space-y-6">

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-2xl font-black">Inventory Management</h3>
                    <p className="mt-1 text-sm text-slate-400">
                      Manage ingredients and monitor available stock.
                    </p>
                  </div>

                  <button
                    onClick={openAddIngredientForm}
                    className="flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 font-bold hover:bg-orange-400"
                  >
                    <Plus size={19} />
                    Add Ingredient
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  <StatCard
                    title="Total Ingredients"
                    value={inventory.length}
                    icon={Boxes}
                    color="blue"
                  />

                  <StatCard
                    title="In Stock"
                    value={inStockItems.length}
                    icon={CheckCircle}
                    color="emerald"
                  />

                  <StatCard
                    title="Low Stock"
                    value={lowStockItems.length}
                    icon={AlertTriangle}
                    color="orange"
                  />

                  <StatCard
                    title="Out of Stock"
                    value={outOfStockItems.length}
                    icon={Package}
                    color="purple"
                  />
                </div>

                {(lowStockItems.length > 0 || outOfStockItems.length > 0) && (
                  <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-5">
                    <div className="mb-3 flex items-center gap-2 text-red-400">
                      <AlertTriangle size={20} />
                      <h4 className="font-bold">Stock Alerts</h4>
                    </div>

                    <p className="text-sm text-slate-300">
                      {outOfStockItems.length} ingredient(s) are out of stock
                      and {lowStockItems.length} ingredient(s) are running low.
                    </p>
                  </div>
                )}

                <div className="flex flex-col gap-3 md:flex-row">
                  <div className="relative flex-1">
                    <Search
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                      size={19}
                    />
                    <input
                      value={inventorySearch}
                      onChange={event => setInventorySearch(event.target.value)}
                      placeholder="Search ingredients..."
                      className="w-full rounded-xl border border-white/10 bg-slate-900 py-3 pl-12 pr-4 outline-none focus:border-orange-400"
                    />
                  </div>

                  <select
                    value={inventoryFilter}
                    onChange={event => setInventoryFilter(event.target.value)}
                    className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3 outline-none"
                  >
                    <option value="All">All Stock Status</option>
                    <option value="In Stock">In Stock</option>
                    <option value="Low Stock">Low Stock</option>
                    <option value="Out of Stock">Out of Stock</option>
                  </select>
                </div>

                <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[850px] text-left">
                      <thead className="bg-slate-800 text-xs uppercase tracking-wider text-slate-400">
                        <tr>
                          <th className="px-5 py-4">Ingredient</th>
                          <th className="px-5 py-4">Available Stock</th>
                          <th className="px-5 py-4">Minimum Stock</th>
                          <th className="px-5 py-4">Status</th>
                          <th className="px-5 py-4">Update Stock</th>
                          <th className="px-5 py-4">Actions</th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-white/5">
                        {filteredInventory.map(item => {
                          const quantity = Number(item.quantity)
                          const minimum = Number(item.minimumStock)

                          const status =
                            quantity <= 0
                              ? 'Out of Stock'
                              : quantity <= minimum
                                ? 'Low Stock'
                                : 'In Stock'

                          return (
                            <tr key={item.id} className="hover:bg-white/[0.03]">
                              <td className="px-5 py-4 font-bold">
                                {item.name}
                              </td>

                              <td className="px-5 py-4 font-bold text-orange-400">
                                {quantity} {item.unit}
                              </td>

                              <td className="px-5 py-4 text-slate-300">
                                {minimum} {item.unit}
                              </td>

                              <td className="px-5 py-4">
                                <StockBadge status={status} />
                              </td>

                              <td className="px-5 py-4">
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => updateStock(item.id, -1)}
                                    disabled={quantity <= 0}
                                    className="rounded-lg bg-red-500/15 p-2 text-red-400 hover:bg-red-500/25 disabled:cursor-not-allowed disabled:opacity-30"
                                    title="Decrease stock by 1"
                                  >
                                    <Minus size={16} />
                                  </button>

                                  <button
                                    onClick={() => updateStock(item.id, 1)}
                                    className="rounded-lg bg-emerald-500/15 p-2 text-emerald-400 hover:bg-emerald-500/25"
                                    title="Increase stock by 1"
                                  >
                                    <Plus size={16} />
                                  </button>
                                </div>
                              </td>

                              <td className="px-5 py-4">
                                <div className="flex gap-2">
                                  <button
                                    onClick={() => openEditIngredientForm(item)}
                                    className="rounded-lg bg-blue-500/15 p-2 text-blue-400 hover:bg-blue-500/25"
                                    title="Edit ingredient"
                                  >
                                    <Pencil size={17} />
                                  </button>

                                  <button
                                    onClick={() => deleteIngredient(item.id)}
                                    className="rounded-lg bg-red-500/15 p-2 text-red-400 hover:bg-red-500/25"
                                    title="Delete ingredient"
                                  >
                                    <Trash2 size={17} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>

                  {filteredInventory.length === 0 && (
                    <EmptyState
                      text={
                        inventory.length === 0
                          ? 'No ingredients added yet. Click Add Ingredient to get started.'
                          : 'No matching ingredients found.'
                      }
                    />
                  )}
                </div>

                <p className="text-sm text-slate-500">
                  Showing {filteredInventory.length} of {inventory.length} ingredients.
                </p>
              </div>
            )}

            {/* FINANCIAL ANALYSIS */}
            {activeTab === 'Financial Analysis' && (
              <FinancialAnalysis />
            )}

          </div>
        </main>
      </div>

      {/* ADD / EDIT FOOD MODAL */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm">
          <div className="my-auto w-full max-w-2xl rounded-3xl border border-white/10 bg-slate-900 p-6 shadow-2xl md:p-8">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black">
                  {editingId !== null ? 'Edit Food Item' : 'Add New Food'}
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Enter the food item details below.
                </p>
              </div>

              <button
                onClick={() => {
                  setShowForm(false)
                  setEditingId(null)
                  setForm(emptyForm)
                }}
                className="rounded-xl bg-white/5 p-2 hover:bg-white/10"
              >
                <X size={21} />
              </button>
            </div>

            {message && (
              <p className="mb-4 rounded-xl bg-red-500/10 p-3 text-sm text-red-400">
                {message}
              </p>
            )}

            <form onSubmit={handleSaveItem} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Food Name *
                </label>
                <input
                  required
                  value={form.name}
                  onChange={event =>
                    setForm({ ...form, name: event.target.value })
                  }
                  placeholder="Enter food name"
                  className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3 outline-none focus:border-orange-400"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-300">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={event =>
                      setForm({ ...form, category: event.target.value })
                    }
                    className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3 outline-none"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-300">
                    Food Type
                  </label>
                  <select
                    value={form.type}
                    onChange={event =>
                      setForm({ ...form, type: event.target.value })
                    }
                    className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3 outline-none"
                  >
                    <option value="Veg">Veg</option>
                    <option value="Egg">Egg</option>
                    <option value="Non-Veg">Non-Veg</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-300">
                    Price (₹) *
                  </label>
                  <input
                    required
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.price}
                    onChange={event =>
                      setForm({ ...form, price: event.target.value })
                    }
                    placeholder="Enter price"
                    className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3 outline-none focus:border-orange-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-300">
                    Preparation Time (minutes)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={form.time}
                    onChange={event =>
                      setForm({ ...form, time: event.target.value })
                    }
                    className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3 outline-none focus:border-orange-400"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Food Image URL
                </label>
                <input
                  value={form.image}
                  onChange={event =>
                    setForm({ ...form, image: event.target.value })
                  }
                  placeholder="Paste image URL (optional)"
                  className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3 outline-none focus:border-orange-400"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="flex items-center gap-3 rounded-xl bg-slate-800 p-4">
                  <input
                    type="checkbox"
                    checked={form.popular}
                    onChange={event =>
                      setForm({ ...form, popular: event.target.checked })
                    }
                    className="h-4 w-4 accent-orange-500"
                  />
                  <span className="text-sm font-semibold">Mark as Popular</span>
                </label>

                <label className="flex items-center gap-3 rounded-xl bg-slate-800 p-4">
                  <input
                    type="checkbox"
                    checked={form.available}
                    onChange={event =>
                      setForm({ ...form, available: event.target.checked })
                    }
                    className="h-4 w-4 accent-orange-500"
                  />
                  <span className="text-sm font-semibold">Available for Order</span>
                </label>
              </div>

              <div className="flex flex-col-reverse gap-3 pt-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false)
                    setEditingId(null)
                    setForm(emptyForm)
                  }}
                  className="flex-1 rounded-xl border border-white/10 py-3 font-bold text-slate-300 hover:bg-white/5"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-orange-500 py-3 font-bold hover:bg-orange-400"
                >
                  <Save size={18} />
                  {editingId !== null ? 'Save Changes' : 'Add Food Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD / EDIT INGREDIENT MODAL */}
      {showInventoryForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm">
          <div className="my-auto w-full max-w-xl rounded-3xl border border-white/10 bg-slate-900 p-6 shadow-2xl md:p-8">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black">
                  {editingIngredientId !== null
                    ? 'Edit Ingredient'
                    : 'Add Ingredient'}
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Enter ingredient stock information.
                </p>
              </div>

              <button
                onClick={() => {
                  setShowInventoryForm(false)
                  setEditingIngredientId(null)
                  setIngredientForm(emptyIngredientForm)
                  setMessage('')
                }}
                className="rounded-xl bg-white/5 p-2 hover:bg-white/10"
              >
                <X size={21} />
              </button>
            </div>

            {message && (
              <p className="mb-4 rounded-xl bg-red-500/10 p-3 text-sm text-red-400">
                {message}
              </p>
            )}

            <form onSubmit={handleSaveIngredient} className="space-y-5">

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Ingredient Name *
                </label>
                <input
                  required
                  value={ingredientForm.name}
                  onChange={event =>
                    setIngredientForm({
                      ...ingredientForm,
                      name: event.target.value
                    })
                  }
                  placeholder="Example: Paneer, Milk, Potato"
                  className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3 outline-none focus:border-orange-400"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-300">
                    Current Quantity *
                  </label>
                  <input
                    required
                    type="number"
                    min="0"
                    step="0.01"
                    value={ingredientForm.quantity}
                    onChange={event =>
                      setIngredientForm({
                        ...ingredientForm,
                        quantity: event.target.value
                      })
                    }
                    placeholder="Example: 20"
                    className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3 outline-none focus:border-orange-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-300">
                    Unit *
                  </label>
                  <select
                    value={ingredientForm.unit}
                    onChange={event =>
                      setIngredientForm({
                        ...ingredientForm,
                        unit: event.target.value
                      })
                    }
                    className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3 outline-none"
                  >
                    {units.map(unit => (
                      <option key={unit} value={unit}>
                        {unit}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Minimum Stock Alert *
                </label>
                <input
                  required
                  type="number"
                  min="0"
                  step="0.01"
                  value={ingredientForm.minimumStock}
                  onChange={event =>
                    setIngredientForm({
                      ...ingredientForm,
                      minimumStock: event.target.value
                    })
                  }
                  placeholder="Example: 5"
                  className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3 outline-none focus:border-orange-400"
                />
                <p className="mt-2 text-xs text-slate-500">
                  An alert appears when current quantity reaches this level or below.
                </p>
              </div>

              <div className="rounded-xl border border-orange-500/20 bg-orange-500/5 p-4">
                <p className="text-sm text-orange-300">
                  Example: If current quantity is 20 kg and minimum stock is 5 kg,
                  an alert will appear when the quantity reaches 5 kg or less.
                </p>
              </div>

              <div className="flex flex-col-reverse gap-3 pt-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setShowInventoryForm(false)
                    setEditingIngredientId(null)
                    setIngredientForm(emptyIngredientForm)
                    setMessage('')
                  }}
                  className="flex-1 rounded-xl border border-white/10 py-3 font-bold text-slate-300 hover:bg-white/5"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-orange-500 py-3 font-bold hover:bg-orange-400"
                >
                  <Save size={18} />
                  {editingIngredientId !== null
                    ? 'Save Changes'
                    : 'Add Ingredient'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  )
}

function StatCard({ title, value, icon: Icon, color }) {
  const colorClasses = {
    orange: 'bg-orange-500/15 text-orange-400',
    emerald: 'bg-emerald-500/15 text-emerald-400',
    blue: 'bg-blue-500/15 text-blue-400',
    purple: 'bg-purple-500/15 text-purple-400'
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm text-slate-400">{title}</p>
        <div className={`rounded-xl p-3 ${colorClasses[color]}`}>
          <Icon size={21} />
        </div>
      </div>

      <p className="text-2xl font-black md:text-3xl">{value}</p>
    </div>
  )
}

function StatusBadge({ status }) {
  const styles = {
    Received: 'bg-blue-500/15 text-blue-400',
    Accepted: 'bg-cyan-500/15 text-cyan-400',
    Preparing: 'bg-orange-500/15 text-orange-400',
    Prepared: 'bg-purple-500/15 text-purple-400',
    Completed: 'bg-emerald-500/15 text-emerald-400',
    Cancelled: 'bg-red-500/15 text-red-400'
  }

  return (
    <span className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-bold ${
      styles[status] || 'bg-slate-700 text-slate-300'
    }`}>
      {status || 'Unknown'}
    </span>
  )
}

function StockBadge({ status }) {
  const styles = {
    'In Stock': 'bg-emerald-500/15 text-emerald-400',
    'Low Stock': 'bg-orange-500/15 text-orange-400',
    'Out of Stock': 'bg-red-500/15 text-red-400'
  }

  return (
    <span className={`inline-block rounded-full px-3 py-1.5 text-xs font-bold ${
      styles[status] || 'bg-slate-700 text-slate-300'
    }`}>
      {status}
    </span>
  )
}

function EmptyState({ text }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <Package size={36} className="mb-3 text-slate-600" />
      <p className="max-w-md text-sm text-slate-400">{text}</p>
    </div>
  )
}