import { useAuth } from "@/store/authStore";

const API_URL = process.env.PUBLIC_API;

export async function login (email: string, password: string){
    const res = await fetch(`https://stock-opname.devkftd.my.id/api/login-sanctum`, {
        method: 'post',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password })
    })
    
    const data = await res.json();
    
    if(!res.ok){
        throw Error('Failed to Login');
    }

    return data;
}

export async function logout (){
    const token = useAuth.getState().token;
    const res = await fetch(`https://stock-opname.devkftd.my.id/api/logout-sanctum`, {
        method: 'post',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        },
    })

    if (!res.ok) {
      const errorData = await res.json();
      console.error('Logout error:', errorData);
      throw new Error('Gagal logout dari server');
    }

    useAuth.getState().logout();
}