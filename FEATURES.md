# Intek Lankan Solution - Feature Documentation

## 🏠 Home Page (`/`)

### Features
- **Animated Hero Section**: Glowing neon effects with animated background elements
- **Featured Products**: Showcase of 6 popular products/services
- **Call-to-Action**: "Start Shopping" and "Explore Templates" buttons
- **Stats Section**: Displays fast delivery, custom designs, and experience

### Components
- `Navbar.tsx` - Navigation with auth status
- `Footer.tsx` - Footer with social links and contact
- `FeaturedProducts.tsx` - Product showcase component

## 🛒 Shop Page (`/shop`)

### Features
- **Product Catalog**: Grid view of all products
- **Category Filtering**: Filter by product category
- **Product Cards**: Show product image, name, price, and quick actions
- **Mobile Responsive**: Touch-friendly on mobile devices

### Categories
- Graphic Design
- Printing Service
- Social Media

### Actions
- View product details
- Add to cart (UI ready)
- Save to wishlist (UI ready)

## 🛍️ Product Detail Page (`/shop/[id]`)

### Features
- **Product Image**: High-quality product image with zoom
- **Product Information**: Name, category, rating, reviews
- **Price Display**: Clear pricing in LKR currency
- **Features List**: What's included with the product
- **Quantity Selector**: Increase/decrease quantity
- **Action Buttons**: Order Now, Add to Cart
- **Support Information**: Delivery time and chat support

### User Experience
- Requires authentication to order
- Shows login prompt if not authenticated
- Displays shipping and support details

## 🎨 Customize Page (`/customize`)

### Features
- **Template Browser**: Grid of all available design templates
- **Template Selection**: Click to select a template
- **Customization Form**: After selection, customize the design
- **Preview**: Shows selected template
- **Custom Fields**:
  - Name/Business Name
  - Primary Color (color picker)
  - Additional Text
  - Custom Requirements/Notes
- **Request Button**: Submit customization request

### Flow
1. Browse templates
2. Click to select a template
3. See preview
4. Fill in customization details
5. Click "Request This Design"
6. Order saved to customer dashboard

## 🔐 Authentication

### Login Page (`/login`)
- **Email/Password Login**: Standard email and password
- **Google Sign-In**: OAuth2 integration with Google
- **Error Handling**: Clear error messages
- **Redirect**: After login, redirects to dashboard

### Sign-Up Page (`/signup`)
- **Full Registration**: Name, email, phone, password
- **Google Sign-Up**: Register with Google
- **Validation**: Form validation with Zod
- **User Profile**: Creates user profile in Firestore

### Protected Routes
Routes that require authentication:
- `/dashboard`
- `/orders`
- `/messages`
- `/payment/[id]`
- `/admin/*`

## 📦 Order Management

### Order Flow
1. **Place Order**: From shop or customize page
2. **Order Confirmation**: Admin reviews and approves
3. **Payment Upload**: Customer uploads payment receipt
4. **Payment Verification**: Admin verifies and confirms
5. **Completion**: Order marked as complete

### Order Status
- **Pending**: Order awaiting admin approval
- **Confirmed**: Admin approved, awaiting payment
- **Payment Received**: Payment receipt uploaded
- **Payment Confirmed**: Admin verified payment
- **Completed**: Order fulfilled and delivered

### Order Detail Page (`/order/[id]`)
- **Order Information**: Order ID, product, customer, status
- **Order Timeline**: Visual timeline of order progress
- **Bank Details**: Display for payment transfer
- **Payment Upload**: Link to upload receipt
- **Admin Receipt Download**: After payment confirmation

## 💳 Payment Flow

### Payment Upload Page (`/payment/[id]`)
- **File Upload**: Drag-drop or click to upload
- **Supported Formats**: JPG, PNG, PDF
- **Max Size**: 5MB file limit
- **Notes**: Optional notes about the transfer
- **Verification**: Admin reviews the receipt
- **Confirmation**: Admin uploads their confirmation receipt

### Payment Status
- **Awaiting Payment**: Customer needs to upload receipt
- **Receipt Received**: Admin reviewing the receipt
- **Confirmed**: Payment verified and approved

## 👤 Customer Dashboard (`/dashboard`)

### Tabs
1. **My Orders**:
   - List of all orders
   - Order status and payment status
   - Quick actions: View Details, Upload Receipt

2. **Messages**:
   - Quick link to chat
   - View all conversations

3. **Settings**:
   - View account information
   - Contact support link
   - (Edit functionality for future)

### Features
- **Order Summary**: View all past and current orders
- **Status Tracking**: Real-time order status updates
- **Quick Actions**: Direct links to common tasks
- **Account Information**: Display user email and name

## 💬 Messages Page (`/messages`)

### Features
- **Chat Interface**: Real-time messaging with support team
- **Message History**: View past conversations
- **Timestamps**: When each message was sent
- **Sender Info**: Know who sent the message
- **Read Indicators**: See which messages have been read
- **File Attachment UI**: Button to attach files (UI ready)

### Chat Features
- **Auto-scroll**: Automatically scrolls to latest message
- **Message Input**: Text input for composing messages
- **Send Button**: Quick send with Enter or button click
- **Typing Indicator**: (UI ready for implementation)
- **Emoji Support**: Button for emoji selection (UI ready)

## 👨‍💼 Admin Dashboard (`/admin/dashboard`)

### Sections

#### **Overview**
- **Statistics Cards**: Total orders, revenue, messages, templates
- **Recent Orders**: Latest 3 orders with quick view
- **Pending Payments**: Receipts awaiting review
- **Unread Messages**: Latest customer messages

#### **All Orders** (`/admin/orders`)
- **Order Table**: List of all orders with details
- **Filter by Status**: Pending, Confirmed, Completed
- **Export Data**: Download orders as CSV
- **Quick Actions**: View order details, take action

#### **Payment Review** (`/admin/payments`)
- **Pending Receipts**: List of receipts awaiting approval
- **Receipt Preview**: View uploaded receipt image/PDF
- **Actions**: Confirm Payment or Reject
- **Upload Confirmation**: Admin can upload their receipt

#### **Messages** (`/admin/messages`)
- **Conversation List**: All customer conversations
- **Chat Interface**: Reply to customer messages
- **Unread Count**: See which conversations have new messages
- **Message History**: View full conversation

#### **Template Management** (`/admin/templates`)
- **Template Gallery**: Grid of all templates
- **Add Template**: Form to add new template
- **Edit Template**: Update template details
- **Delete Template**: Remove templates
- **Preview**: View template details

## 📞 Contact Page (`/contact`)

### Sections
- **Contact Information**: Email, phone, location
- **Contact Form**: Send message to support
- **Social Links**: Facebook, Instagram, LinkedIn
- **Google Maps**: (Placeholder for implementation)

### Form Fields
- Name
- Email
- Subject
- Message

## 🎨 Design System

### Colors
- **Background**: `#0A0A0F` (Dark Black)
- **Navy**: `#0F0F1F`
- **Primary Cyan**: `#00F5FF`
- **Secondary Blue**: `#0066FF`
- **Text**: `#F0F4FF` (Soft White)
- **Gray Dark**: `#1A1A2E`

### Typography
- **Headings**: Orbitron (futuristic)
- **UI Text**: Rajdhani (tech-forward)
- **Body**: Inter (readable)

### Effects
- **Glow**: `box-shadow: 0 0 20px rgba(0, 245, 255, 0.5)`
- **Grid Background**: Subtle cyan grid overlay
- **Animations**: Smooth fade-ins, hover glows, slide transitions
- **Shimmer**: Holographic shimmer effect on cards

### Components
- `btn-primary`: Cyan button with glow
- `btn-secondary`: Outlined cyan button
- `card-glow`: Glass-effect card with glow border
- `glass-effect`: Frosted glass effect with backdrop blur

## 🔧 API & Database

### Collections Structure

**Users**: 
```
{
  uid: string
  name: string
  email: string
  phone: string
  role: 'customer' | 'admin'
  isAdmin: boolean
  createdAt: timestamp
}
```

**Orders**:
```
{
  orderId: string
  customerId: string
  productId: string
  productName: string
  amount: number
  status: 'Pending' | 'Confirmed' | 'Completed'
  paymentStatus: 'Awaiting Payment' | 'Confirmed'
  customization: object
  createdAt: timestamp
}
```

**Messages**:
```
{
  id: string
  conversationId: string
  sender: 'customer' | 'admin'
  text: string
  timestamp: timestamp
  read: boolean
}
```

## 🚀 Performance Features

- **Code Splitting**: Auto-split per route
- **Image Optimization**: Next.js automatic image optimization
- **Lazy Loading**: Components load on demand
- **Animations**: GPU-accelerated with Framer Motion
- **Responsive**: Mobile-first design

## ♿ Accessibility

- **Semantic HTML**: Proper heading hierarchy
- **ARIA Labels**: For screen readers
- **Keyboard Navigation**: All interactive elements keyboard-accessible
- **Color Contrast**: WCAG AA compliant

## 🔒 Security Features

- **Authentication**: Firebase Auth with OAuth
- **Authorization**: Role-based access control
- **Protected Routes**: Admin routes require auth
- **File Validation**: Server-side validation for uploads
- **XSS Protection**: React's built-in XSS protection
- **CSRF Protection**: SameSite cookies

---

For more information, see [README.md](README.md) and [SETUP_GUIDE.md](SETUP_GUIDE.md)
