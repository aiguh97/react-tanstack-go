import { useContext } from "react";

//import js-cookie
import Cookies from "js-cookie";

//import hooks useNavigate dari react-router
import { useNavigate } from "react-router";

//import context
import { AuthContext } from "../../context/AuthContext";

//custom hook usLogout
export const useLogout = ():(() => void)=>{
    //Ambil setIsAuthenticated dari context
    const authContext = useContext(AuthContext);

    //Gunakan null assrtion karena kita yakin use context akan selalu tersedia
    const {setIsAuthenticated} = authContext!;

    //instalasi navigate
    const navigate= useNavigate();

    //Fungsi logout
    const logout = (): void=>{

        //Hapus token dan user dari cookie
        Cookies.remove("token");
        Cookies.remove("user");

        //ubah status authentikasi menjadi false
        setIsAuthenticated(false)

        //arahkan ke halaman login
        navigate("/login");
    };

    return logout;
}