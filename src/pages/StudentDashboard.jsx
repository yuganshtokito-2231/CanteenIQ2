
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import {
  Search, ShoppingCart, Clock, Plus, Minus,
  Utensils, User, Sparkles, Trash2, X,
  CreditCard, Banknote, CheckCircle, Receipt,
  History, Pencil, Save, Package,
  GraduationCap, Mail, Hash, QrCode,
  Heart, Star, Bell, BellRing, RotateCcw,
  Timer, ArrowRight, Leaf, Flame, LogOut
} from 'lucide-react'

// ======================================================
// FOOD MENU
// ======================================================

export const foodItems = [
  // STARTERS
  {
    id: 1, name: 'Paneer Tikka', category: 'Starters',
    type: 'Veg', price: 120, time: 15, popular: true,
    available: true,
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600'
  },
  {
    id: 2, name: 'Veg Manchurian', category: 'Starters',
    type: 'Veg', price: 100, time: 12, popular: true,
    available: true,
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=600'
  },
  {
    id: 3, name: 'Spring Rolls', category: 'Starters',
    type: 'Veg', price: 80, time: 10, popular: false,
    available: true,
    image: 'https://images.unsplash.com/photo-1606509036992-56f3f3e5e6e7?w=600'
  },
  {
    id: 4, name: 'Hara Bhara Kabab', category: 'Starters',
    type: 'Veg', price: 90, time: 12, popular: false,
    available: true,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600'
  },
  {
    id: 5, name: 'Chilli Paneer', category: 'Starters',
    type: 'Veg', price: 130, time: 15, popular: true,
    available: true,
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600'
  },

  // BEVERAGES
  {
    id: 6, name: 'Cold Coffee', category: 'Beverages',
    type: 'Veg', price: 70, time: 5, popular: true,
    available: true,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600'
  },
  {
    id: 7, name: 'Chocolate Milkshake', category: 'Beverages',
    type: 'Veg', price: 90, time: 5, popular: true,
    available: true,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600'
  },
  {
    id: 8, name: 'Masala Tea', category: 'Beverages',
    type: 'Veg', price: 20, time: 4, popular: false,
    available: true,
    image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600'
  },
  {
    id: 9, name: 'Mango Shake', category: 'Beverages',
    type: 'Veg', price: 80, time: 5, popular: false,
    available: true,
    image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=600'
  },

  // FAST FOODS
  {
    id: 10, name: 'Veg Burger', category: 'Fast Foods',
    type: 'Veg', price: 70, time: 10, popular: true,
    available: true,
    image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600'
  },
  {
    id: 11, name: 'Cheese Pizza', category: 'Fast Foods',
    type: 'Veg', price: 150, time: 18, popular: true,
    available: true,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600'
  },
  {
    id: 12, name: 'Veg Sandwich', category: 'Fast Foods',
    type: 'Veg', price: 60, time: 8, popular: false,
    available: true,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600'
  },
  {
    id: 13, name: 'White Sauce Pasta', category: 'Fast Foods',
    type: 'Veg', price: 120, time: 15, popular: true,
    available: true,
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600'
  },
  {
    id: 14, name: 'Veg Noodles', category: 'Fast Foods',
    type: 'Veg', price: 90, time: 12, popular: false,
    available: true,
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600'
  },

  // SNACKS
  {
    id: 15, name: 'Samosa', category: 'Snacks',
    type: 'Veg', price: 15, time: 5, popular: true,
    available: true,
    image: 'https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=600'
  },
  {
    id: 16, name: 'French Fries', category: 'Snacks',
    type: 'Veg', price: 60, time: 8, popular: true,
    available: true,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600'
  },
  {
    id: 17, name: 'Veg Momos', category: 'Snacks',
    type: 'Veg', price: 70, time: 10, popular: true,
    available: true,
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600'
  },
  {
    id: 18, name: 'Aloo Tikki', category: 'Snacks',
    type: 'Veg', price: 40, time: 7, popular: false,
    available: true,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600'
  },
  {
    id: 19, name: 'Bread Pakoda', category: 'Snacks',
    type: 'Veg', price: 25, time: 6, popular: false,
    available: true,
    image: 'https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=600'
  },

  // MAIN COURSE
  {
    id: 20, name: 'Veg Thali', category: 'Main Course',
    type: 'Veg', price: 120, time: 15, popular: true,
    available: true,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600'
  },
  {
    id: 21, name: 'Paneer Butter Masala', category: 'Main Course',
    type: 'Veg', price: 140, time: 18, popular: true,
    available: true,
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600'
  },
  {
    id: 22, name: 'Dal Rice', category: 'Main Course',
    type: 'Veg', price: 80, time: 10, popular: false,
    available: true,
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600'
  },
  {
    id: 23, name: 'Chole Bhature', category: 'Main Course',
    type: 'Veg', price: 100, time: 15, popular: true,
    available: true,
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=600'
  },
  {
    id: 24, name: 'Shahi Paneer', category: 'Main Course',
    type: 'Veg', price: 150, time: 18, popular: false,
    available: true,
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600'
  },

  // GYM & HIGH PROTEIN
  {
    id: 25, name: 'Boiled Eggs', category: 'Gym & High Protein',
    type: 'Egg', price: 40, time: 7, popular: true,
    available: true,
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600'
  },
  {
    id: 26, name: 'Protein Dal Soup', category: 'Gym & High Protein',
    type: 'Veg', price: 70, time: 10, popular: false,
    available: true,
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600'
  },
  {
    id: 27, name: 'Avocado Toast', category: 'Gym & High Protein',
    type: 'Veg', price: 110, time: 10, popular: false,
    available: false,
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600'
  },
  {
    id: 28, name: 'Fresh Fruit Salad', category: 'Gym & High Protein',
    type: 'Veg', price: 60, time: 5, popular: true,
    available: true,
    image: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=600'
  }
]

const categories = [
  'All',
  'Starters',
  'Beverages',
  'Fast Foods',
  'Snacks',
  'Main Course',
  'Gym & High Protein'
]

const orderSteps = [
  { label: 'Received', description: 'Order placed' },
  { label: 'Accepted', description: 'Canteen accepted' },
  { label: 'Preparing', description: 'Food is being prepared' },
  { label: 'Prepared', description: 'Ready for pickup' },
  { label: 'Completed', description: 'Order collected' }
]

const defaultProfile = {
  name: 'Student',
  email: '',
  studentId: '',
  course: '',
  phone: ''
}

// ======================================================
// HELPER FUNCTIONS
// ======================================================

const loadSavedData = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

const saveData = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error(`Unable to save ${key}`, error)
  }
}

const formatOrderDateTime = (date) => {
  if (!date) return ''
  return new Date(date).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short'
  })
}

const getOrderStep = (status) => {
  const normalized = String(status || '').toLowerCase()

  if (normalized.includes('cancel')) return -1
  if (normalized === 'received') return 0
  if (normalized === 'accepted') return 1
  if (normalized === 'preparing') return 2
  if (normalized === 'prepared' || normalized === 'ready') return 3
  if (
    normalized === 'completed' ||
    normalized === 'collected' ||
    normalized === 'picked'
  ) return 4

  return 0
}

const statusColor = (status) => {
  const normalized = String(status || '').toLowerCase()

  if (normalized === 'completed') return 'bg-green-100 text-green-700'
  if (normalized === 'prepared' || normalized === 'ready') {
    return 'bg-blue-100 text-blue-700'
  }
  if (normalized === 'preparing') return 'bg-orange-100 text-orange-700'
  if (normalized === 'accepted') return 'bg-purple-100 text-purple-700'
  if (normalized === 'cancelled') return 'bg-red-100 text-red-700'

  return 'bg-gray-100 text-gray-700'
}

// ======================================================
// QR CODE COMPONENT
// ======================================================

function PickupQRCode({ order, size = 170 }) {
  if (!order) return null

  const payload = order.qrPayload || JSON.stringify({
    orderId: order.orderId,
    pickupToken: order.pickupToken
  })

  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-gray-300 bg-white p-4">
      <QRCodeSVG value={payload} size={size} />
      <div className="text-center">
        <p className="text-xs font-medium text-gray-500">PICKUP TOKEN</p>
        <p className="text-2xl font-black tracking-widest text-gray-900">
          {order.pickupToken}
        </p>
        <p className="mt-1 text-xs text-gray-500">
          Show this QR at the canteen counter
        </p>
      </div>
    </div>
  )
}

// ======================================================
// MAIN STUDENT DASHBOARD
// ======================================================

export default function StudentDashboard() {
  const navigate = useNavigate()

  const [activeSection, setActiveSection] = useState('menu')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [foodType, setFoodType] = useState('All')
  const [sortBy, setSortBy] = useState('popular')

  const [cart, setCart] = useState([])
  const [showCart, setShowCart] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('online')
  const [currentOrder, setCurrentOrder] = useState(null)

  const [orderHistory, setOrderHistory] = useState(() =>
    loadSavedData('canteenIQ_orderHistory', [])
  )

  const [profile, setProfile] = useState(() =>
    loadSavedData('canteenIQ_studentProfile', defaultProfile)
  )

  const [editProfile, setEditProfile] = useState(false)
  const [profileMessage, setProfileMessage] = useState('')
  const [actionMessage, setActionMessage] = useState('')

  const [wishlist, setWishlist] = useState(() =>
    loadSavedData('canteenIQ_wishlist', [])
  )

  const [ratings, setRatings] = useState(() =>
    loadSavedData('canteenIQ_ratings', {})
  )

  const [notifications, setNotifications] = useState(() =>
    loadSavedData('canteenIQ_notifications', [])
  )
  const [showNotifications, setShowNotifications] = useState(false)

  const [clockNow, setClockNow] = useState(Date.now())

  const previousStatuses = useRef(null)

  // SAVE DATA TO LOCAL STORAGE

  useEffect(() => {
    saveData('canteenIQ_orderHistory', orderHistory)
  }, [orderHistory])

  useEffect(() => {
    saveData('canteenIQ_studentProfile', profile)
  }, [profile])

  useEffect(() => {
    saveData('canteenIQ_wishlist', wishlist)
  }, [wishlist])

  useEffect(() => {
    saveData('canteenIQ_ratings', ratings)
  }, [ratings])

  useEffect(() => {
    saveData('canteenIQ_notifications', notifications)
  }, [notifications])

  useEffect(() => {
    const timer = setInterval(() => setClockNow(Date.now()), 30000)
    return () => clearInterval(timer)
  }, [])

  // SYNC STAFF ORDER UPDATES

  useEffect(() => {
    const syncOrders = () => {
      const latestOrders = loadSavedData('canteenIQ_orderHistory', [])

      setOrderHistory((previous) => {
        if (JSON.stringify(previous) !== JSON.stringify(latestOrders)) {
          return latestOrders
        }
        return previous
      })
    }

    window.addEventListener('storage', syncOrders)
    window.addEventListener('focus', syncOrders)

    const poll = setInterval(syncOrders, 1500)

    return () => {
      window.removeEventListener('storage', syncOrders)
      window.removeEventListener('focus', syncOrders)
      clearInterval(poll)
    }
  }, [])

  // AUTOMATIC ORDER STATUS NOTIFICATIONS

  useEffect(() => {
    const currentStatuses = {}

    orderHistory.forEach((order) => {
      currentStatuses[order.orderId] = order.orderStatus
    })

    if (previousStatuses.current === null) {
      previousStatuses.current = currentStatuses
      return
    }

    const newNotifications = []

    orderHistory.forEach((order) => {
      const oldStatus = previousStatuses.current[order.orderId]
      const newStatus = order.orderStatus

      if (oldStatus && oldStatus !== newStatus) {
        newNotifications.push({
          id: `${order.orderId}-${newStatus}-${Date.now()}`,
          title: `Order ${newStatus}`,
          message: `Your order #${order.orderId} is now ${newStatus}.`,
          orderId: order.orderId,
          createdAt: new Date().toISOString(),
          read: false
        })
      }
    })

    if (newNotifications.length > 0) {
      setNotifications((previous) => [
        ...newNotifications,
        ...previous
      ].slice(0, 30))
    }

    previousStatuses.current = currentStatuses
  }, [orderHistory])

  // MENU FILTERING

  const filteredFood = useMemo(() => {
    let result = [...foodItems]

    if (selectedCategory !== 'All') {
      result = result.filter(
        (item) => item.category === selectedCategory
      )
    }

    if (foodType !== 'All') {
      result = result.filter((item) => item.type === foodType)
    }

    if (searchTerm.trim()) {
      result = result.filter((item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'time') {
      result.sort((a, b) => a.time - b.time)
    } else if (sortBy === 'popular') {
      result.sort((a, b) => Number(b.popular) - Number(a.popular))
    }

    return result
  }, [selectedCategory, foodType, searchTerm, sortBy])

  // PERSONALIZED RECOMMENDATIONS

  const recommendations = useMemo(() => {
    const counts = {}

    orderHistory.forEach((order) => {
      ;(order.items || []).forEach((item) => {
        counts[item.id] = (counts[item.id] || 0) + (item.quantity || 1)
      })
    })

    const previousFoodIds = Object.keys(counts).map(Number)

    if (previousFoodIds.length === 0) {
      return foodItems.filter((item) => item.popular && item.available).slice(0, 4)
    }

    return foodItems
      .filter((item) => previousFoodIds.includes(item.id) && item.available)
      .sort((a, b) => (counts[b.id] || 0) - (counts[a.id] || 0))
      .slice(0, 4)
  }, [orderHistory])

  // ACTIVE ORDERS

  const activeOrders = orderHistory.filter((order) => {
    const step = getOrderStep(order.orderStatus)
    return step >= 0 && step < 4
  })

  const completedOrders = orderHistory.filter(
    (order) => getOrderStep(order.orderStatus) === 4
  )

  const unreadCount = notifications.filter((item) => !item.read).length

 const cartCount = cart.length

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  // CART FUNCTIONS

  const addToCart = (food) => {
    if (!food.available) return

    setCart((previous) => {
      const existing = previous.find((item) => item.id === food.id)

      if (existing) {
        return previous.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...previous, { ...food, quantity: 1 }]
    })

    setActionMessage(`${food.name} added to cart`)
    setTimeout(() => setActionMessage(''), 2500)
  }

  const updateQuantity = (id, change) => {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const removeFromCart = (id) => {
    setCart((previous) => previous.filter((item) => item.id !== id))
  }

  // WISHLIST FUNCTIONS

  const toggleWishlist = (foodId) => {
    setWishlist((previous) =>
      previous.includes(foodId)
        ? previous.filter((id) => id !== foodId)
        : [...previous, foodId]
    )
  }

  const wishlistItems = foodItems.filter((item) =>
    wishlist.includes(item.id)
  )

  // ONE-TAP REORDER

  const reorderPreviousOrder = (order) => {
    const unavailableItems = []
    let addedCount = 0

    setCart((previousCart) => {
      let updatedCart = [...previousCart]

      ;(order.items || []).forEach((oldItem) => {
        const currentFood = foodItems.find(
          (food) => food.id === oldItem.id
        )

        if (!currentFood || !currentFood.available) {
          unavailableItems.push(oldItem.name)
          return
        }

        const existing = updatedCart.find(
          (item) => item.id === currentFood.id
        )

        if (existing) {
          updatedCart = updatedCart.map((item) =>
            item.id === currentFood.id
              ? {
                  ...item,
                  quantity: item.quantity + (oldItem.quantity || 1)
                }
              : item
          )
        } else {
          updatedCart.push({
            ...currentFood,
            quantity: oldItem.quantity || 1
          })
        }

        addedCount += oldItem.quantity || 1
      })

      return updatedCart
    })

    setShowCart(true)

    if (addedCount > 0 && unavailableItems.length === 0) {
      setActionMessage('Previous order added to your cart!')
    } else if (addedCount > 0) {
      setActionMessage(
        `Available items added. Unavailable: ${unavailableItems.join(', ')}`
      )
    } else {
      setActionMessage('Items from this order are currently unavailable.')
    }

    setTimeout(() => setActionMessage(''), 4000)
  }

  // FOOD RATINGS

  const submitRating = (orderId, rating) => {
    setRatings((previous) => ({
      ...previous,
      [orderId]: {
        ...previous[orderId],
        rating,
        updatedAt: new Date().toISOString()
      }
    }))
  }

  // NOTIFICATION FUNCTIONS

  const markNotificationRead = (notificationId) => {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === notificationId
          ? { ...item, read: true }
          : item
      )
    )
  }

  const markAllNotificationsRead = () => {
    setNotifications((previous) =>
      previous.map((item) => ({ ...item, read: true }))
    )
  }

  const clearNotifications = () => {
    setNotifications([])
  }

  // ESTIMATED WAITING TIME

  const calculateEstimatedMinutes = () => {
    const longestPreparation = Math.max(
      ...cart.map((item) => item.time),
      5
    )

    return longestPreparation + activeOrders.length * 3
  }

  const getRemainingMinutes = (order) => {
    if (getOrderStep(order.orderStatus) >= 3) return 0

    const estimatedMinutes = order.estimatedMinutes || 10
    const createdAt = new Date(order.createdAt).getTime()
    const elapsedMinutes = Math.floor((clockNow - createdAt) / 60000)

    return Math.max(0, estimatedMinutes - elapsedMinutes)
  }

  // PLACE ORDER

  const placeOrder = () => {
    if (cart.length === 0) return

    const orderId = `CIQ${Date.now().toString().slice(-7)}`
    const pickupToken = Math.floor(100000 + Math.random() * 900000).toString()
    const qrPayload = JSON.stringify({ orderId, pickupToken })

    const estimatedMinutes = calculateEstimatedMinutes()
    const createdAt = new Date().toISOString()

    const newOrder = {
      orderId,
      pickupToken,
      qrPayload,
      items: cart.map((item) => ({ ...item })),
      total: cartTotal,
      paymentMethod,
      paymentStatus: paymentMethod === 'online' ? 'Demo Paid' : 'Pay at Counter',
      orderStatus: 'Received',
      createdAt,
      estimatedMinutes,
      estimatedReadyAt: new Date(
        Date.now() + estimatedMinutes * 60000
      ).toISOString()
    }

    setOrderHistory((previous) => [newOrder, ...previous])
    setCurrentOrder(newOrder)
    setCart([])
    setShowCheckout(false)
    setShowCart(false)

    setNotifications((previous) => [
      {
        id: `${orderId}-placed`,
        title: 'Order placed successfully',
        message: `Your order #${orderId} has been received by the canteen.`,
        orderId,
        createdAt,
        read: false
      },
      ...previous
    ].slice(0, 30))

    setActiveSection('orders')
  }

  // PROFILE FUNCTIONS

  const saveProfile = () => {
    if (!profile.name.trim()) {
      setProfileMessage('Please enter your name.')
      return
    }

    if (
      profile.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)
    ) {
      setProfileMessage('Please enter a valid email address.')
      return
    }

    setEditProfile(false)
    setProfileMessage('Profile updated successfully!')
    setTimeout(() => setProfileMessage(''), 3000)
  }

  // FOOD CARD

  const FoodCard = ({ food }) => {
    const isWishlisted = wishlist.includes(food.id)

    return (
      <div className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
        <div className="relative h-44 overflow-hidden bg-gray-100">
          <img
            src={food.image}
            alt={food.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
            onError={(e) => {
              e.currentTarget.src =
                'https://images.unsplash.com/photo-1547592180-85f173990554?w=600'
            }}
          />

          <button
            onClick={() => toggleWishlist(food.id)}
            className="absolute right-3 top-3 rounded-full bg-white p-2 shadow-md transition hover:scale-110"
            title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart
              size={18}
              className={isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-500'}
            />
          </button>

          {food.popular && (
            <span className="absolute left-3 top-3 rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-white">
              Popular
            </span>
          )}

          {!food.available && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/55">
              <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-red-600">
                Currently Unavailable
              </span>
            </div>
          )}
        </div>

        <div className="p-4">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="rounded-full bg-green-50 px-2 py-1 text-xs font-semibold text-green-700">
              {food.type}
            </span>
            <span className="flex items-center gap-1 text-xs text-gray-500">
              <Clock size={13} />
              {food.time} min
            </span>
          </div>

          <h3 className="font-bold text-gray-900">{food.name}</h3>
          <p className="mt-1 text-xs text-gray-500">{food.category}</p>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-xl font-black text-gray-900">
              ₹{food.price}
            </span>

            <button
              onClick={() => addToCart(food)}
              disabled={!food.available}
              className="flex items-center gap-1 rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              <Plus size={16} />
              Add
            </button>
          </div>
        </div>
      </div>
    )
  }

  // NAVIGATION

  const navItems = [
    { id: 'menu', label: 'Menu', icon: Utensils },
    { id: 'orders', label: 'Active Orders', icon: Package },
    { id: 'history', label: 'Order History', icon: History },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'profile', label: 'Profile', icon: User }
  ]

  // UI

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900">

      {/* NAVBAR */}
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-8">

          <button
            onClick={() => setActiveSection('menu')}
            className="flex items-center gap-2"
          >
            <div className="rounded-xl bg-orange-500 p-2 text-white">
              <Utensils size={22} />
            </div>
            <div className="text-left">
              <h1 className="text-xl font-black tracking-tight">
                Canteen<span className="text-orange-500">IQ</span>
              </h1>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                Smart Campus Dining
              </p>
            </div>
          </button>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const Icon = item.icon

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition ${
                    activeSection === item.id
                      ? 'bg-orange-50 text-orange-600'
                      : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <Icon size={17} />
                  {item.label}
                </button>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">

            {/* BACK TO HOME */}
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600"
              title="Back to Home"
            >
              <LogOut size={17} />
              <span className="hidden sm:inline">Back to Home</span>
            </button>

            {/* NOTIFICATION BELL */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative rounded-xl border border-gray-200 p-2.5 text-gray-600 transition hover:bg-gray-100"
                title="Notifications"
              >
                {unreadCount > 0 ? <BellRing size={19} /> : <Bell size={19} />}

                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 top-14 z-50 w-[min(350px,90vw)] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">
                  <div className="flex items-center justify-between border-b p-4">
                    <div>
                      <h3 className="font-bold">Notifications</h3>
                      <p className="text-xs text-gray-500">
                        {unreadCount} unread
                      </p>
                    </div>

                    <button
                      onClick={markAllNotificationsRead}
                      className="text-xs font-semibold text-orange-600 hover:underline"
                    >
                      Mark all read
                    </button>
                  </div>

                  <div className="max-h-80 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-8 text-center text-sm text-gray-400">
                        <Bell size={28} className="mx-auto mb-2 opacity-40" />
                        No notifications yet
                      </div>
                    ) : (
                      notifications.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => {
                            markNotificationRead(item.id)
                            setShowNotifications(false)
                            if (item.orderId) setActiveSection('orders')
                          }}
                          className={`w-full border-b p-4 text-left transition hover:bg-gray-50 ${
                            !item.read ? 'bg-orange-50/60' : 'bg-white'
                          }`}
                        >
                          <div className="flex gap-3">
                            <div className="mt-1 rounded-full bg-orange-100 p-2 text-orange-600">
                              <Bell size={15} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-bold">{item.title}</p>
                              <p className="mt-1 text-xs text-gray-600">
                                {item.message}
                              </p>
                              <p className="mt-1 text-[10px] text-gray-400">
                                {formatOrderDateTime(item.createdAt)}
                              </p>
                            </div>
                            {!item.read && (
                              <span className="mt-2 h-2 w-2 rounded-full bg-orange-500" />
                            )}
                          </div>
                        </button>
                      ))
                    )}
                  </div>

                  {notifications.length > 0 && (
                    <button
                      onClick={clearNotifications}
                      className="w-full border-t p-3 text-xs font-semibold text-red-500 hover:bg-red-50"
                    >
                      Clear all notifications
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* CART BUTTON */}
            <button
              onClick={() => setShowCart(true)}
              className="relative flex items-center gap-2 rounded-xl bg-gray-900 px-3 py-2.5 text-white transition hover:bg-orange-600"
            >
              <ShoppingCart size={18} />
              <span className="hidden text-sm font-semibold sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* MOBILE NAVIGATION */}
        <div className="flex gap-2 overflow-x-auto border-t px-3 py-2 lg:hidden">
          {navItems.map((item) => {
            const Icon = item.icon

            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold ${
                  activeSection === item.id
                    ? 'bg-orange-100 text-orange-700'
                    : 'text-gray-500'
                }`}
              >
                <Icon size={15} />
                {item.label}
              </button>
            )
          })}
        </div>
      </header>

      {/* ACTION MESSAGE */}
      {actionMessage && (
        <div className="fixed right-4 top-24 z-[60] max-w-sm rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white shadow-xl">
          {actionMessage}
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 py-6 lg:px-8">

        {/* MENU SECTION */}
        {activeSection === 'menu' && (
          <>
            <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-gray-950 via-gray-800 to-orange-700 px-6 py-10 text-white md:px-10">
              <div className="relative z-10 max-w-2xl">
                <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold">
                  <Sparkles size={14} />
                  SMART CAMPUS FOOD EXPERIENCE
                </span>

                <h2 className="text-3xl font-black leading-tight md:text-5xl">
                  Good Food.
                  <br />
                  <span className="text-orange-300">Smart Ordering.</span>
                </h2>

                <p className="mt-4 max-w-lg text-sm leading-6 text-gray-200 md:text-base">
                  Order your favourite campus meals, skip the queue,
                  and collect your food with a secure QR pickup pass.
                </p>

                <button
                  onClick={() =>
                    document.getElementById('food-menu')?.scrollIntoView({
                      behavior: 'smooth'
                    })
                  }
                  className="mt-6 flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-400"
                >
                  Explore Menu <ArrowRight size={17} />
                </button>
              </div>

              <div className="pointer-events-none absolute -right-10 -top-16 h-72 w-72 rounded-full border-[35px] border-white/10" />
              <div className="pointer-events-none absolute -bottom-28 right-36 h-64 w-64 rounded-full bg-orange-400/20 blur-3xl" />
            </section>

            {/* PERSONALIZED RECOMMENDATIONS */}
            <section className="mb-9">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Sparkles size={19} className="text-orange-500" />
                    <h2 className="text-xl font-black">Recommended for You</h2>
                  </div>
                  <p className="mt-1 text-sm text-gray-500">
                    {orderHistory.length > 0
                      ? 'Based on your previous orders'
                      : 'Popular picks to get you started'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {recommendations.map((food) => (
                  <div
                    key={food.id}
                    className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm"
                  >
                    <img
                      src={food.image}
                      alt={food.name}
                      className="h-16 w-16 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-bold">{food.name}</h3>
                      <p className="mt-1 text-sm font-black text-orange-600">
                        ₹{food.price}
                      </p>
                      <button
                        onClick={() => addToCart(food)}
                        className="mt-1 text-xs font-bold text-gray-500 hover:text-orange-600"
                      >
                        + Add to cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* MENU */}
            <section id="food-menu">
              <div className="mb-5">
                <h2 className="text-2xl font-black">Explore Our Menu</h2>
                <p className="mt-1 text-sm text-gray-500">
                  Fresh food, simple ordering, smarter campus dining.
                </p>
              </div>

              <div className="mb-5 flex flex-col gap-3 md:flex-row">
                <div className="relative flex-1">
                  <Search
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search food items..."
                    className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                <select
                  value={foodType}
                  onChange={(e) => setFoodType(e.target.value)}
                  className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-orange-400"
                >
                  <option value="All">All Food Types</option>
                  <option value="Veg">Vegetarian</option>
                  <option value="Egg">Egg</option>
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-orange-400"
                >
                  <option value="popular">Sort: Popular</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="time">Preparation Time</option>
                </select>
              </div>

              <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                      selectedCategory === category
                        ? 'bg-gray-900 text-white'
                        : 'border border-gray-200 bg-white text-gray-600 hover:border-orange-300 hover:text-orange-600'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-semibold text-gray-500">
                  {filteredFood.length} food items found
                </p>
                <p className="flex items-center gap-1 text-xs text-gray-400">
                  <Leaf size={14} /> Freshly prepared
                </p>
              </div>

              {filteredFood.length > 0 ? (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {filteredFood.map((food) => (
                    <FoodCard key={food.id} food={food} />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center">
                  <Search size={35} className="mx-auto mb-3 text-gray-300" />
                  <h3 className="font-bold">No food items found</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Try another search or category.
                  </p>
                </div>
              )}
            </section>
          </>
        )}

        {/* ACTIVE ORDERS */}
        {activeSection === 'orders' && (
          <section>
            <div className="mb-6">
              <h2 className="text-2xl font-black">Active Orders</h2>
              <p className="mt-1 text-sm text-gray-500">
                Track your food preparation and pickup status.
              </p>
            </div>

            {activeOrders.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-12 text-center">
                <Package size={45} className="mx-auto mb-3 text-gray-300" />
                <h3 className="text-lg font-bold">No active orders</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Your current orders will appear here.
                </p>
                <button
                  onClick={() => setActiveSection('menu')}
                  className="mt-5 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white hover:bg-orange-600"
                >
                  Explore Menu
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {activeOrders.map((order) => {
                  const currentStep = getOrderStep(order.orderStatus)
                  const remaining = getRemainingMinutes(order)

                  return (
                    <div
                      key={order.orderId}
                      className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b p-5">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                            Order ID
                          </p>
                          <h3 className="mt-1 text-lg font-black">
                            #{order.orderId}
                          </h3>
                          <p className="mt-1 text-xs text-gray-500">
                            {formatOrderDateTime(order.createdAt)}
                          </p>
                        </div>

                        <span className={`rounded-full px-4 py-2 text-xs font-bold ${statusColor(order.orderStatus)}`}>
                          {order.orderStatus}
                        </span>
                      </div>

                      <div className="grid gap-6 p-5 lg:grid-cols-[1fr_220px]">
                        <div>
                          <div className="mb-6 rounded-2xl bg-orange-50 p-4">
                            <div className="flex items-center gap-3">
                              <div className="rounded-xl bg-orange-100 p-3 text-orange-600">
                                <Timer size={22} />
                              </div>

                              <div>
                                <p className="text-xs font-semibold uppercase tracking-wide text-orange-700">
                                  Estimated Waiting Time
                                </p>

                                <p className="text-2xl font-black text-gray-900">
                                  {currentStep >= 3
                                    ? 'Ready for pickup'
                                    : remaining > 0
                                      ? `About ${remaining} min`
                                      : 'Almost ready'}
                                </p>
                              </div>
                            </div>

                            <p className="mt-2 text-xs text-gray-500">
                              Estimate based on food preparation time and active order queue. Actual time may vary.
                            </p>
                          </div>

                          <h4 className="mb-5 font-bold">Order Progress</h4>

                          <div className="space-y-4">
                            {orderSteps.map((step, index) => {
                              const completed = index <= currentStep

                              return (
                                <div key={step.label} className="flex gap-3">
                                  <div className="flex flex-col items-center">
                                    <div className={`flex h-8 w-8 items-center justify-center rounded-full ${
                                      completed
                                        ? 'bg-green-500 text-white'
                                        : 'bg-gray-100 text-gray-400'
                                    }`}>
                                      {completed
                                        ? <CheckCircle size={17} />
                                        : <span className="text-xs font-bold">{index + 1}</span>
                                      }
                                    </div>

                                    {index !== orderSteps.length - 1 && (
                                      <div className={`h-5 w-0.5 ${
                                        index < currentStep ? 'bg-green-400' : 'bg-gray-200'
                                      }`} />
                                    )}
                                  </div>

                                  <div className="pt-1">
                                    <p className={`text-sm font-bold ${
                                      completed ? 'text-gray-900' : 'text-gray-400'
                                    }`}>
                                      {step.label}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                      {step.description}
                                    </p>
                                  </div>
                                </div>
                              )
                            })}
                          </div>

                          <div className="mt-6 border-t pt-4">
                            <h4 className="mb-3 font-bold">Order Items</h4>

                            {(order.items || []).map((item) => (
                              <div
                                key={item.id}
                                className="flex justify-between gap-3 py-1.5 text-sm"
                              >
                                <span className="text-gray-600">
                                  {item.name} × {item.quantity}
                                </span>
                                <span className="font-semibold">
                                  ₹{item.price * item.quantity}
                                </span>
                              </div>
                            ))}

                            <div className="mt-3 flex justify-between border-t pt-3 font-black">
                              <span>Total</span>
                              <span>₹{order.total}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col items-center justify-center">
                          <div className="mb-3 flex items-center gap-2">
                            <QrCode size={18} className="text-orange-500" />
                            <h4 className="font-bold">Pickup Pass</h4>
                          </div>

                          <PickupQRCode order={order} size={150} />
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </section>
        )}

        {/* ORDER HISTORY */}
        {activeSection === 'history' && (
          <section>
            <div className="mb-6">
              <h2 className="text-2xl font-black">Order History</h2>
              <p className="mt-1 text-sm text-gray-500">
                Your previous orders, ratings and quick reorder.
              </p>
            </div>

            <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-3">
              <div className="rounded-2xl border bg-white p-5">
                <p className="text-xs font-semibold text-gray-500">Total Orders</p>
                <p className="mt-2 text-3xl font-black">{orderHistory.length}</p>
              </div>

              <div className="rounded-2xl border bg-white p-5">
                <p className="text-xs font-semibold text-gray-500">Completed Orders</p>
                <p className="mt-2 text-3xl font-black text-green-600">
                  {completedOrders.length}
                </p>
              </div>

              <div className="col-span-2 rounded-2xl border bg-white p-5 md:col-span-1">
                <p className="text-xs font-semibold text-gray-500">Total Spending</p>
                <p className="mt-2 text-3xl font-black text-orange-600">
                  ₹{orderHistory.reduce((sum, order) => sum + (order.total || 0), 0)}
                </p>
              </div>
            </div>

            {orderHistory.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-12 text-center">
                <History size={42} className="mx-auto mb-3 text-gray-300" />
                <h3 className="font-bold">No order history yet</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Your placed orders will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {orderHistory.map((order) => {
                  const savedRating = ratings[order.orderId]?.rating
                  const isCompleted = getOrderStep(order.orderStatus) === 4

                  return (
                    <div
                      key={order.orderId}
                      className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="font-black">#{order.orderId}</h3>
                          <p className="mt-1 text-xs text-gray-500">
                            {formatOrderDateTime(order.createdAt)}
                          </p>
                        </div>

                        <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${statusColor(order.orderStatus)}`}>
                          {order.orderStatus}
                        </span>
                      </div>

                      <div className="my-4 space-y-2 border-y py-4">
                        {(order.items || []).map((item) => (
                          <div
                            key={item.id}
                            className="flex justify-between gap-3 text-sm"
                          >
                            <span className="text-gray-600">
                              {item.name} × {item.quantity}
                            </span>
                            <span className="font-semibold">
                              ₹{item.price * item.quantity}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-xs text-gray-500">Order Total</p>
                          <p className="text-xl font-black">₹{order.total}</p>
                        </div>

                        <button
                          onClick={() => reorderPreviousOrder(order)}
                          className="flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-orange-600"
                        >
                          <RotateCcw size={16} />
                          Reorder
                        </button>
                      </div>

                      {isCompleted && (
                        <div className="mt-5 rounded-xl bg-gray-50 p-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <h4 className="font-bold">Rate Your Experience</h4>
                              <p className="mt-1 text-xs text-gray-500">
                                How was your food and service?
                              </p>
                            </div>

                            {savedRating && (
                              <span className="text-xs font-semibold text-green-600">
                                Rating saved
                              </span>
                            )}
                          </div>

                          <div className="mt-3 flex items-center gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                onClick={() => submitRating(order.orderId, star)}
                                title={`Rate ${star} stars`}
                                className="transition hover:scale-110"
                              >
                                <Star
                                  size={27}
                                  className={
                                    savedRating >= star
                                      ? 'fill-yellow-400 text-yellow-400'
                                      : 'text-gray-300'
                                  }
                                />
                              </button>
                            ))}
                          </div>

                          {savedRating && (
                            <p className="mt-2 text-xs text-gray-500">
                              You rated this order {savedRating} out of 5 stars.
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </section>
        )}

        {/* WISHLIST */}
        {activeSection === 'wishlist' && (
          <section>
            <div className="mb-6">
              <div className="flex items-center gap-2">
                <Heart className="fill-red-500 text-red-500" />
                <h2 className="text-2xl font-black">Your Wishlist</h2>
              </div>
              <p className="mt-1 text-sm text-gray-500">
                Your favourite food items, saved for later.
              </p>
            </div>

            {wishlistItems.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-12 text-center">
                <Heart size={42} className="mx-auto mb-3 text-gray-300" />
                <h3 className="font-bold">Your wishlist is empty</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Tap the heart icon on a food item to save it here.
                </p>
                <button
                  onClick={() => setActiveSection('menu')}
                  className="mt-5 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white hover:bg-orange-600"
                >
                  Explore Menu
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {wishlistItems.map((food) => (
                  <FoodCard key={food.id} food={food} />
                ))}
              </div>
            )}
          </section>
        )}

        {/* PROFILE */}
        {activeSection === 'profile' && (
          <section className="mx-auto max-w-3xl">
            <div className="mb-6">
              <h2 className="text-2xl font-black">Student Profile</h2>
              <p className="mt-1 text-sm text-gray-500">
                Manage your personal and college details.
              </p>
            </div>

            <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
              <div className="bg-gradient-to-r from-gray-900 to-orange-600 p-8 text-white">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
                    <GraduationCap size={34} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black">
                      {profile.name || 'Student'}
                    </h3>
                    <p className="text-sm text-orange-100">
                      CanteenIQ Student Account
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-8">
                {profileMessage && (
                  <div className="mb-4 rounded-xl bg-green-50 p-3 text-sm font-semibold text-green-700">
                    {profileMessage}
                  </div>
                )}

                <div className="mb-6 flex items-center justify-between">
                  <h3 className="text-lg font-black">Personal Information</h3>

                  <button
                    onClick={() => {
                      setEditProfile(!editProfile)
                      setProfileMessage('')
                    }}
                    className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold hover:bg-gray-50"
                  >
                    {editProfile ? <X size={16} /> : <Pencil size={16} />}
                    {editProfile ? 'Cancel' : 'Edit Profile'}
                  </button>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-600">
                      <User size={15} /> Full Name
                    </label>
                    <input
                      disabled={!editProfile}
                      value={profile.name}
                      onChange={(e) =>
                        setProfile({ ...profile, name: e.target.value })
                      }
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400 disabled:bg-gray-50"
                    />
                  </div>

                  <div>
                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-600">
                      <Mail size={15} /> Email Address
                    </label>
                    <input
                      disabled={!editProfile}
                      value={profile.email}
                      onChange={(e) =>
                        setProfile({ ...profile, email: e.target.value })
                      }
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400 disabled:bg-gray-50"
                    />
                  </div>

                  <div>
                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-600">
                      <Hash size={15} /> Student ID
                    </label>
                    <input
                      disabled={!editProfile}
                      value={profile.studentId}
                      onChange={(e) =>
                        setProfile({ ...profile, studentId: e.target.value })
                      }
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400 disabled:bg-gray-50"
                    />
                  </div>

                  <div>
                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-600">
                      <GraduationCap size={15} /> Course / Branch
                    </label>
                    <input
                      disabled={!editProfile}
                      value={profile.course}
                      onChange={(e) =>
                        setProfile({ ...profile, course: e.target.value })
                      }
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400 disabled:bg-gray-50"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-600">
                      <User size={15} /> Phone Number
                    </label>
                    <input
                      disabled={!editProfile}
                      value={profile.phone}
                      onChange={(e) =>
                        setProfile({ ...profile, phone: e.target.value })
                      }
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400 disabled:bg-gray-50"
                    />
                  </div>
                </div>

                {editProfile && (
                  <button
                    onClick={saveProfile}
                    className="mt-6 flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white hover:bg-orange-600"
                  >
                    <Save size={17} />
                    Save Changes
                  </button>
                )}

                <div className="mt-8 grid grid-cols-2 gap-4 border-t pt-6">
                  <div className="rounded-xl bg-gray-50 p-4">
                    <p className="text-xs font-semibold text-gray-500">Total Orders</p>
                    <p className="mt-1 text-2xl font-black">{orderHistory.length}</p>
                  </div>
                  <div className="rounded-xl bg-gray-50 p-4">
                    <p className="text-xs font-semibold text-gray-500">Wishlist Items</p>
                    <p className="mt-1 text-2xl font-black">{wishlist.length}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* CART DRAWER */}
      {showCart && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50">
          <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b p-5">
              <div>
                <h2 className="text-xl font-black">Your Cart</h2>
                <p className="text-xs text-gray-500">
                  {cartCount} {cartCount === 1 ? 'item' : 'items'} in your cart
                </p>
              </div>

              <button
                onClick={() => setShowCart(false)}
                className="rounded-full p-2 hover:bg-gray-100"
              >
                <X size={21} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {cart.length === 0 ? (
                <div className="py-16 text-center">
                  <ShoppingCart size={45} className="mx-auto mb-3 text-gray-300" />
                  <h3 className="font-bold">Your cart is empty</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Add something delicious from the menu.
                  </p>
                  <button
                    onClick={() => {
                      setShowCart(false)
                      setActiveSection('menu')
                    }}
                    className="mt-5 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-3 rounded-2xl border border-gray-100 p-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-20 rounded-xl object-cover"
                      />

                      <div className="min-w-0 flex-1">
                        <h3 className="font-bold">{item.name}</h3>
                        <p className="mt-1 text-sm font-bold text-orange-600">
                          ₹{item.price}
                        </p>

                        <div className="mt-2 flex items-center gap-3">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="rounded-lg border p-1.5 hover:bg-gray-100"
                          >
                            <Minus size={14} />
                          </button>

                          <span className="text-sm font-bold">{item.quantity}</span>

                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="rounded-lg border p-1.5 hover:bg-gray-100"
                          >
                            <Plus size={14} />
                          </button>

                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="ml-auto text-red-500 hover:text-red-700"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t p-5">
                <div className="mb-2 flex justify-between text-sm text-gray-500">
                  <span>Subtotal</span>
                  <span>₹{cartTotal}</span>
                </div>

                <div className="mb-4 flex justify-between text-lg font-black">
                  <span>Total Amount</span>
                  <span>₹{cartTotal}</span>
                </div>

                <button
                  onClick={() => {
                    setShowCart(false)
                    setShowCheckout(true)
                  }}
                  className="w-full rounded-xl bg-orange-500 py-3.5 font-bold text-white transition hover:bg-orange-600"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CHECKOUT MODAL */}
      {showCheckout && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b p-5">
              <div>
                <h2 className="text-xl font-black">Checkout</h2>
                <p className="text-xs text-gray-500">Review your order</p>
              </div>

              <button
                onClick={() => setShowCheckout(false)}
                className="rounded-full p-2 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-5">
              <h3 className="mb-3 font-bold">Order Summary</h3>

              <div className="space-y-2">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="font-semibold">
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex justify-between border-t pt-4 text-lg font-black">
                <span>Total Payable</span>
                <span>₹{cartTotal}</span>
              </div>

              <div className="mt-6">
                <h3 className="mb-3 font-bold">Payment Method</h3>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setPaymentMethod('online')}
                    className={`rounded-xl border p-4 text-left transition ${
                      paymentMethod === 'online'
                        ? 'border-orange-500 bg-orange-50 ring-1 ring-orange-500'
                        : 'border-gray-200'
                    }`}
                  >
                    <CreditCard className="mb-2 text-orange-500" />
                    <p className="text-sm font-bold">Online Payment</p>
                    <p className="mt-1 text-xs text-gray-500">Demo mode</p>
                  </button>

                  <button
                    onClick={() => setPaymentMethod('cash')}
                    className={`rounded-xl border p-4 text-left transition ${
                      paymentMethod === 'cash'
                        ? 'border-orange-500 bg-orange-50 ring-1 ring-orange-500'
                        : 'border-gray-200'
                    }`}
                  >
                    <Banknote className="mb-2 text-green-600" />
                    <p className="text-sm font-bold">Cash at Counter</p>
                    <p className="mt-1 text-xs text-gray-500">Pay on pickup</p>
                  </button>
                </div>
              </div>

              {paymentMethod === 'online' && (
                <p className="mt-4 rounded-xl bg-yellow-50 p-3 text-xs text-yellow-800">
                  Demo payment mode: no real money will be charged.
                </p>
              )}

              <button
                onClick={placeOrder}
                disabled={cart.length === 0}
                className="mt-6 w-full rounded-xl bg-orange-500 py-4 font-bold text-white transition hover:bg-orange-600 disabled:bg-gray-300"
              >
                Confirm Order · ₹{cartTotal}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ORDER CONFIRMATION */}
      {currentOrder && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4">
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl bg-white p-6 text-center shadow-2xl">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
              <CheckCircle size={36} />
            </div>

            <h2 className="text-2xl font-black">Order Placed!</h2>
            <p className="mt-2 text-sm text-gray-500">
              Your order has been successfully received.
            </p>

            <div className="my-5 rounded-2xl bg-gray-50 p-4">
              <p className="text-xs font-semibold uppercase text-gray-500">
                Order ID
              </p>
              <p className="mt-1 text-xl font-black">{currentOrder.orderId}</p>
            </div>

            <div className="mb-5">
              <PickupQRCode order={currentOrder} size={160} />
            </div>

            <div className="mb-5 rounded-xl bg-orange-50 p-4 text-left">
              <div className="flex items-center gap-2 text-orange-700">
                <Timer size={18} />
                <p className="text-sm font-bold">Estimated preparation time</p>
              </div>
              <p className="mt-1 text-xl font-black">
                About {currentOrder.estimatedMinutes} minutes
              </p>
              <p className="mt-1 text-xs text-gray-500">
                This is an estimate and may change depending on the queue.
              </p>
            </div>

            <button
              onClick={() => {
                setCurrentOrder(null)
                setActiveSection('orders')
              }}
              className="w-full rounded-xl bg-gray-900 py-3.5 font-bold text-white hover:bg-orange-600"
            >
              Track My Order
            </button>

            <button
              onClick={() => setCurrentOrder(null)}
              className="mt-3 w-full py-2 text-sm font-semibold text-gray-500 hover:text-gray-900"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="mt-12 border-t bg-white px-4 py-7">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="font-black">
              Canteen<span className="text-orange-500">IQ</span>
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              Smart Campus Canteen Management System
            </p>
          </div>

          <p className="text-xs font-semibold text-gray-400">
            Developed by Not Ordinary Team
          </p>
        </div>
      </footer>
    </div>
  )
}
