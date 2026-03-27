import { redirect } from 'next/navigation';
import prisma from '@/lib/prisma';

export default function AdminLoginPage() {
  async function handleLogin(formData: FormData) {
    'use server';
    
    // 1. Form se data nikalen (Aapke schema mein 'email' hai)
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    // 2. Prisma mein 'user' model use karein (admin nahi)
    const admin = await prisma.user.findUnique({
      where: { email: email }
    });

    // 3. Password check (Production mein hamesha bcrypt use karein)
    if (admin && admin.password === password) {
      redirect('/admin/dashboard');
    } else {
      // Server-side console par dikhayega
      console.log("Invalid Credentials");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <form action={handleLogin} className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        <h1 className="text-2xl font-bold mb-6 text-center">Admin Access</h1>
        
        <div className="space-y-4">
          <input 
            name="email" // 'username' ko 'email' kar diya taake schema se match kare
            type="email" 
            placeholder="Admin Email" 
            className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none text-black"
            required
          />
          <input 
            name="password"
            type="password" 
            placeholder="Password" 
            className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none text-black"
            required
          />
          <button 
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition-all"
          >
            Login to Dashboard
          </button>
        </div>
      </form>
    </div>
  );
}