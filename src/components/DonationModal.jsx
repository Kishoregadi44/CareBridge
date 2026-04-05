import { useState } from 'react';
import { X, ShieldCheck, Heart, Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { useNavigate } from 'react-router-dom';

const loadRazorpay = () => {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export default function DonationModal({ isOpen, onClose, ngoName = "CareBridge Campaign", caseTitle = "Emergency Relief" }) {
  const [amount, setAmount] = useState('1000');
  const [loading, setLoading] = useState(false);
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleDonate = async (e) => {
    e.preventDefault();
    if (!amount || Number(amount) < 100) return alert('Minimum donation is ₹100');
    
    setLoading(true);
    const isLoaded = await loadRazorpay();
    if (!isLoaded) {
      alert("Razorpay SDK failed to load. Check your connection.");
      setLoading(false);
      return;
    }

    const options = {
      key: "rzp_test_12345dummyKey", // Dummy key for UI flow
      amount: Number(amount) * 100, // Razorpay uses minimum currency unit (paise)
      currency: "INR",
      name: "CareBridge Platform",
      description: `Donation to ${ngoName} - ${caseTitle}`,
      image: "https://cdn-icons-png.flaticon.com/512/812/812327.png",
      handler: async function (response) {
        alert(`Payment Success! Razorpay Payment ID: ${response.razorpay_payment_id}`);
        try {
          await addDoc(collection(db, 'donations'), {
            donorId: currentUser?.uid || 'guest_donor',
            amount: Number(amount),
            ngoName,
            caseTitle,
            paymentId: response.razorpay_payment_id,
            timestamp: serverTimestamp()
          });
        } catch (error) {
          console.error("Firebase write failed:", error);
        }
        onClose();
        if (currentUser) {
          navigate('/dashboard');
        } else {
          alert("Donation saved! Create an account to track your history and claim 80G tax benefits.");
        }
      },
      prefill: {
        name: "Generous Donor",
        email: "donor@example.com",
        contact: "9999999999"
      },
      theme: {
        color: "#2563eb"
      }
    };

    const rzp1 = new window.Razorpay(options);
    rzp1.on('payment.failed', function (response) {
      alert("Payment Failed. Reason: " + response.error.description);
    });
    rzp1.open();
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="glass-card relative max-w-md w-full p-6 sm:p-8 animate-in fade-in zoom-in duration-200">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors">
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-blue-600/20 text-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <Heart className="w-6 h-6 fill-blue-500" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-1">Make a Donation</h2>
          <p className="text-sm text-slate-400">Supporting {ngoName}</p>
        </div>

        <form onSubmit={handleDonate} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-3">Select Amount</label>
            <div className="grid grid-cols-3 gap-3 mb-3">
              {['500', '1000', '5000'].map(amt => (
                <button 
                  key={amt} 
                  type="button"
                  onClick={() => setAmount(amt)}
                  className={`py-2 rounded-xl text-sm font-bold border transition-colors ${amount === amt ? 'bg-blue-600 border-blue-500 text-white' : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}`}
                >
                  ₹{amt}
                </button>
              ))}
            </div>
            
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
              <input 
                type="number" 
                min="100"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                className="input-field pl-8 font-bold text-lg" 
              />
            </div>
          </div>

          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center gap-2 text-xs text-emerald-400 font-medium">
            <ShieldCheck className="w-4 h-4" /> Secure Razorpay Checkout. 80G Tax Benefits Available.
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 text-lg disabled:opacity-70">
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : `Donate ₹${amount || 0}`}
          </button>
        </form>
      </div>
    </div>
  );
}
