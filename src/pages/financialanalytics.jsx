
import { useEffect, useMemo, useState } from 'react'
import {
  TrendingUp,
  IndianRupee,
  ShoppingBag,
  BarChart3,
  Award
} from 'lucide-react'

import { foodItems as defaultFoodItems } from './StudentDashboard'

const ORDERS_KEY = 'canteenIQ_orderHistory'

const readStorage = (key, fallback) => {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value ?? fallback
  } catch {
    return fallback
  }
}

const money = value =>
  `₹${Number(value || 0).toLocaleString('en-IN', {
    maximumFractionDigits: 2
  })}`

const getItemName = item =>
  item?.name || item?.title || item?.foodName || 'Unknown Item'

const getQuantity = item =>
  Math.max(0, Number(item?.quantity ?? item?.qty ?? 1))

const getOrderStatus = order =>
  String(order?.orderStatus ?? order?.status ?? '')
    .trim()
    .toLowerCase()

const isCompleted = order => getOrderStatus(order) === 'completed'

const getOrderDate = order => {
  const raw = order?.createdAt || order?.date || order?.timestamp
  if (!raw) return null

  const date = new Date(raw)
  return Number.isNaN(date.getTime()) ? null : date
}

const getWeekStart = date => {
  const result = new Date(date)
  result.setHours(0, 0, 0, 0)
  const day = result.getDay()
  result.setDate(result.getDate() - (day === 0 ? 6 : day - 1))
  return result
}

const getPeriodRange = period => {
  const now = new Date()

  if (period === 'week') {
    return { start: getWeekStart(now), end: now }
  }

  if (period === 'month') {
    const start = new Date(now.getFullYear(), now.getMonth(), 1)
    start.setHours(0, 0, 0, 0)
    return { start, end: now }
  }

  return { start: new Date(2000, 0, 1), end: now }
}

export default function FinancialAnalysis() {
  const [period, setPeriod] = useState('month')
  const [orders, setOrders] = useState(() =>
    readStorage(ORDERS_KEY, [])
  )

  const refreshData = () => {
    setOrders(readStorage(ORDERS_KEY, []))
  }

  useEffect(() => {
    const handleStorage = event => {
      if (!event.key || event.key === ORDERS_KEY) {
        refreshData()
      }
    }

    window.addEventListener('storage', handleStorage)
    window.addEventListener('focus', refreshData)

    const interval = window.setInterval(refreshData, 2500)

    return () => {
      window.removeEventListener('storage', handleStorage)
      window.removeEventListener('focus', refreshData)
      window.clearInterval(interval)
    }
  }, [])

  const { start, end } = getPeriodRange(period)

  const completedOrders = useMemo(
    () => orders.filter(isCompleted),
    [orders]
  )

  const periodOrders = useMemo(() => {
    return completedOrders.filter(order => {
      const date = getOrderDate(order)
      return date && date >= start && date <= end
    })
  }, [completedOrders, start, end])

  const totalIncome = useMemo(() => {
    return periodOrders.reduce((sum, order) => {
      const items = Array.isArray(order.items) ? order.items : []

      if (items.length > 0) {
        const itemTotal = items.reduce((itemSum, item) => {
          const menuItem = defaultFoodItems.find(
            food => getItemName(food) === getItemName(item)
          )

          const price = Number(
            item.price ??
            item.unitPrice ??
            menuItem?.price ??
            0
          )

          return itemSum + price * getQuantity(item)
        }, 0)

        return sum + itemTotal
      }

      return sum + Number(order.total || order.amount || 0)
    }, 0)
  }, [periodOrders])

  const itemPerformance = useMemo(() => {
    const result = {}

    periodOrders.forEach(order => {
      const items = Array.isArray(order.items) ? order.items : []

      items.forEach(item => {
        const name = getItemName(item)
        const quantity = getQuantity(item)

        const menuItem = defaultFoodItems.find(
          food => getItemName(food) === name
        )

        const price = Number(
          item.price ??
          item.unitPrice ??
          menuItem?.price ??
          0
        )

        if (!result[name]) {
          result[name] = {
            name,
            sold: 0,
            revenue: 0
          }
        }

        result[name].sold += quantity
        result[name].revenue += price * quantity
      })
    })

    return Object.values(result).sort(
      (a, b) => b.revenue - a.revenue
    )
  }, [periodOrders])

  const mostProfitableItem = itemPerformance[0] || null

  const averageOrderValue =
    periodOrders.length > 0
      ? totalIncome / periodOrders.length
      : 0

  const Card = ({ icon: Icon, title, value, subtitle }) => (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className="rounded-xl bg-gray-100 p-2">
          <Icon size={20} className="text-gray-700" />
        </div>
      </div>

      <h3 className="text-2xl font-bold text-gray-900">{value}</h3>

      <p className="mt-1 text-xs text-gray-500">{subtitle}</p>
    </div>
  )

  return (
    <div className="space-y-7 text-gray-900">

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Financial Analysis</h2>
          <p className="mt-1 text-sm text-gray-500">
            Canteen sales and revenue performance
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={period}
            onChange={e => setPeriod(e.target.value)}
            className="rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="all">All Time</option>
          </select>

          <button
            onClick={refreshData}
            className="flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white"
          >
            <BarChart3 size={16} />
            Refresh
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card
          icon={IndianRupee}
          title="Total Income"
          value={money(totalIncome)}
          subtitle="Completed orders only"
        />

        <Card
          icon={ShoppingBag}
          title="Completed Orders"
          value={periodOrders.length}
          subtitle="Successfully completed orders"
        />

        <Card
          icon={TrendingUp}
          title="Average Order Value"
          value={money(averageOrderValue)}
          subtitle="Average income per completed order"
        />

        <Card
          icon={Award}
          title="Food Items Sold"
          value={itemPerformance.reduce(
            (sum, item) => sum + item.sold,
            0
          )}
          subtitle="Total completed item quantities"
        />
      </div>

      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="mb-5">
          <h3 className="flex items-center gap-2 text-lg font-bold">
            <Award size={21} className="text-green-600" />
            Most Profitable Food Item
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Top-performing item based on completed sales revenue.
          </p>
        </div>

        {!mostProfitableItem ? (
          <div className="rounded-xl bg-gray-50 p-8 text-center">
            <p className="font-semibold text-gray-700">
              No completed item sales found.
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Completed orders will appear here.
            </p>
          </div>
        ) : (
          <div className="rounded-2xl border border-green-200 bg-green-50 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-green-700">
                  Top Performing Item
                </p>

                <h4 className="mt-2 text-2xl font-bold text-gray-900">
                  {mostProfitableItem.name}
                </h4>
              </div>

              <span className="rounded-full bg-green-100 px-3 py-1.5 text-xs font-bold text-green-800">
                ★ Top Seller
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-white p-4">
                <p className="text-xs text-gray-500">Quantity Sold</p>
                <p className="mt-1 text-xl font-bold">
                  {mostProfitableItem.sold}
                </p>
              </div>

              <div className="rounded-xl bg-white p-4">
                <p className="text-xs text-gray-500">Total Revenue</p>
                <p className="mt-1 text-xl font-bold text-green-700">
                  {money(mostProfitableItem.revenue)}
                </p>
              </div>

              <div className="rounded-xl bg-white p-4">
                <p className="text-xs text-gray-500">Revenue Share</p>
                <p className="mt-1 text-xl font-bold">
                  {totalIncome > 0
                    ? `${((mostProfitableItem.revenue / totalIncome) * 100).toFixed(1)}%`
                    : '0%'}
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 text-lg font-bold">Sales Overview</h3>

        {itemPerformance.length === 0 ? (
          <p className="rounded-xl bg-gray-50 p-6 text-center text-sm text-gray-500">
            No sales data available for this period.
          </p>
        ) : (
          <div className="space-y-4">
            {itemPerformance.map((item, index) => {
              const percentage =
                totalIncome > 0
                  ? (item.revenue / totalIncome) * 100
                  : 0

              return (
                <div key={item.name}>
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="mr-2 text-xs font-bold text-gray-400">
                        #{index + 1}
                      </span>
                      <span className="font-semibold">{item.name}</span>
                    </div>

                    <div className="text-right">
                      <span className="font-bold">
                        {money(item.revenue)}
                      </span>
                      <span className="ml-2 text-xs text-gray-500">
                        {item.sold} sold
                      </span>
                    </div>
                  </div>

                  <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full bg-green-500"
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>

      <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
        <p className="font-bold">Calculation Note</p>
        <p className="mt-1 text-blue-800">
          Income is calculated from completed orders only. The top-performing
          food item is selected using sales revenue, not ingredient-cost-based
          net profit.
        </p>
      </div>

    </div>
  )
}
