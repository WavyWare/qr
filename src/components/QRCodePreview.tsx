import { useEffect, useRef, useState } from 'react';
import QRCodeStyling from 'qr-code-styling';
import { Download, Copy, Check } from 'lucide-react';

interface QRCodePreviewProps {
  data: string;
  options?: any;
}

export default function QRCodePreview({ data, options }: QRCodePreviewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [qrCode] = useState<QRCodeStyling>(
    new QRCodeStyling({
      width: 300,
      height: 300,
      imageOptions: {
        crossOrigin: 'anonymous',
        margin: 10,
      },
      ...options,
      data: data
    })
  );

  useEffect(() => {
    if (ref.current) {
      qrCode.append(ref.current);
    }
  }, [qrCode, ref]);

  useEffect(() => {
    if (!qrCode) return;
    qrCode.update({
      data: data,
      ...options
    });
  }, [qrCode, data, options]);

  const [copied, setCopied] = useState(false);

  const handleDownload = () => {
    if (!qrCode) return;
    qrCode.download({
      extension: 'png',
      name: 'qr-code'
    });
  };

  const handleCopy = async () => {
    if (!qrCode) return;
    try {
      const blob = await qrCode.getRawData('png');
      if (blob) {
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob as Blob })
        ]);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div 
        ref={ref} 
        className="w-[300px] h-[300px] bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center overflow-hidden mb-6"
      />
      <div className="flex gap-3 w-full">
        <button 
          onClick={handleCopy}
          className="flex-1 py-3.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold flex items-center justify-center gap-2 rounded-xl transition-all shadow-sm active:scale-[0.98]"
        >
          {copied ? <Check size={20} className="text-green-500" /> : <Copy size={20} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
        <button 
          onClick={handleDownload}
          className="flex-1 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold flex items-center justify-center gap-2 rounded-xl transition-all shadow-lg active:scale-[0.98]"
        >
          <Download size={20} />
          Download
        </button>
      </div>
    </div>
  );
}
