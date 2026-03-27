'use client';

import { useState } from 'react';

export default function PasswordForm({ username }: { username: string }) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function handlePasswordChange(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');
    setMessage('');

    const formData = new FormData(e.currentTarget);
    const currentPassword = formData.get('currentPassword');
    const newPassword = formData.get('newPassword');
    const confirmPassword = formData.get('confirmPassword');

    // 1. Basic Client-side Validation
    if (newPassword !== confirmPassword) {
      setStatus('error');
      setMessage('New passwords do not match.');
      return;
    }

    try {
      const response = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username,
          currentPassword,
          newPassword,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        setStatus('success');
        setMessage('Security credentials updated successfully.');
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus('error');
        setMessage(result.error || 'Failed to update password.');
      }
    } catch (err) {
      setStatus('error');
      setMessage('Network error. Please try again.');
    }
  }

  return (
    <div className="max-w-2xl bg-white rounded-[3rem] border border-gray-100 p-12 shadow-sm">
      <header className="mb-10">
        <h2 className="text-2xl font-black uppercase tracking-tighter italic text-black">
          Security <span className="text-blue-600">Terminal</span>
        </h2>
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-2">
          Update Administrative Access for <span className="text-black">{username}</span>
        </p>
      </header>

      <form onSubmit={handlePasswordChange} className="space-y-8">
        {/* Current Password */}
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Current Password</label>
          <input 
            name="currentPassword" 
            type="password" 
            required 
            className="w-full bg-gray-50 p-5 rounded-2xl border-2 border-transparent focus:border-blue-600 focus:bg-white transition-all outline-none font-bold" 
          />
        </div>

        {/* New Password Group */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">New Password</label>
            <input 
              name="newPassword" 
              type="password" 
              required 
              className="w-full bg-gray-50 p-5 rounded-2xl border-2 border-transparent focus:border-blue-600 focus:bg-white transition-all outline-none font-bold" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Confirm New</label>
            <input 
              name="confirmPassword" 
              type="password" 
              required 
              className="w-full bg-gray-50 p-5 rounded-2xl border-2 border-transparent focus:border-blue-600 focus:bg-white transition-all outline-none font-bold" 
            />
          </div>
        </div>

        {/* Feedback Message */}
        {message && (
          <div className={`p-4 rounded-xl text-[10px] font-black uppercase tracking-widest text-center ${
            status === 'success' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
          }`}>
            {message}
          </div>
        )}

        {/* Submit Button */}
        <button 
          type="submit" 
          disabled={status === 'loading'}
          className="w-full bg-black text-white py-6 rounded-2xl font-black uppercase tracking-[0.3em] text-xs hover:bg-blue-600 transition-all active:scale-95 disabled:bg-gray-200 shadow-xl shadow-gray-100"
        >
          {status === 'loading' ? 'Encrypting...' : 'Update Credentials'}
        </button>
      </form>
    </div>
  );
}