
const express = require("express");

const app = express();

app.use(express.json());
app.use(express.static("frontend"));

// Store orders temporarily
let orders = [];
let orderCount = 1000;

// Task 1: Canteen Billing
app.post("/bill", (req, res) => {

    const { studentName, quantities } = req.body;

    if (!studentName || !studentName.trim() || !quantities) {
        return res.status(400).json({
            message: "Student name and quantities are required"
        });
    }

    const menu = {
        "Veg biryani": 120,
        "Masala dosa": 60,
        "Tea": 15
    };

    let subtotal = 0;
    let billItems = [];

    for (let item in menu) {

        const qty = quantities[item] ?? 0;

        if (!Number.isInteger(qty) || qty < 0) {
            return res.status(400).json({
                message: "Invalid quantity for " + item
            });
        }

        if (qty > 0) {

            const amount = menu[item] * qty;

            subtotal += amount;

            billItems.push({
                item: item,
                quantity: qty,
                price: menu[item],
                amount: amount
            });
        }
    }

    const gst = Number((subtotal * 0.05).toFixed(2));
    const total = Number((subtotal + gst).toFixed(2));

    const order = {
        orderId: "ORD-" + (++orderCount),
        studentName,
        items: billItems,
        subtotal,
        gst,
        total
    };

    orders.push(order);

    res.status(201).json({
        message: "Order saved successfully",
        bill: order
    });

});


// View all orders
app.get("/orders", (req, res) => {
    res.json(orders);
});


// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
