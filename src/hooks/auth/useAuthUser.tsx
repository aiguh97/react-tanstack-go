import Cookies from "js-cookie";

//interface useer
interface User {
    id: number;
    name: string;
    username: string;
    email:string;
}

export const useAuthUser =(): User | null =>{
    //mengambil data user dari cookie
    const user = Cookies.get('user');

    // jika ada data user parse JSON dan kembalikan
    // jika tidak ada, kembalikan null
    return user ? JSON.parse(user) as User:null;
}