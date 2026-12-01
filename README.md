# FixFlow - Device Repair Management App

Group Project - 5 Members

## Demo Accounts
- Customer: demo@fixflow.com / 123456
- Manager: manager@fixflow.com / 123456

## Kaise Chalaye?
Backend - Terminal 1:
npm install express cors
node server.js
-> http://localhost:3000

Frontend - Terminal 2:
npm install
npm install react-router-dom
npm start
-> http://localhost:3000 (React 3000 ya 3001)

## Saare Routes - 1 Jagah Par

### Student 1 - Manager / Lead
/ - Onboarding 1
/onboarding-2 - Onboarding 2
/onboarding-3 - Onboarding 3
/login - Login
/dashboard - Customer Dashboard

### Student 2 - Developer A - Repair
/new-repair - New Repair Request
/track - Track Request
/requests/:id - Request Details
/help - Help / FAQ

### Student 3 - Developer B - Devices
/devices - My Devices
/devices/new - Add Device
/devices/:id - Device Details
/devices/:id/edit - Edit Device
/history - Repair History

### Student 4 - Developer C - Profile + Manager
/profile - My Profile
/settings - Settings + Logout
/manager - Manager Dashboard
/manager/requests - Manage Requests
/manager/requests/:id - Manager Request Details

## APIs
POST /api/requests - Naya request, 201 + ID
GET /api/requests/:id - Ek request, galat ID par 404
GET /api/requests?customerId=... - List
POST /api/devices - Naya device
GET /api/devices - List
PUT /api/devices/:id - Edit device
GET /api/profile - Profile
PUT /api/profile - Profile update
PATCH /api/requests/:id/status - Status change

## Status Flow
Submitted -> Received -> Inspection -> In Repair -> Ready -> Completed

## Done Rules
- Khali form submit NA ho
- Galat ID par 404 aaye
- Status update Manager se karne par Customer ke Track page par bhi dikhe
- Double click se duplicate request NA bane