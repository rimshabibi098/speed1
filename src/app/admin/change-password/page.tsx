import prisma from '@/lib/prisma';
import { redirect } from 'next/navigation';

export default function ChangePasswordPage() {
  /**
   * SERVER ACTION
   * This function runs strictly on the server.
   */
  async function updatePassword(formData: FormData) {
    'use server';

    const currentPassword = formData.get('currentPassword') as string;
    const newPassword = formData.get('newPassword') as string;
    const confirmPassword = formData.get('confirmPassword') as string;

    // 1. Basic Validation
    if (newPassword !== confirmPassword) {
      console.error("Passwords do not match");
      return;
    }

    try {
      // 2. Verify Admin (In a real app, get the ID from your session/auth)
      const admin = await prisma.user.findFirst({
        where: { role: 'ADMIN' } 
      });

      if (!admin || admin.password !== currentPassword) {
        console.error("Invalid current password");
        return;
      }

      // 3. Update Password in Neon DB
      await prisma.user.update({
        where: { id: admin.id },
        data: { password: newPassword },
      });

      // 4. Redirect on success
      redirect('/admin/dashboard?update=success');
    } catch (error) {
      console.error("Database error during password update:", error);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <div className="w-full max-w-md bg-white p-10 rounded-[2.5rem] shadow-2xl border border-gray-100">
        <header className="text-center mb-10">
          <h1 className="text-3xl font-black uppercase tracking-tighter italic">
            Security <span className="text-blue-600">Update</span>
          </h1>
          <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mt-2">
            Admin Authentication Protocol
          </p>
        </header>

        <form action={updatePassword} className="space-y-6">
          {/* Current Password */}
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 ml-1">
              Current Password
            </label>
            <input 
              name="currentPassword"
              type="password" 
              required
              placeholder="••••••••"
              className="w-full p-4 rounded-2xl border border-gray-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all font-medium"
            />
          </div>

          <div className="h-px bg-gray-100 my-4" />

          {/* New Password */}
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 ml-1">
              New Password
            </label>
            <input 
              name="newPassword"
              type="password" 
              required
              placeholder="••••••••"
              className="w-full p-4 rounded-2xl border border-gray-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all font-medium"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 ml-1">
              Confirm New Password
            </label>
            <input 
              name="confirmPassword"
              type="password" 
              required
              placeholder="••••••••"
              className="w-full p-4 rounded-2xl border border-gray-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all font-medium"
            />
          </div>

          {/* Submit Action */}
          <button 
            type="submit" 
            className="w-full bg-black text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-[11px] hover:bg-blue-600 transition-all active:scale-95 shadow-xl shadow-gray-200 mt-4"
          >
            Update Credentials
          </button>
        </form>

        <footer className="mt-8 text-center">
          <a href="/admin/dashboard" className="text-[10px] font-bold text-gray-400 uppercase tracking-widest hover:text-black transition-colors">
            Cancel & Return to Dashboard
          </a>
        </footer>
      </div>
    </main>
  );
}