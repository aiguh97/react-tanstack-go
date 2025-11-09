import { useMutation } from "@tanstack/react-query";
import Api from "../../services/api";


//interfac LoginRequest
interface LoginRequest {
    username: string;
    password: string;
}

export const useLogin = () =>{
    return useMutation({

        //mutatuon untuk login
        mutationFn: async(data:LoginRequest) => {

            //menggunakan service api untuk login
            const response = await Api.post('/api/login',data);

            //mengembalikan response data
            return response.data;
        }
    })
}