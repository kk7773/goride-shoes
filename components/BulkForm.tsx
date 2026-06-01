"use client"
import { useState } from "react";

export default function BulkForm() {

  const [orderData, setOrderData] = useState({
    name: "",
    email: "",
    phone: "",
    companyName: "",
    address: "",
    quantity: "",
    value: "",
    category: "",
    message: ""

  })

  const getOrderData = (event: any) => {
    event.preventDefault();
    setOrderData({ ...orderData, [event.target.name]: event.target.value })

  }


  const handleSubmit = async (e: any) => {
    e.preventDefault();

    await fetch("/api/order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(orderData),
    });
  };


  console.log(orderData)

  return (
    <section id="bulk-form" className="py-20">
      <div className="max-w-3xl mx-auto px-6">
        <div className="bg-white shadow-xl rounded-3xl p-8">
          <h2 className="text-3xl font-bold text-center mb-8 text-black">
            Request Bulk Order Quote
          </h2>

          <form className="grid gap-4" onSubmit={handleSubmit}>
            <input name="name" value={orderData.name} onChange={getOrderData}
              type="text"
              placeholder="Your Name"
              className="border p-4 rounded-xl"
            />

            <input name="email" value={orderData.email} onChange={getOrderData}
              type="email"
              placeholder="Email Address"
              className="border p-4 rounded-xl"
            />

            <input name="phone" value={orderData.phone} onChange={getOrderData}
              type="tel"
              placeholder="Phone Number"
              className="border p-4 rounded-xl"
            />

            <input name="companyName" value={orderData.companyName} onChange={getOrderData}
              type="text"
              placeholder="Company Name"
              className="border p-4 rounded-xl"
            />

            <textarea name="address" value={orderData.address} onChange={getOrderData}
              rows={2}
              placeholder="Your Address"
              className="border p-4 rounded-xl"
            />


            <select className="border p-4 rounded-xl" name="quantity" value={orderData.quantity} onChange={getOrderData}>
              <option value="">Required Quantity</option>
              <option value="30-50">30-50</option>
              <option value="50-100">50-100</option>
              <option value="100-150">100-150</option>
              <option value="150-200">150-200</option>
              <option value="200+">200+</option>
            </select>

            <select className="border p-4 rounded-xl" name="value" value={orderData.value} onChange={getOrderData}>

              <option value="">Please Select (Value of Order)</option>
              <option value="₹0 - ₹50,000">₹0 - ₹50,000</option>
              <option value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000</option>
              <option value="₹1,00,000 - ₹3,00,000">₹1,00,000 - ₹3,00,000</option>
              <option value="₹3,00,000 - ₹5,00,000">₹3,00,000 - ₹5,00,000</option>
              <option value="₹5,00,000 - ₹10,00,000">₹5,00,000 - ₹10,00,000</option>
              <option value="More than ₹10,00,000">More than ₹10,00,000</option>

            </select>

            <select className="border p-4 rounded-xl" name="category" value={orderData.category} onChange={getOrderData}>
              <option value="" >Select Category</option>
              <option value="Shoes">Shoes (Men, Women)</option>
              <option value="Accessories">Accessories (Belt, Wallet, Slides, Socks, Combo)</option>
            </select>

            <textarea name="message" value={orderData.message} onChange={getOrderData}
              rows={4}
              placeholder="Your Message"
              className="border p-4 rounded-xl"
            />

            <button className="bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-semibold">
              Submit Request
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}