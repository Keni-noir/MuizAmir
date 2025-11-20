"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCartStore } from "@/store/cart-store";
import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { items, addItem, removeItem, clearCart } = useCartStore();
  const [submitted, setSubmitted] = useState(false);
  const router = useRouter();

  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // Generate WhatsApp message with image URLs
  const whatsappMessage = useMemo(() => {
    if (items.length === 0) return "Hello, I want to place an order!";
    let msg = "Hello, I want to order:\n\n";
    items.forEach((item) => {
      msg += `• ${item.name} x ${item.quantity} = ₦${item.price * item.quantity}\n`;
      msg += `  Image: ${item.imageURL}\n`;
    });
    msg += `\nTotal: ₦${total}`;
    return encodeURIComponent(msg);
  }, [items, total]);

  const whatsappNumber = "2349012345678";

  const handleWhatsAppCheckout = () => {
    if (items.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    // Open WhatsApp in a new tab
    window.open(`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`, "_blank");

    // Clear cart and mark submitted
    clearCart();
    setSubmitted(true);

    // Redirect to home page after short delay
    setTimeout(() => {
      router.push("/");
    }, 500); // 0.5s delay
  };

  if (items.length === 0 && !submitted) {
    return (
      <div className="container mx-auto py-24 text-center">
        <h2 className="text-3xl font-bold text-[#ff8c00]">Your Cart is Empty</h2>
        <p className="text-gray-300 mt-2">Add items to continue.</p>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="container mx-auto py-24 text-center">
        <h2 className="text-3xl font-bold text-[#ff8c00]">Order Submitted ✨</h2>
        <p className="text-gray-300 mt-3">
          Your order has been sent via WhatsApp. You’ll receive a confirmation shortly.
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-16 px-4">
      <h1 className="text-4xl font-extrabold text-center mb-12 text-[#ff8c00]">
        Checkout
      </h1>

      <div className="grid md:grid-cols-2 gap-12">
        {/* ORDER SUMMARY */}
        <div className="space-y-8">
          <Card className="shadow-xl border-none">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-[#0a1a2f]">
                Order Summary
              </CardTitle>
            </CardHeader>

            <CardContent>
              <ul className="space-y-4">
                {items.map((item) => (
                  <li key={item.id} className="border-b pb-3">
                    <div className="flex justify-between font-medium">
                      <span>{item.name}</span>
                      <span>₦{item.price * item.quantity}</span>
                    </div>

                    <div className="flex items-center gap-3 mt-2">
                      <Button
                        variant="outline"
                        onClick={() => removeItem(item.id)}
                      >
                        -
                      </Button>

                      <span className="text-lg font-semibold">{item.quantity}</span>

                      <Button
                        variant="outline"
                        onClick={() => addItem({ ...item, quantity: 1 })}
                      >
                        +
                      </Button>
                    </div>

                    {/* Show product image URL */}
                    <p className="text-sm text-gray-500 mt-1">Image: {item.imageURL}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-4 text-xl font-bold">
                Total: <span className="text-[#ff8c00]">₦{total}</span>
              </div>

              <Button
                onClick={handleWhatsAppCheckout}
                className="mt-6 w-full bg-[#25D366] hover:bg-[#1ebe57] text-white font-bold"
              >
                Checkout via WhatsApp
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* PAYMENT INFO */}
        <Card className="bg-[#0a1a2f] text-white border-none shadow-xl">
          <CardHeader>
            <CardTitle className="text-2xl">Payment Information</CardTitle>
          </CardHeader>

          <CardContent className="space-y-3 text-gray-200">
            <p><strong>Bank Name:</strong> Zenith Bank</p>
            <p><strong>Account Name:</strong> Mizzaminu Ventures</p>
            <p><strong>Account Number:</strong> 1234567890</p>
            <p className="text-sm text-gray-400">
              Make payment and then click the WhatsApp button to place your order.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
