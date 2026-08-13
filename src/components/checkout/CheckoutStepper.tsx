import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { OrderAddress, Order } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import confetti from 'canvas-confetti';
import { 
  CheckCircle2, 
  MapPin, 
  Truck, 
  CreditCard, 
  QrCode, 
  Coins, 
  Wallet, 
  Zap, 
  Clock, 
  ShieldCheck, 
  ArrowRight,
  Printer,
  ChevronRight,
  Plus
} from 'lucide-react';
import { motion } from 'framer-motion';

export const CheckoutStepper: React.FC = () => {
  const { 
    cart, 
    cartSubtotal, 
    appliedCoupon, 
    user, 
    placeOrder, 
    setCurrentView,
    setActiveOrderForTracking
  } = useStore();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Form states
  const [selectedAddress, setSelectedAddress] = useState<OrderAddress>(user.savedAddresses[0]);
  const [showNewAddressForm, setShowNewAddressForm] = useState(false);
  const [newAddress, setNewAddress] = useState<OrderAddress>({
    fullName: user.name,
    phone: user.phone,
    street: '',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '',
    addressType: 'Home'
  });

  const [deliveryOption, setDeliveryOption] = useState<'express' | 'standard'>('express');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod' | 'wallet'>('upi');
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  const discountAmount = appliedCoupon ? appliedCoupon.discount : 0;
  const deliveryFee = deliveryOption === 'express' && cartSubtotal < 499 ? 29 : 0;
  const tax = Math.round((cartSubtotal - discountAmount) * 0.05);
  const finalTotal = Math.max(0, cartSubtotal - discountAmount + deliveryFee + tax);

  const handleAddNewAddress = (e: React.FormEvent) => {
    e.preventDefault();
    setSelectedAddress(newAddress);
    setShowNewAddressForm(false);
  };

  const handleCompleteOrder = () => {
    const order = placeOrder(selectedAddress, deliveryOption, paymentMethod);
    setPlacedOrder(order);
    setStep(4);

    // Trigger confetti celebration
    try {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      console.log('Confetti triggered');
    }
  };

  if (cart.length === 0 && step !== 4) {
    return (
      <div className="py-20 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center text-3xl">
          🛒
        </div>
        <h2 className="text-xl font-bold text-slate-800">Your cart is currently empty</h2>
        <button
          onClick={() => setCurrentView('shop')}
          className="bg-emerald-600 text-white px-6 py-3 rounded-2xl text-xs font-bold shadow-md"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="py-10 bg-surface-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Progress Stepper Bar */}
        <div className="mb-10 bg-white p-4 rounded-3xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            
            <div className={`flex items-center gap-2 ${step >= 1 ? 'text-emerald-700 font-bold' : 'text-slate-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black ${
                step >= 1 ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-400'
              }`}>
                1
              </div>
              <span className="hidden sm:inline text-xs">Address</span>
            </div>

            <ChevronRight className="w-4 h-4 text-slate-300" />

            <div className={`flex items-center gap-2 ${step >= 2 ? 'text-emerald-700 font-bold' : 'text-slate-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black ${
                step >= 2 ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-400'
              }`}>
                2
              </div>
              <span className="hidden sm:inline text-xs">Delivery Slot</span>
            </div>

            <ChevronRight className="w-4 h-4 text-slate-300" />

            <div className={`flex items-center gap-2 ${step >= 3 ? 'text-emerald-700 font-bold' : 'text-slate-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black ${
                step >= 3 ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-400'
              }`}>
                3
              </div>
              <span className="hidden sm:inline text-xs">Payment</span>
            </div>

            <ChevronRight className="w-4 h-4 text-slate-300" />

            <div className={`flex items-center gap-2 ${step === 4 ? 'text-emerald-700 font-bold' : 'text-slate-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black ${
                step === 4 ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-400'
              }`}>
                4
              </div>
              <span className="hidden sm:inline text-xs">Confirmation</span>
            </div>

          </div>
        </div>

        {/* STEP 1: Address Selection */}
        {step === 1 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-emerald-600" /> Select Delivery Address
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {user.savedAddresses.map((addr, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedAddress(addr)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                      selectedAddress.street === addr.street
                        ? 'border-emerald-600 bg-emerald-50/50 ring-2 ring-emerald-500/20'
                        : 'border-slate-200 hover:border-slate-300 bg-slate-50/40'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-slate-900">{addr.fullName}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white border text-emerald-700">
                        {addr.addressType}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{addr.street}, {addr.city}, {addr.pincode}</p>
                    <span className="text-[11px] text-slate-400 block mt-2 font-medium">📞 {addr.phone}</span>
                  </div>
                ))}
              </div>

              {/* Add New Address Form Modal */}
              {!showNewAddressForm ? (
                <button
                  onClick={() => setShowNewAddressForm(true)}
                  className="w-full py-3 rounded-2xl border-2 border-dashed border-slate-300 text-slate-600 hover:border-emerald-600 hover:text-emerald-700 text-xs font-bold transition-colors flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" /> Deliver to a New Address
                </button>
              ) : (
                <form onSubmit={handleAddNewAddress} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                  <h4 className="text-xs font-bold text-slate-800">Add New Address Details</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Full Name"
                      required
                      value={newAddress.fullName}
                      onChange={(e) => setNewAddress({ ...newAddress, fullName: e.target.value })}
                      className="bg-white border text-xs p-2.5 rounded-xl"
                    />
                    <input
                      type="text"
                      placeholder="Phone Number"
                      required
                      value={newAddress.phone}
                      onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                      className="bg-white border text-xs p-2.5 rounded-xl"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="House No, Apartment, Street Name"
                    required
                    value={newAddress.street}
                    onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                    className="w-full bg-white border text-xs p-2.5 rounded-xl"
                  />
                  <div className="grid grid-cols-3 gap-3">
                    <input
                      type="text"
                      placeholder="City"
                      required
                      value={newAddress.city}
                      onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                      className="bg-white border text-xs p-2.5 rounded-xl"
                    />
                    <input
                      type="text"
                      placeholder="State"
                      required
                      value={newAddress.state}
                      onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                      className="bg-white border text-xs p-2.5 rounded-xl"
                    />
                    <input
                      type="text"
                      placeholder="Pincode"
                      required
                      value={newAddress.pincode}
                      onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
                      className="bg-white border text-xs p-2.5 rounded-xl"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button type="submit" className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold">
                      Save & Use
                    </button>
                    <button type="button" onClick={() => setShowNewAddressForm(false)} className="text-xs text-slate-500">
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  className="bg-emerald-600 text-white px-6 py-3 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-md hover:bg-emerald-700"
                >
                  Continue to Delivery Slot <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </motion.div>
        )}

        {/* STEP 2: Delivery Speed & Slot */}
        {step === 2 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <Truck className="w-5 h-5 text-emerald-600" /> Choose Delivery Speed
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* 15-min express */}
                <div
                  onClick={() => setDeliveryOption('express')}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                    deliveryOption === 'express'
                      ? 'border-emerald-600 bg-emerald-50/50 ring-2 ring-emerald-500/20'
                      : 'border-slate-200 bg-slate-50/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <Zap className="w-4 h-4 text-amber-500 fill-amber-400" /> 15-Minute Express Delivery
                    </span>
                    <span className="text-xs font-black text-emerald-700">
                      {cartSubtotal >= 499 ? 'FREE' : '₹29'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">Delivered within 15 minutes by rider from local dark store.</p>
                </div>

                {/* Scheduled slot */}
                <div
                  onClick={() => setDeliveryOption('standard')}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                    deliveryOption === 'standard'
                      ? 'border-emerald-600 bg-emerald-50/50 ring-2 ring-emerald-500/20'
                      : 'border-slate-200 bg-slate-50/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-slate-600" /> Scheduled Evening Slot
                    </span>
                    <span className="text-xs font-black text-emerald-700">FREE</span>
                  </div>
                  <p className="text-xs text-slate-600">Today Evening, 6:00 PM - 8:00 PM</p>
                </div>

              </div>

              <div className="pt-4 flex justify-between">
                <button onClick={() => setStep(1)} className="text-xs text-slate-500 font-bold">
                  ← Back to Address
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="bg-emerald-600 text-white px-6 py-3 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-md hover:bg-emerald-700"
                >
                  Proceed to Payment <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </motion.div>
        )}

        {/* STEP 3: Payment */}
        {step === 3 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Payment Selector */}
              <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
                <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-emerald-600" /> Select Payment Method
                </h3>

                <div className="space-y-3">
                  
                  {/* UPI */}
                  <div
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                      paymentMethod === 'upi'
                        ? 'border-emerald-600 bg-emerald-50/50 ring-2 ring-emerald-500/20'
                        : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <QrCode className="w-5 h-5 text-emerald-600" />
                      <div>
                        <span className="block text-xs font-bold text-slate-900">UPI / QR Code</span>
                        <span className="block text-[10px] text-slate-400">Google Pay, PhonePe, Paytm, BHIM</span>
                      </div>
                    </div>
                  </div>

                  {/* Card */}
                  <div
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                      paymentMethod === 'card'
                        ? 'border-emerald-600 bg-emerald-50/50 ring-2 ring-emerald-500/20'
                        : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5 text-slate-600" />
                      <div>
                        <span className="block text-xs font-bold text-slate-900">Credit / Debit Card</span>
                        <span className="block text-[10px] text-slate-400">Visa, Mastercard, RuPay</span>
                      </div>
                    </div>
                  </div>

                  {/* COD */}
                  <div
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                      paymentMethod === 'cod'
                        ? 'border-emerald-600 bg-emerald-50/50 ring-2 ring-emerald-500/20'
                        : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Coins className="w-5 h-5 text-amber-600" />
                      <div>
                        <span className="block text-xs font-bold text-slate-900">Cash / Pay on Delivery</span>
                        <span className="block text-[10px] text-slate-400">Pay via cash or UPI link at doorstep</span>
                      </div>
                    </div>
                  </div>

                </div>

                <div className="pt-4 flex justify-between">
                  <button onClick={() => setStep(2)} className="text-xs text-slate-500 font-bold">
                    ← Back to Delivery Slot
                  </button>
                  <button
                    onClick={handleCompleteOrder}
                    className="bg-emerald-600 text-white px-7 py-3.5 rounded-2xl text-xs font-extrabold shadow-lg shadow-emerald-600/30 flex items-center gap-2 hover:bg-emerald-700"
                  >
                    Pay & Place Order ({formatCurrency(finalTotal)})
                  </button>
                </div>
              </div>

              {/* Order Summary Box */}
              <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
                <h4 className="text-sm font-bold text-slate-900 border-b pb-3">Order Items ({cart.length})</h4>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {cart.map((item, i) => (
                    <div key={i} className="flex items-center justify-between text-xs">
                      <span className="truncate max-w-[160px]">{item.product.name} ({item.selectedWeight}) x{item.quantity}</span>
                      <span className="font-bold">{formatCurrency(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-3 space-y-1.5 text-xs text-slate-600">
                  <div className="flex justify-between"><span>Subtotal</span><span>{formatCurrency(cartSubtotal)}</span></div>
                  {appliedCoupon && <div className="flex justify-between text-emerald-700"><span>Coupon Discount</span><span>-{formatCurrency(discountAmount)}</span></div>}
                  <div className="flex justify-between"><span>Delivery</span><span>{deliveryFee === 0 ? 'FREE' : formatCurrency(deliveryFee)}</span></div>
                  <div className="flex justify-between font-black text-slate-900 text-sm pt-2 border-t"><span>Total</span><span className="text-emerald-700">{formatCurrency(finalTotal)}</span></div>
                </div>
              </div>

            </div>
          </motion.div>
        )}

        {/* STEP 4: Order Confirmation & Invoice */}
        {step === 4 && placedOrder && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6 text-center">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl space-y-6 max-w-xl mx-auto">
              
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Order Successfully Placed!</span>
                <h2 className="text-2xl font-black text-slate-900 mt-1">Order #{placedOrder.id}</h2>
                <p className="text-xs text-slate-500 mt-1">
                  Estimated Delivery: <strong className="text-emerald-700">{placedOrder.estimatedDelivery}</strong>
                </p>
              </div>

              {/* Delivery Address Receipt Card */}
              <div className="bg-slate-50 p-4 rounded-2xl border text-left text-xs space-y-1">
                <p className="font-bold text-slate-900">Delivering To:</p>
                <p className="text-slate-600">{placedOrder.deliveryAddress.fullName} • {placedOrder.deliveryAddress.phone}</p>
                <p className="text-slate-500">{placedOrder.deliveryAddress.street}, {placedOrder.deliveryAddress.city}</p>
              </div>

              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => {
                    setActiveOrderForTracking(placedOrder);
                    setCurrentView('dashboard');
                  }}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-2xl text-xs font-extrabold shadow-md flex items-center gap-2"
                >
                  <Truck className="w-4 h-4" /> Track Live Order
                </button>

                <button
                  onClick={() => window.print()}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-800 px-5 py-3 rounded-2xl text-xs font-bold flex items-center gap-2"
                >
                  <Printer className="w-4 h-4" /> Print Invoice
                </button>
              </div>

            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
};
