# Intek Lankan Solution - Futuristic E-Commerce Website

A cutting-edge, futuristic dark-themed e-commerce and service ordering website for Intek Lankan Solution, a design and printing services company.

## 🌟 Features

### 🔐 Authentication
- **Google OAuth** integration for customer sign-in
- **Admin authentication** with separate secure dashboard
- Session-based authentication with protected routes
- Role-based access control (customer vs. admin)

### 🏠 Homepage
- **Animated hero section** with glowing neon/holographic effects
- Featured products/services showcase
- Animated cards with smooth transitions
- Responsive design for all devices

### 🛒 Online Shop & Ordering
- Product/service catalog with category filters
- Detailed product pages with descriptions and pricing
- Shopping cart functionality
- Order form and summary page

### 🎨 Customization Section
- Browse pre-loaded design templates
- Select and preview templates
- Request customization with custom notes
- Real-time preview of selected templates

### 📦 Order Management
- **Order Confirmation**: Display order summary and payment details
- **Payment Receipt Upload**: Customer file upload with validation
- **Payment Confirmation**: Admin review and verification
- Order status tracking with timeline

### 💬 Live Messaging
- Real-time customer-admin messaging
- Message timestamps and read indicators
- Text message support
- Responsive chat interface

### 🖥️ Admin Dashboard
- **All Orders**: View and filter orders by status
- **Payment Review**: Review customer receipts and confirm payments
- **Customer Messages**: Manage all conversations
- **Template Management**: Add, edit, remove templates
- **Analytics**: Order counts, revenue summary

### 🎨 Design Style
- **Theme**: Futuristic / Cyberpunk-lite
- **Color Palette**:
  - Background: Deep black (#0A0A0F)
  - Primary Accent: Electric cyan (#00F5FF)
  - Secondary: Neon blue (#0066FF)
  - Text: Soft white (#F0F4FF)
- **Typography**: Orbitron (headings), Rajdhani, Inter (body)
- **Effects**: Glowing borders, grid overlays, shimmer effects

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | Next.js 14 with App Router |
| **Styling** | Tailwind CSS |
| **Animations** | Framer Motion |
| **State Management** | Zustand |
| **Authentication** | Firebase Auth |
| **Database** | Firebase Firestore |
| **File Storage** | Firebase Storage |
| **Real-time Chat** | Firestore Listeners |
| **Forms** | React Hook Form |
| **Validation** | Zod |
| **Icons** | Lucide React |

## 📋 Project Structure

```
intek-solution/
├── app/                        # Next.js App Router
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Home page
│   ├── login/                 # Customer login
│   ├── signup/                # Customer signup
│   ├── shop/                  # Product catalog
│   ├── customize/             # Template browser
│   ├── orders/                # Orders page
│   ├── order/[id]/            # Order details
│   ├── payment/[id]/          # Payment upload
│   ├── dashboard/             # Customer dashboard
│   ├── messages/              # Chat interface
│   ├── contact/               # Contact page
│   ├── admin/                 # Admin section
│   │   ├── page.tsx          # Admin login
│   │   ├── dashboard/        # Admin dashboard
│   │   ├── orders/           # Order management
│   │   ├── payments/         # Payment review
│   │   ├── messages/         # Admin chat
│   │   └── templates/        # Template management
│   ├── providers.tsx          # Global providers
│   └── globals.css           # Global styles
├── components/               # Reusable components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── FeaturedProducts.tsx
├── lib/                      # Utilities and services
│   └── firebase/
│       ├── config.ts        # Firebase config
│       └── FirebaseProvider.tsx
├── public/                   # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.ts
└── postcss.config.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- Firebase account with a Firestore project
- Google OAuth credentials

### Installation

1. **Clone the repository**
   ```bash
   cd d:\Documents\Indika_Aiya
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**
   - Create a `.env.local` file from `.env.local.example`
   - Add your Firebase project credentials:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   # ... other credentials
   ```

4. **Set up Firestore Database**
   - Go to Firebase Console > Firestore Database
   - Create a new Firestore database (production mode)
   - Create collections:
     - `users` - Store user profiles
     - `orders` - Store order data
     - `products` - Store product catalog
     - `templates` - Store design templates
     - `messages` - Store chat messages
     - `receipts` - Store payment receipts

5. **Configure Google OAuth**
   - In Firebase Console > Authentication > Sign-in method
   - Enable Google provider
   - Add authorized redirect URIs:
     - `http://localhost:3000/`
     - Your production domain

6. **Run development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📖 Usage

### Customer Flow
1. Sign up or login with Google
2. Browse the shop catalog
3. View product details
4. Customize designs from templates
5. Place order and upload payment receipt
6. Track order status in dashboard
7. Message admin for support

### Admin Flow
1. Login to admin panel (`/admin`)
2. View all orders and filter by status
3. Review customer payment receipts
4. Confirm or reject payments
5. Respond to customer messages
6. Manage design templates
7. View analytics

## 🔧 Development

### Build for production
```bash
npm run build
```

### Run type checking
```bash
npm run typecheck
```

### Lint code
```bash
npm run lint
```

## 🌐 Deployment

### Option 1: Firebase Hosting
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Deploy
firebase deploy
```

### Option 2: Vercel
1. Push code to GitHub
2. Import project on Vercel
3. Add environment variables
4. Deploy

## 🔐 Security Considerations

1. **Authentication**: Protect admin routes with role-based checks
2. **Database Rules**: Configure Firestore security rules
3. **File Uploads**: Validate file types and sizes
4. **Environment Variables**: Never commit sensitive keys
5. **CORS**: Configure CORS policies for API calls

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🐛 Troubleshooting

### Windows PowerShell npm Scripts Issue
On Windows PowerShell, use `cmd /c` to run npm scripts:
```bash
cmd /c npm run dev
cmd /c npm run build
```

### Firebase Connection Issues
- Verify Firebase credentials in `.env.local`
- Check internet connection
- Ensure Firestore database is created
- Check Firebase security rules

### Authentication Not Working
- Verify Google OAuth configuration
- Check redirect URIs in Firebase Console
- Clear browser cookies/cache
- Check browser console for errors

## 📞 Support

For support, contact:
- Email: support@intek.lk
- Phone: +94 70 123 4567
- Location: Colombo, Sri Lanka

## 📄 License

This project is proprietary to Intek Lankan Solution.

## 🎯 Future Enhancements

- [ ] Payment gateway integration (Stripe, PayPal)
- [ ] Email notifications
- [ ] SMS notifications
- [ ] Advanced analytics dashboard
- [ ] Subscription plans
- [ ] Bulk order management
- [ ] Invoice generation
- [ ] Multi-language support
- [ ] Mobile app (React Native)
- [ ] Video tutorials

---

**Made with ❤️ by Intek Lankan Solution**
