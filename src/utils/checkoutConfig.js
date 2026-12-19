export const PAYMENT_OPTIONS = ['UPI / GPay / PhonePe', 'Credit / Debit Card', 'Net Banking', 'Cash on Delivery'];

// Default shipping values are the ones prefilled in the original HTML.
export const DEFAULT_ADDRESS = {
  tag: 'Home',
  pincode: '600018',
  house: '42 Anna Salai',
  area: 'Teynampet, Chennai',
  landmark: '',
  name: 'Arjun Nair',
  phone: '',
  email: '',
};

export function validateAddress(a) {
  const e = {};
  if (!/^[1-9]\d{5}$/.test(a.pincode)) e.pincode = 'Enter a valid 6-digit pincode';
  if (!a.house.trim()) e.house = 'House no / building name is required';
  if (!a.area.trim()) e.area = 'Road / area is required';
  if (!a.name.trim()) e.name = 'Name is required';
  if (!/^[6-9]\d{9}$/.test(a.phone)) e.phone = 'Enter a valid 10-digit mobile number';
  if (!/^\S+@\S+\.\S+$/.test(a.email)) e.email = 'Enter a valid email address';
  return e;
}
