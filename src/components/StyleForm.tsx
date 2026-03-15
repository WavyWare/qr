import { Upload } from 'lucide-react';

interface StyleFormProps {
  options: any;
  onChange: (options: any) => void;
}

export default function StyleForm({ options, onChange }: StyleFormProps) {
  const updateDots = (updates: any) => {
    onChange({ ...options, dotsOptions: { ...options.dotsOptions, ...updates } });
  };
  
  const updateBackground = (updates: any) => {
    onChange({ ...options, backgroundOptions: { ...options.backgroundOptions, ...updates } });
  };

  const updateCorners = (updates: any) => {
    onChange({ ...options, cornersSquareOptions: { ...options.cornersSquareOptions, ...updates } });
    onChange({ ...options, cornersDotOptions: { ...options.cornersDotOptions, ...updates } }); // Usually sync dot options too for a cohesive look
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        onChange({ ...options, image: event.target?.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const labelClass = "block text-sm font-medium text-slate-700 mb-2";
  const selectClass = "w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none";

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-300">
      <div className="space-y-4">
        <div>
          <label className={labelClass}>QR Code Color</label>
          <div className="flex gap-3">
            <input 
              type="color" 
              value={options.dotsOptions?.color || '#000000'}
              onChange={(e) => updateDots({ color: e.target.value })}
              className="h-10 w-20 rounded cursor-pointer border-0 p-0"
            />
            <input 
              type="text" 
              value={options.dotsOptions?.color || '#000000'}
              onChange={(e) => updateDots({ color: e.target.value })}
              className="flex-1 px-3 border border-slate-200 rounded-lg"
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Background Color</label>
          <div className="flex gap-3">
            <input 
              type="color" 
              value={options.backgroundOptions?.color || '#ffffff'}
              onChange={(e) => updateBackground({ color: e.target.value })}
              className="h-10 w-20 rounded cursor-pointer border-0 p-0"
            />
            <input 
              type="text" 
              value={options.backgroundOptions?.color || '#ffffff'}
              onChange={(e) => updateBackground({ color: e.target.value })}
              className="flex-1 px-3 border border-slate-200 rounded-lg"
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className={labelClass}>Pattern Style</label>
          <select 
            value={options.dotsOptions?.type || 'rounded'}
            onChange={(e) => updateDots({ type: e.target.value })}
            className={selectClass}
          >
            <option value="square">Square</option>
            <option value="dots">Dots</option>
            <option value="rounded">Rounded</option>
            <option value="extra-rounded">Extra Rounded</option>
            <option value="classy">Classy</option>
            <option value="classy-rounded">Classy Rounded</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>Corner Style</label>
          <select 
            value={options.cornersSquareOptions?.type || 'extra-rounded'}
            onChange={(e) => updateCorners({ type: e.target.value })}
            className={selectClass}
          >
            <option value="square">Square</option>
            <option value="dot">Dot</option>
            <option value="extra-rounded">Extra Rounded</option>
          </select>
        </div>
      </div>

      <div className="md:col-span-2 mt-2 border-t border-slate-100 pt-6">
        <label className={labelClass}>Center Logo (Optional)</label>
        <div className="flex items-center justify-center w-full">
          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-slate-200 border-dashed rounded-xl cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <Upload className="w-8 h-8 mb-3 text-slate-400" />
              <p className="mb-2 text-sm text-slate-500"><span className="font-semibold">Click to upload</span> or drag and drop</p>
              <p className="text-xs text-slate-400">SVG, PNG, JPG or GIF</p>
            </div>
            <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
          </label>
        </div>
        {options.image && (
          <div className="mt-4 flex flex-col items-center">
             <div className="flex items-center justify-between w-full max-w-xs p-2 border border-slate-200 rounded-lg bg-white">
               <div className="flex items-center gap-3">
                 <img src={options.image} alt="Logo preview" className="w-8 h-8 object-contain bg-slate-50 rounded" />
                 <span className="text-sm text-slate-600 truncate max-w-[150px]">Logo Attached</span>
               </div>
               <button 
                  onClick={() => onChange({ ...options, image: undefined })} 
                  className="text-xs text-red-500 hover:text-red-700 font-medium px-2 py-1"
                >
                  Remove
                </button>
             </div>
          </div>
        )}
      </div>
    </div>
  );
}
