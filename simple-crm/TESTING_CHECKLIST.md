# Testing Checklist - Simple CRM

## ✅ Prerequisites
- [ ] Node.js installed
- [ ] Firebase project created
- [ ] Firebase configuration updated in `src/services/firebase.js`
- [ ] Dependencies installed (`npm install`)

## 🔐 Authentication Testing
- [ ] User can sign up with email and password
- [ ] User can login with correct credentials
- [ ] User cannot login with incorrect credentials
- [ ] User is redirected to dashboard after successful login
- [ ] User can logout successfully
- [ ] Unauthorized users are redirected to login page

## 👥 Customer Management Testing
- [ ] User can add a new customer with all fields
- [ ] Customer list displays all added customers
- [ ] Customer search works by name
- [ ] Customer search works by email
- [ ] Customer status badges display correctly (Lead, Contacted, Converted, Lost)
- [ ] Follow-up dates display correctly in customer list

## 📝 Customer Details Testing
- [ ] Clicking "View" on customer navigates to detail page
- [ ] Customer information displays correctly
- [ ] User can edit customer information
- [ ] Customer updates save successfully
- [ ] Interaction history displays (empty initially)

## 📞 Interaction Tracking Testing
- [ ] User can add interaction notes
- [ ] Interaction types work (Call, Email, Meeting)
- [ ] Interactions display in chronological order
- [ ] Interaction timestamps display correctly

## ⏰ Follow-up Testing
- [ ] User can set follow-up dates when adding customers
- [ ] User can set follow-up dates when editing customers
- [ ] Dashboard shows upcoming follow-ups
- [ ] Follow-ups are sorted by date correctly

## 📊 Dashboard Testing
- [ ] Dashboard displays total customer count
- [ ] Dashboard displays upcoming follow-ups count
- [ ] Dashboard shows next 5 upcoming follow-ups
- [ ] Quick action buttons work correctly

## 🎨 UI/UX Testing
- [ ] Sidebar navigation works correctly
- [ ] Active page is highlighted in sidebar
- [ ] Responsive design works on different screen sizes
- [ ] Loading states display appropriately
- [ ] Error messages display correctly
- [ ] Forms validate required fields

## 🔍 Search Functionality Testing
- [ ] Search returns results for partial name matches
- [ ] Search returns results for partial email matches
- [ ] Search is case-insensitive
- [ ] Empty search shows all customers
- [ ] Search results update in real-time

## 🔄 Navigation Testing
- [ ] All routes work correctly
- [ ] Browser back/forward buttons work
- [ ] Direct URL access works for protected routes (when logged in)
- [ ] Direct URL access redirects to login (when not logged in)

## 📱 Mobile Responsiveness
- [ ] Layout works on mobile devices
- [ ] Sidebar is accessible on mobile
- [ ] Forms are usable on mobile
- [ ] Tables scroll horizontally on small screens

## 🚀 Performance Testing
- [ ] Page loads quickly
- [ ] Data fetching doesn't block UI
- [ ] Search results appear quickly
- [ ] No console errors

## 📋 Final Acceptance Criteria
- [ ] ✅ Signup & Login works
- [ ] ✅ Add customer works
- [ ] ✅ Customer list displays
- [ ] ✅ Customer details page works
- [ ] ✅ Interaction logging works
- [ ] ✅ Follow-ups visible on dashboard
- [ ] ✅ Search works
- [ ] ✅ Clean, modular code (JavaScript only)

## 🐛 Common Issues to Check
- [ ] Firebase configuration is correct
- [ ] All imports are correct
- [ ] No TypeScript files (.ts, .tsx)
- [ ] TailwindCSS classes are applied correctly
- [ ] Firebase security rules allow read/write for authenticated users
