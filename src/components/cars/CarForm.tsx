'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface CarFormProps {
  initialData?: any; // Pass existing car data for "Edit Mode"
  isEdit?: boolean;
}

export default function CarForm({ initialData, isEdit = false }: CarFormProps) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    // Ensure price is a number for Prisma
    const payload = {
      ...data,
      price: Number(data.price),
    };

    const url = isEdit ? `/api/cars/${initialData.id}` : '/api/cars';
    const method = isEdit ? 'PATCH' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        router.push('/admin/inventory');
        router.refresh();
      }
    } catch (error) {
      console.error('Submission failed:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white rounded-[4rem] border border-gray-100 p-12 md:p-20 shadow-sm max-w-5xl mx-auto">
      <header className="mb-16">
        <h2 className="text-4xl font-black uppercase tracking-tighter italic text-black">
          Vehicle <span className="text-blue-600">Manifest</span>
        </h2>
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mt-4">
          {isEdit ? 'Update Technical Specifications' : 'Register New Inventory Unit'}
        </p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-12">
        {/* Core Identity Section */}
        <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Model Name</label>
            <input 
              name="name" 
              defaultValue={initialData?.name} 
              required 
              placeholder="e.g. Aventador SVJ"
              className="w-full bg-gray-50 p-6 rounded-3xl border-2 border-transparent focus:border-blue-600 focus:bg-white transition-all outline-none font-bold text-lg" 
            />
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Manufacturer</label>
            <input 
              name="brand" 
              defaultValue={initialData?.brand} 
              required 
              placeholder="e.g. Lamborghini"
              className="w-full bg-gray-50 p-6 rounded-3xl border-2 border-transparent focus:border-blue-600 focus:bg-white transition-all outline-none font-bold text-lg" 
            />
          </div>
        </div>

        {/* Pricing & Classification */}
        <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Price (USD)</label>
            <input 
              name="price" 
              type="number" 
              defaultValue={initialData?.price} 
              required 
              className="w-full bg-gray-50 p-6 rounded-3xl border-2 border-transparent focus:border-blue-600 focus:bg-white transition-all outline-none font-black text-2xl italic" 
            />
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Category</label>
            <select 
              name="category" 
              defaultValue={initialData?.category || 'Exotic'}
              className="w-full bg-gray-50 p-6 rounded-3xl border-2 border-transparent focus:border-blue-600 focus:bg-white transition-all outline-none font-bold text-lg appearance-none"
            >
              <option>Exotic</option>
              <option>Luxury</option>
              <option>SUV</option>
              <option>Classic</option>
            </select>
          </div>
        </div>

        {/* Media / Image URL */}
        <div className="space-y-3">
          <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Hero Image URL</label>
          <input 
            name="image" 
            defaultValue={initialData?.image} 
            placeholder="https://cloud-storage.com/car-image.jpg"
            className="w-full bg-gray-50 p-6 rounded-3xl border-2 border-transparent focus:border-blue-600 focus:bg-white transition-all outline-none font-medium" 
          />
        </div>

        {/* Actions */}
        <div className="pt-10 flex flex-col md:flex-row gap-6">
          <button 
            type="submit" 
            disabled={loading}
            className="flex-grow bg-black text-white py-7 rounded-3xl font-black uppercase tracking-[0.4em] text-xs hover:bg-blue-600 transition-all active:scale-95 disabled:bg-gray-200 shadow-2xl shadow-gray-200"
          >
            {loading ? 'Processing Data...' : isEdit ? 'Update Vehicle' : 'Commit to Inventory'}
          </button>
          
          <button 
            type="button"
            onClick={() => router.back()}
            className="px-12 py-7 rounded-3xl font-black uppercase tracking-widest text-[10px] border-2 border-gray-100 hover:bg-gray-50 transition-all"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}