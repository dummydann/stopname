import { useAuth } from "@/store/authStore";

const API_URL = process.env.PUBLIC_API;

export async function createOrder (items: any[]){
    console.log(items);
    
    const token = useAuth.getState().token;

    const res = await fetch(`https://stock-opname.devkftd.my.id/api/klad-mm`, {
        method: 'post',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(items)
    })
    
    const data = await res.json();
    
    
    if(!res.ok){
        throw Error('Failed to Store Klad');
    }

    return data;
}