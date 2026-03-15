import type { QRDataType } from '../utils/qrFormatters';

interface DataFormProps {
  activeTab: QRDataType;
  data: any;
  onChange: (data: any) => void;
}

export default function DataForm({ activeTab, data, onChange }: DataFormProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    const checked = (e.target as HTMLInputElement).checked;
    
    onChange({
      ...data,
      [name]: type === 'checkbox' ? (checked as boolean) : value
    });
  };

  const inputClass = "w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all";
  const labelClass = "block text-sm font-medium text-slate-700 mb-1.5";

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
      {(activeTab === 'url' || activeTab === 'text') && (
        <div>
          <label className={labelClass}>{activeTab === 'url' ? 'URL' : 'Text'}</label>
          {activeTab === 'url' ? (
            <input 
              type="url" 
              name="text" 
              value={data.text || ''} 
              onChange={handleChange}
              className={inputClass}
              placeholder="https://example.com"
            />
          ) : (
            <textarea 
              name="text" 
              value={data.text || ''} 
              onChange={handleChange}
              className={inputClass}
              placeholder="Enter your text here..."
              rows={4}
            />
          )}
        </div>
      )}

      {activeTab === 'tel' && (
        <div>
          <label className={labelClass}>Phone Number</label>
          <input 
            type="tel" 
            name="phone" 
            value={data.phone || ''} 
            onChange={handleChange}
            className={inputClass}
            placeholder="+1 234 567 8900"
          />
        </div>
      )}

      {activeTab === 'sms' && (
        <>
          <div>
            <label className={labelClass}>Phone Number</label>
            <input 
              type="tel" 
              name="phone" 
              value={data.phone || ''} 
              onChange={handleChange}
              className={inputClass}
              placeholder="+1 234 567 8900"
            />
          </div>
          <div>
            <label className={labelClass}>Message</label>
            <textarea 
              name="message" 
              value={data.message || ''} 
              onChange={handleChange}
              className={inputClass}
              placeholder="Type your message..."
              rows={3}
            />
          </div>
        </>
      )}

      {activeTab === 'email' && (
        <>
          <div>
            <label className={labelClass}>Email Address</label>
            <input 
              type="email" 
              name="email" 
              value={data.email || ''} 
              onChange={handleChange}
              className={inputClass}
              placeholder="hello@example.com"
            />
          </div>
          <div>
            <label className={labelClass}>Subject</label>
            <input 
              type="text" 
              name="subject" 
              value={data.subject || ''} 
              onChange={handleChange}
              className={inputClass}
              placeholder="Email subject"
            />
          </div>
          <div>
            <label className={labelClass}>Body</label>
            <textarea 
              name="body" 
              value={data.body || ''} 
              onChange={handleChange}
              className={inputClass}
              placeholder="Email message..."
              rows={3}
            />
          </div>
        </>
      )}

      {activeTab === 'vcard' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>First Name</label>
            <input type="text" name="firstName" value={data.firstName || ''} onChange={handleChange} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Last Name</label>
            <input type="text" name="lastName" value={data.lastName || ''} onChange={handleChange} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Phone</label>
            <input type="tel" name="phone" value={data.phone || ''} onChange={handleChange} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Email</label>
            <input type="email" name="email" value={data.email || ''} onChange={handleChange} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Company</label>
            <input type="text" name="company" value={data.company || ''} onChange={handleChange} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Job Title</label>
            <input type="text" name="title" value={data.title || ''} onChange={handleChange} className={inputClass} />
          </div>
          <div className="md:col-span-2">
            <label className={labelClass}>Website</label>
            <input type="url" name="website" value={data.website || ''} onChange={handleChange} className={inputClass} placeholder="https://" />
          </div>
        </div>
      )}

      {activeTab === 'wifi' && (
        <>
          <div>
            <label className={labelClass}>Network Name (SSID)</label>
            <input type="text" name="ssid" value={data.ssid || ''} onChange={handleChange} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Password</label>
            <input type="text" name="password" value={data.password || ''} onChange={handleChange} className={inputClass} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Encryption</label>
              <select name="encryption" value={data.encryption || 'WPA'} onChange={handleChange} className={inputClass}>
                <option value="WPA">WPA/WPA2</option>
                <option value="WEP">WEP</option>
                <option value="nopass">None</option>
              </select>
            </div>
            <div className="flex items-center pt-7">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" name="hidden" checked={data.hidden || false} onChange={handleChange} className="w-5 h-5 rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
                <span className="text-sm font-medium text-slate-700">Hidden Network</span>
              </label>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
