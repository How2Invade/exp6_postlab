const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

/* FORM */
const formSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String
});
const Form = mongoose.model("Form", formSchema);

app.get("/form", async (req, res) => {
  try {
    const data = await Form.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Server Error" });
  }
});

app.post("/form", async (req,res)=>{
  try {
    if(!req.body.name || !req.body.email || !req.body.phone){
      return res.status(400).json({ error: "All fields required" });
    }
    const data = new Form(req.body);
    await data.save();
    res.status(201).json(data);
  } catch(err){
    res.status(500).json({ error: "Server Error" });
  }
});

app.put("/form/:id", async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    if(!name || !email || !phone){
      return res.status(400).json({ error: "All fields required" });
    }
    const data = await Form.findByIdAndUpdate(req.params.id, { name, email, phone }, { new: true });
    res.json(data);
  } catch(err){
    res.status(500).json({ error: "Server Error" });
  }
});

app.delete("/form/:id", async (req, res) => {
  try {
    await Form.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch(err){
    res.status(500).json({ error: "Server Error" });
  }
});

/* FOOD */
const foodSchema = new mongoose.Schema({
  item: String,
  price: Number
});
const Food = mongoose.model("Food", foodSchema);

// Initialize with 4 fixed items
const initializeFood = async () => {
  try {
    await Food.deleteMany({});
    const fixedItems = [
      { item: "Pizza", price: 250 },
      { item: "Burger", price: 150 },
      { item: "Pasta", price: 200 },
      { item: "Sandwich", price: 100 }
    ];
    await Food.insertMany(fixedItems);
    console.log("✓ Initialized with 4 food items");
  } catch (err) {
    console.error("Error initializing food items:", err);
  }
};

app.get("/food", async (req, res) => {
  try {
    const data = await Food.find();
    res.json(data);
  } catch (err) {
    res.status(500).send("Error");
  }
});

app.post("/food", async (req,res)=>{
  try {
    if(!req.body.item || !req.body.price){
      return res.send("All fields required");
    }
    const data = new Food(req.body);
    await data.save();
    res.send("Order Saved");
  } catch(err){
    res.send("Error");
  }
});

/* ORDERS (Experiment 3) */
const orderSchema = new mongoose.Schema({
  items: Array,
  total: Number,
  createdAt: { type: Date, default: Date.now }
});
const Order = mongoose.model("Order", orderSchema);

app.post("/order", async (req, res) => {
  try {
    if (!req.body.items || req.body.items.length === 0) {
      return res.status(400).json({ error: "Cart cannot be empty" });
    }
    if (req.body.total === undefined) {
      return res.status(400).json({ error: "Total is required" });
    }
    const order = new Order({ items: req.body.items, total: req.body.total });
    await order.save();
    res.status(201).json({ message: "Order Placed Successfully", order });
  } catch (err) {
    res.status(500).json({ error: "Server Error" });
  }
});

// Connect to MongoDB THEN initialize data
mongoose.connect("mongodb://127.0.0.1:27017/postlabDB")
.then(()=>{
  console.log("✓ PostLab DB Connected");
  initializeFood();
})
.catch(err => {
  console.error("✗ DB Connection Error:", err);
});

app.listen(3001, ()=>console.log("✓ Server running on port 3001"));
