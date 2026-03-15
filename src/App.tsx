import { useState, useMemo } from 'react';
import { Link, Type, Phone, MessageSquare, Mail, User, Wifi, Palette, Layers, QrCode } from 'lucide-react';
import QRCodePreview from './components/QRCodePreview';
import DataForm from './components/DataForm';
import StyleForm from './components/StyleForm';
import type { QRDataType } from './utils/qrFormatters';
import { formatQRData } from './utils/qrFormatters';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

const TABS: { id: QRDataType; label: string; icon: React.ReactNode }[] = [
  { id: 'url', label: 'URL', icon: <Link size={18} /> },
  { id: 'text', label: 'Text', icon: <Type size={18} /> },
  { id: 'tel', label: 'Phone', icon: <Phone size={18} /> },
  { id: 'sms', label: 'SMS', icon: <MessageSquare size={18} /> },
  { id: 'email', label: 'Email', icon: <Mail size={18} /> },
  { id: 'vcard', label: 'vCard', icon: <User size={18} /> },
  { id: 'wifi', label: 'Wi-Fi', icon: <Wifi size={18} /> },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<QRDataType>('url');
  const [qrData, setQrData] = useState<any>({ text: 'https://example.com' });
  const [qrOptions, setQrOptions] = useState<any>({
    dotsOptions: { type: 'rounded', color: '#000000' },
    backgroundOptions: { color: '#ffffff' },
    cornersSquareOptions: { type: 'extra-rounded', color: '#000000' },
    cornersDotOptions: { type: 'dot', color: '#000000' },
    imageOptions: { crossOrigin: 'anonymous', margin: 10 }
  });

  const formattedData = useMemo(() => formatQRData(activeTab, qrData), [activeTab, qrData]);

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col xl:flex-row gap-6 max-w-[1400px] mx-auto">
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col gap-6">
        <header className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 md:p-8">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-primary-100 text-primary-600 flex items-center justify-center">
              <QrCode size={24} strokeWidth={2.5} />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
              QR Creator
            </h1>
          </div>
          <p className="text-slate-500 font-medium">Create beautiful, custom QR codes instantly.</p>
        </header>

        <main className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden flex-1">
          <div className="border-b border-slate-100 overflow-x-auto custom-scrollbar">
            <div className="flex p-2 min-w-max">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all",
                    activeTab === tab.id 
                      ? "bg-primary-50 text-primary-700 shadow-sm" 
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                  )}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6 md:p-8">
            <div className="mb-10">
              <div className="flex items-center gap-2 mb-6">
                <Layers className="text-primary-500" size={20} />
                <h2 className="text-xl font-bold text-slate-800">Content</h2>
              </div>
              <DataForm activeTab={activeTab} data={qrData} onChange={setQrData} />
            </div>

            <div className="pt-8 border-t border-slate-100">
               <div className="flex items-center gap-2 mb-6">
                <Palette className="text-primary-500" size={20} />
                <h2 className="text-xl font-bold text-slate-800">Design & Colors</h2>
              </div>
              <StyleForm options={qrOptions} onChange={setQrOptions} />
            </div>
          </div>
        </main>
      </div>

      {/* Preview Sidebar */}
      <aside className="w-full xl:w-[400px] shrink-0">
        <div className="bg-white rounded-3xl shadow-xl shadow-primary-900/5 border border-primary-100 p-8 sticky top-8">
          <h2 className="text-xl font-bold text-slate-800 mb-8 text-center">Live Preview</h2>
          <QRCodePreview data={formattedData || 'https://example.com'} options={qrOptions} />
        </div>
      </aside>
    </div>
  );
}
