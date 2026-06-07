# 🚀 Intek Lankan Solution - Complete Setup Guide

This guide will walk you through setting up the Intek Lankan Solution e-commerce platform.

## Prerequisites

- **Node.js**: Version 18 or higher
- **npm** or **yarn**: Comes with Node.js
- **Firebase Account**: Free tier is sufficient (https://firebase.google.com)
- **Git** (optional, for version control)

## Step 1: Install Dependencies

### On Windows:
```powershell
# Run Command Prompt as Administrator
cd d:\Documents\Indika_Aiya
npm install
```

### On Mac/Linux:
```bash
cd ~/Documents/Indika_Aiya
npm install
```

The installation will take 5-10 minutes.

## Step 2: Firebase Configuration

### 2.1 Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Create a project"
3. Name it: `intek-solution`
4. Disable Google Analytics (optional)
5. Click "Create project"

### 2.2 Get Firebase Credentials
1. In Firebase Console, go to **Project Settings** (gear icon)
2. Scroll to "Your apps" section
3. Click "Web" to create a web app
4. Fill in app name: `Intek Web App`
5. Copy the Firebase configuration

### 2.3 Set Up Environment Variables
1. Copy `.env.local.example` to `.env.local`:
   ```bash
   cp .env.local.example .env.local
   ```

2. Edit `.env.local` and paste your Firebase credentials:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

### 2.4 Enable Authentication
1. In Firebase Console, go to **Authentication**
2. Click "Get started"
3. Click "Sign-in method"
4. Enable **Google**:
   - Click the toggle to enable
   - Add your support email
   - Accept terms
   - Click "Save"
5. Go to **Settings** and add authorized domains:
   - `localhost:3000` (for development)
   - Your production domain

### 2.5 Create Firestore Database
1. Go to **Firestore Database**
2. Click "Create database"
3. Choose **Production mode**
4. Select location: **Asia-Southeast1 (Singapore)** (closest to Sri Lanka)
5. Click "Create"

### 2.6 Set Up Firestore Collections
Create these collections and documents:

#### **Collection: `users`**
Document example:
```json
{
  "uid": "user123",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+94 70 123 4567",
  "createdAt": "2024-01-15T10:30:00Z",
  "role": "customer",
  "isAdmin": false
}
```

#### **Collection: `orders`**
Document example:
```json
{
  "orderId": "ORD-001",
  "customerId": "user123",
  "productId": "prod1",
  "productName": "Baby Birthday Design-1",
  "amount": 2500,
  "status": "Pending",
  "paymentStatus": "Awaiting Payment",
  "createdAt": "2024-01-15T10:30:00Z",
  "customization": {
    "name": "John",
    "colors": "#00F5FF",
    "notes": "Make it colorful"
  }
}
```

#### **Collection: `products`**
Document example:
```json
{
  "id": "prod1",
  "name": "Baby Birthday Design-1",
  "category": "Graphic Design",
  "price": 2500,
  "description": "Beautiful baby birthday design",
  "image": "https://example.com/image.jpg",
  "details": ["High-resolution", "Editable"],
  "rating": 4.8,
  "reviews": 24
}
```

#### **Collection: `templates`**
Document example:
```json
{
  "id": "template1",
  "name": "Baby Birthday Design-1",
  "category": "Birthday",
  "price": 2500,
  "image": "https://example.com/template.jpg",
  "description": "Colorful birthday design"
}
```

#### **Collection: `messages`**
Document example:
```json
{
  "id": "msg1",
  "conversationId": "conv123",
  "sender": "customer",
  "senderName": "John Doe",
  "text": "Hello! I have a question...",
  "timestamp": "2024-01-15T10:30:00Z",
  "read": true
}
```

#### **Collection: `receipts`**
Document example:
```json
{
  "id": "rec1",
  "orderId": "ORD-001",
  "customerId": "user123",
  "fileName": "receipt.jpg",
  "fileUrl": "gs://bucket/receipts/...",
  "uploadedAt": "2024-01-15T10:30:00Z",
  "status": "Pending",
  "notes": "Transferred from account XYZ"
}
```

### 2.7 Set Up Firebase Storage
1. Go to **Storage**
2. Click "Get started"
3. Choose **Production mode**
4. Select location: **Asia-Southeast1 (Singapore)**
5. Click "Done"

### 2.8 Configure Security Rules

#### Firestore Rules
Go to **Firestore** > **Rules** and update:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow users to read/write their own data
    match /users/{uid} {
      allow read, write: if request.auth.uid == uid;
    }

    // Allow authenticated users to read products
    match /products/{document=**} {
      allow read: if request.auth != null;
      allow write: if request.auth.token.admin == true;
    }

    // Allow users to read/write their orders
    match /orders/{orderId} {
      allow read, write: if request.auth.uid == resource.data.customerId || request.auth.token.admin == true;
    }

    // Allow users to read/write their messages
    match /messages/{messageId} {
      allow read, write: if request.auth != null;
    }

    // Allow admins to manage templates
    match /templates/{templateId} {
      allow read: if request.auth != null;
      allow write: if request.auth.token.admin == true;
    }

    // Allow users to upload receipts
    match /receipts/{receiptId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

#### Storage Rules
Go to **Storage** > **Rules** and update:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Allow authenticated users to upload receipts
    match /receipts/{uid}/{allPaths=**} {
      allow write: if request.auth.uid == uid && request.resource.size < 5 * 1024 * 1024;
      allow read: if request.auth.uid == uid || request.auth.token.admin == true;
    }

    // Allow public read access to images
    match /images/{allPaths=**} {
      allow read: if true;
    }
  }
}
```

## Step 3: Create Admin User

You need to manually create an admin user in Firebase:

1. Go to **Authentication**
2. Click "Add user"
3. Enter admin email and password
4. After creation, click the user and copy the UID

5. Go to **Firestore** > **Collection: users**
6. Create a new document with:
   - Document ID: (use the UID from step 4)
   - Data:
   ```json
   {
     "uid": "admin_uid",
     "name": "Admin",
     "email": "admin@intek.lk",
     "role": "admin",
     "isAdmin": true,
     "createdAt": "2024-01-15T10:30:00Z"
   }
   ```

7. Also in Firebase Auth, set a custom claim for admin:
   - Use Firebase Admin SDK or Cloud Functions to set:
   ```json
   { "admin": true }
   ```

## Step 4: Run Development Server

### On Windows:
```bash
npm run dev
```

### On Mac/Linux:
```bash
npm run dev
```

The server will start at `http://localhost:3000`

## Step 5: Test the Application

1. **Customer Flow**:
   - Go to `http://localhost:3000`
   - Click "Sign In"
   - Sign up with Google or email
   - Browse shop and customize designs

2. **Admin Flow**:
   - Go to `http://localhost:3000/admin`
   - Login with admin credentials
   - Access admin dashboard

## Step 6: Prepare for Production

### 6.1 Build Project
```bash
npm run build
```

### 6.2 Deploy to Firebase Hosting

1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

2. Login to Firebase:
   ```bash
   firebase login
   ```

3. Initialize Firebase project:
   ```bash
   firebase init
   ```

4. Deploy:
   ```bash
   firebase deploy
   ```

### 6.3 Alternative: Deploy to Vercel

1. Push code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Add environment variables
6. Click "Deploy"

## Troubleshooting

### Issue: "Module not found" errors
**Solution**: Delete `node_modules` and `.next`, then run `npm install` again

### Issue: Firebase connection fails
**Solution**:
- Verify `.env.local` has correct credentials
- Check internet connection
- Ensure Firestore database is enabled

### Issue: Google Sign-In not working
**Solution**:
- Check authorized domains in Firebase Auth settings
- Clear browser cookies
- Verify Google OAuth credentials

### Issue: Windows PowerShell execution policy error
**Solution**: Use Command Prompt instead or run:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## Database Backup

Regularly backup your Firestore data:

1. Go to **Firestore** > **Backups**
2. Click "Create Schedule"
3. Choose backup frequency
4. Select location to store backups

## Monitoring

Monitor your application:

1. **Firebase Console** > **Realtime Database** > Usage
2. Check **Storage** usage
3. Monitor **Authentication** logs

## Support

For issues:
- Check Firebase Console error logs
- Review browser console for client-side errors
- Check Network tab for API errors

## Next Steps

After setup:
1. Customize colors and branding in `tailwind.config.ts`
2. Add your actual product images
3. Configure payment gateway (Stripe, PayPal)
4. Set up email notifications
5. Add SSL certificate for HTTPS

---

**Setup complete! Your Intek Solution platform is ready to go! 🎉**
