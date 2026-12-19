const TAGS = ['Home', 'Work', 'Friends & Family', 'Other'];

const FIELDS = [
  { key: 'pincode', placeholder: 'Pincode*', inputMode: 'numeric', maxLength: 6 },
  { key: 'house', placeholder: 'House no, Building name*' },
  { key: 'area', placeholder: 'Road name, Area, Locality*' },
  { key: 'landmark', placeholder: 'Landmark (optional)' },
  { key: 'name', placeholder: 'Name*', autoComplete: 'name' },
  { key: 'phone', placeholder: 'Mobile number*', inputMode: 'numeric', maxLength: 10, autoComplete: 'tel' },
  { key: 'email', placeholder: 'Email*', type: 'email', autoComplete: 'email' },
];

export default function AddressForm({ address, errors, onChange }) {
  return (
    <div className="lg:col-span-7 space-y-4">
      <div>
        <p className="text-[11px] font-semibold text-navy mb-2">Save as*</p>
        <div className="flex items-center gap-2 flex-wrap">
          {TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => onChange('tag', tag)}
              className={`px-4 py-1.5 rounded-full text-xs border transition ${address.tag === tag ? 'bg-navy text-white border-navy' : 'bg-white text-charcoal border-line'}`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
      {FIELDS.map(({ key, placeholder, ...rest }) => (
        <div key={key}>
          <input
            type="text"
            value={address[key]}
            onChange={(e) => onChange(key, e.target.value)}
            placeholder={placeholder}
            aria-label={placeholder}
            aria-invalid={!!errors[key]}
            className={`w-full px-4 py-3 bg-white border rounded-lg text-xs focus:border-navy focus:outline-none ${errors[key] ? 'border-red-400' : 'border-line'}`}
            {...rest}
          />
          {errors[key] && <p className="text-[11px] text-red-600 mt-1">{errors[key]}</p>}
        </div>
      ))}
    </div>
  );
}
