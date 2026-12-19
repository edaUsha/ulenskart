import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Navigate } from 'react-router-dom';
import AddressForm from '../components/checkout/AddressForm';
import PaymentMethods from '../components/checkout/PaymentMethods';
import OrderConfirmation from '../components/checkout/OrderConfirmation';
import BillDetails from '../components/cart/BillDetails';
import { DEFAULT_ADDRESS, PAYMENT_OPTIONS, validateAddress } from '../utils/checkoutConfig';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

export default function Checkout() {
  const { cart, count, totals, couponApplied, clear } = useCart();
  const { user } = useAuth();
  const { showToast } = useApp();
  const [step, setStep] = useState('address'); // address | payment | summary
  const [address, setAddress] = useState(() => ({
    ...DEFAULT_ADDRESS,
    email: user?.contact?.includes('@') ? user.contact : '',
    phone: user?.contact && !user.contact.includes('@') ? user.contact : '',
  }));
  const [errors, setErrors] = useState({});
  const [payment, setPayment] = useState(PAYMENT_OPTIONS[0]);
  const [order, setOrder] = useState(null);

  if (!cart.length && !order) return <Navigate to="/cart" replace />;

  const changeField = (key, val) => {
    setAddress((a) => ({ ...a, [key]: key === 'pincode' || key === 'phone' ? val.replace(/\D/g, '') : val }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const saveAddress = () => {
    const e = validateAddress(address);
    setErrors(e);
    if (Object.keys(e).length) return showToast('Please fix the highlighted fields');
    setStep('payment');
  };
  const placeOrder = () => {
    setOrder({ id: 'LK-' + Math.floor(100000 + Math.random() * 900000), totals, itemCount: count, address, payment });
    clear();
    setStep('summary');
    showToast('Order placed!');
  };

  const crumb = (key, label) => <span className={step === key ? 'font-bold text-navy' : 'text-charcoal'}>{label}</span>;
  const Sep = () => <ChevronRight className="w-3.5 h-3.5" />;

  return (
    <div className="flex-1 bg-[#F8F9FB]">
      <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-8 py-8">
        <div className="flex items-center gap-2 sm:gap-4 text-xs text-muted mb-8 overflow-x-auto whitespace-nowrap">
          <span className="text-charcoal">Login/Signup</span><Sep />
          {crumb('address', 'Shipping Address')}<Sep />
          {crumb('payment', 'Payment')}<Sep />
          {crumb('summary', 'Summary')}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {step === 'address' && (
            <>
              <AddressForm address={address} errors={errors} onChange={changeField} />
              <div className="lg:col-span-5">
                <BillDetails totals={totals} variant="checkout" couponApplied={couponApplied}>
                  <button onClick={saveAddress} className="w-full py-3.5 bg-navy text-white rounded-lg text-xs font-semibold hover:opacity-90 transition">Save Address &amp; Proceed</button>
                </BillDetails>
              </div>
            </>
          )}
          {step === 'payment' && (
            <>
              <PaymentMethods method={payment} onChange={setPayment} payable={totals.payable} onPay={placeOrder} />
              <div className="lg:col-span-5">
                <BillDetails totals={totals} variant="checkout" couponApplied={couponApplied}>
                  <button onClick={() => setStep('address')} className="w-full py-3 border border-navy text-navy rounded-lg text-xs font-semibold hover:bg-white transition">Edit Address</button>
                </BillDetails>
              </div>
            </>
          )}
          {step === 'summary' && order && <OrderConfirmation order={order} />}
        </div>
      </div>
    </div>
  );
}
