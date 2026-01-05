import React, { useState } from 'react';
import { 
  CreditCard, 
  Download, 
  ExternalLink, 
  ShieldCheck, 
  Clock, 
  X, 
  Smartphone, 
  QrCode, 
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

const invoices = [
  { id: 'INV-2023-CS-122', date: 'Oct 15, 2023', amount: 4500, type: 'Semester 5 Tuition', status: 'Paid' },
  { id: 'INV-2023-CS-095', date: 'Jul 10, 2023', amount: 350, type: 'Lab & Resource Fee', status: 'Paid' },
  { id: 'INV-2023-CS-012', date: 'Jan 15, 2023', amount: 4500, type: 'Semester 4 Tuition', status: 'Paid' },
];

const StudentFees: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'gpay' | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setShowModal(false);
        setPaymentMethod(null);
      }, 3000);
    }, 2000);
  };

  return (
    <div className="p-8 space-y-8 animate-fade-in relative">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Financial Records</h2>
          <p className="text-slate-500 font-medium">Academic Year 2023-24</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 transition-all active:scale-95"
        >
          <CreditCard size={18} /> Make a Payment
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-50">
              <h3 className="font-bold text-slate-900">Transaction History</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-slate-400">
                    <th className="px-8 py-4 font-bold uppercase tracking-widest text-[10px]">Reference</th>
                    <th className="px-8 py-4 font-bold uppercase tracking-widest text-[10px]">Purpose</th>
                    <th className="px-8 py-4 font-bold uppercase tracking-widest text-[10px]">Amount</th>
                    <th className="px-8 py-4 font-bold uppercase tracking-widest text-[10px]">Status</th>
                    <th className="px-8 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {invoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-5">
                        <p className="font-black text-slate-900">{inv.id}</p>
                        <p className="text-[10px] text-slate-400 uppercase font-bold">{inv.date}</p>
                      </td>
                      <td className="px-8 py-5 text-slate-600 font-medium">{inv.type}</td>
                      <td className="px-8 py-5 font-black text-slate-900">${inv.amount.toLocaleString()}</td>
                      <td className="px-8 py-5">
                        <span className="bg-emerald-100 text-emerald-600 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider">
                          {inv.status}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                          <Download size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-12 bg-white/5 rounded-full -mr-12 -mt-12"></div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-md">
                <ShieldCheck size={20} className="text-emerald-400" />
              </div>
              <p className="font-bold text-sm">Account Summary</p>
            </div>
            
            <p className="text-[10px] text-slate-400 uppercase font-black tracking-[0.2em] mb-1">Total Balance Due</p>
            <h4 className="text-4xl font-black mb-8 tracking-tighter">$0.00</h4>
            
            <div className="space-y-4 pt-6 border-t border-white/10">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400 font-bold uppercase">Next Billing</span>
                <span className="font-black">Jan 15, 2024</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400 font-bold uppercase">Estimated Amount</span>
                <span className="font-black">$4,500.00</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-100 p-6 rounded-[2rem]">
            <div className="flex items-center gap-3 mb-4">
              <Clock size={18} className="text-blue-500" />
              <h4 className="font-black text-blue-900 text-sm">Automatic Reminders</h4>
            </div>
            <p className="text-xs text-blue-700 leading-relaxed font-medium">
              You are currently enrolled in automatic fee reminders. You will receive an email and notification 7 days prior to any due date.
            </p>
            <button className="mt-4 text-xs font-black text-blue-600 hover:text-blue-800 flex items-center gap-1 transition-colors uppercase tracking-widest">
              Manage Preferences <ExternalLink size={12} />
            </button>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-fade-in" 
            onClick={() => !isProcessing && setShowModal(false)}
          ></div>
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden animate-slide-in-bottom">
            {isSuccess ? (
              <div className="p-12 text-center space-y-6">
                <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
                  <CheckCircle2 size={48} />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-slate-900">Payment Successful!</h3>
                  <p className="text-slate-500 mt-2">Your transaction has been processed and your records are being updated.</p>
                </div>
                <p className="text-xs font-mono text-slate-400 uppercase tracking-widest">REF: TXN-{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
              </div>
            ) : (
              <>
                <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-black text-slate-900">Make Payment</h3>
                    <p className="text-sm text-slate-500">Secure Academic Checkout</p>
                  </div>
                  <button 
                    onClick={() => setShowModal(false)}
                    className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                  >
                    <X size={20} className="text-slate-400" />
                  </button>
                </div>

                <div className="p-8 space-y-6">
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex justify-between items-center">
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Payable Amount</p>
                      <p className="text-3xl font-black text-slate-900">$4,500.00</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-blue-600">Sem 6 Advance</p>
                      <p className="text-[10px] text-slate-400 uppercase">Academic Year 23-24</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Select Payment Method</p>
                    
                    {/* UPI Option */}
                    <button 
                      onClick={() => setPaymentMethod('upi')}
                      className={`w-full p-4 rounded-2xl border transition-all flex items-center justify-between group ${paymentMethod === 'upi' ? 'bg-blue-600 border-blue-600 shadow-lg shadow-blue-100' : 'bg-white border-slate-100 hover:border-blue-200'}`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-xl transition-colors ${paymentMethod === 'upi' ? 'bg-white/20' : 'bg-slate-100'}`}>
                          <QrCode size={20} className={paymentMethod === 'upi' ? 'text-white' : 'text-slate-600'} />
                        </div>
                        <div className="text-left">
                          <p className={`font-bold text-sm ${paymentMethod === 'upi' ? 'text-white' : 'text-slate-900'}`}>UPI Payment</p>
                          <p className={`text-[10px] ${paymentMethod === 'upi' ? 'text-blue-100' : 'text-slate-400'} font-medium`}>Pay via any UPI App (PhonePe, GPay, BHIM)</p>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${paymentMethod === 'upi' ? 'border-white bg-white' : 'border-slate-200'}`}>
                        {paymentMethod === 'upi' && <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>}
                      </div>
                    </button>

                    {/* Card Option */}
                    <button 
                      onClick={() => setPaymentMethod('card')}
                      className={`w-full p-4 rounded-2xl border transition-all flex items-center justify-between group ${paymentMethod === 'card' ? 'bg-blue-600 border-blue-600 shadow-lg shadow-blue-100' : 'bg-white border-slate-100 hover:border-blue-200'}`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-xl transition-colors ${paymentMethod === 'card' ? 'bg-white/20' : 'bg-slate-100'}`}>
                          <CreditCard size={20} className={paymentMethod === 'card' ? 'text-white' : 'text-slate-600'} />
                        </div>
                        <div className="text-left">
                          <p className={`font-bold text-sm ${paymentMethod === 'card' ? 'text-white' : 'text-slate-900'}`}>Credit / Debit Card</p>
                          <p className={`text-[10px] ${paymentMethod === 'card' ? 'text-blue-100' : 'text-slate-400'} font-medium`}>Visa, Mastercard, RuPay supported</p>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${paymentMethod === 'card' ? 'border-white bg-white' : 'border-slate-200'}`}>
                        {paymentMethod === 'card' && <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>}
                      </div>
                    </button>

                    {/* GPay Option */}
                    <button 
                      onClick={() => setPaymentMethod('gpay')}
                      className={`w-full p-4 rounded-2xl border transition-all flex items-center justify-between group ${paymentMethod === 'gpay' ? 'bg-blue-600 border-blue-600 shadow-lg shadow-blue-100' : 'bg-white border-slate-100 hover:border-blue-200'}`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-xl transition-colors ${paymentMethod === 'gpay' ? 'bg-white/20' : 'bg-slate-100'}`}>
                          <Smartphone size={20} className={paymentMethod === 'gpay' ? 'text-white' : 'text-slate-600'} />
                        </div>
                        <div className="text-left">
                          <p className={`font-bold text-sm ${paymentMethod === 'gpay' ? 'text-white' : 'text-slate-900'}`}>Google Pay / PhonePe</p>
                          <p className={`text-[10px] ${paymentMethod === 'gpay' ? 'text-blue-100' : 'text-slate-400'} font-medium`}>Fast & Secure Direct Checkout</p>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${paymentMethod === 'gpay' ? 'border-white bg-white' : 'border-slate-200'}`}>
                        {paymentMethod === 'gpay' && <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>}
                      </div>
                    </button>
                  </div>

                  {paymentMethod === 'upi' && (
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 animate-fade-in">
                      <input 
                        type="text" 
                        placeholder="Enter your UPI ID (e.g. user@okaxis)" 
                        className="w-full bg-white border border-slate-200 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                      />
                    </div>
                  )}

                  {paymentMethod === 'card' && (
                    <div className="space-y-3 animate-fade-in">
                      <input 
                        type="text" 
                        placeholder="Card Number" 
                        className="w-full bg-white border border-slate-200 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all font-mono"
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <input type="text" placeholder="MM / YY" className="w-full bg-white border border-slate-200 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all" />
                        <input type="password" placeholder="CVV" className="w-full bg-white border border-slate-200 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all" />
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-8 bg-slate-50 border-t border-slate-100">
                  <button 
                    disabled={!paymentMethod || isProcessing}
                    onClick={handlePayment}
                    className={`w-full py-4 rounded-2xl font-black text-lg shadow-xl transition-all flex items-center justify-center gap-3 ${
                      !paymentMethod || isProcessing 
                        ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                        : 'bg-slate-900 text-white hover:bg-slate-800 hover:-translate-y-1'
                    }`}
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-5 h-5 border-3 border-white/20 border-t-white rounded-full animate-spin"></div>
                        Processing Security...
                      </>
                    ) : (
                      <>
                        Confirm & Pay $4,500 <ArrowRight size={20} />
                      </>
                    )}
                  </button>
                  <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-4 flex items-center justify-center gap-2">
                    <ShieldCheck size={12} className="text-emerald-500" /> 256-Bit SSL Encrypted Secure Transaction
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentFees;