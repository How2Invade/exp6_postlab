# Full-Stack Setup Guide

## Changes Made

### 1. Backend (server_postlab.js)
- ✅ Changed port from 5000 → **3001**
- ✅ Express + Mongoose + CORS already configured
- ✅ API endpoints working:
  - `GET /food` - Fetch all food items from MongoDB
  - `POST /food` - Add new food item to MongoDB

### 2. Frontend (React)
- ✅ **Home.js**: Now fetches data from backend using `fetch()` inside `useEffect()`
- ✅ **FoodItem.js**: Updated to use MongoDB field names (`item` instead of `name`, `quantity` as price)
- ✅ **Cart.js**: Updated to use MongoDB field names (`item`, `quantity`, `_id`)
- ✅ **cartSlice.js**: Updated to use MongoDB's `_id` instead of `id`

## How to Run

### Step 1: Start MongoDB
```bash
mongod
# Make sure MongoDB is running on default port 27017
```

### Step 2: Start Backend Server
```bash
cd /Users/meet/Desktop/Postlab_6
node server_postlab.js
# Output: "Server running on port 3001"
```

### Step 3: Start React Frontend
```bash
cd /Users/meet/Desktop/Postlab_6/fsd3react
npm start
# Runs on http://localhost:3000
```

## Data Flow

### Reading Data (GET):
1. **User opens app** → React loads Home.js
2. **useEffect runs** → Calls `fetch("http://localhost:3001/food")`
3. **Backend receives request** → Queries MongoDB for all Food items
4. **Frontend renders** → Shows food items from MongoDB in FoodList

### Adding Data (POST):
1. **User clicks "Add to Cart"** → Redux stores item locally
2. **User clicks "Checkout"** → Cart is cleared (in future, can send POST to save order)

## Test the Connection

### Test GET endpoint (in terminal):
```bash
curl http://localhost:3001/food
```
Expected response: `[]` (empty array, or list of food items if data exists)

### Test POST endpoint (add a food item):
```bash
curl -X POST http://localhost:3001/food \
  -H "Content-Type: application/json" \
  -d '{"item": "Pizza", "quantity": 250}'
```
Expected response: `"Order Saved"`

### Verify in MongoDB (in mongo shell):
```bash
use postlabDB
db.foods.find()
```

## Expected Results

✅ **GET /food** → Returns array of items from MongoDB
✅ **Home page loads** → Shows food items fetched from backend
✅ **Add to Cart works** → Items appear in cart with correct names/prices
✅ **Checkout works** → Cart clears and navigates to success page
✅ **No CORS errors** → Backend CORS is enabled

## If You Get "Failed to fetch":

1. Check backend is running on port 3001
2. Check MongoDB is running
3. Check browser console for exact error
4. Verify CORS is enabled in server_postlab.js (it is)
