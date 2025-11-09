import { useQuery } from "@tanstack/react-query";
import Api from "../../services/api";
import Cookies from "js-cookie";

//interface user
export interface User{
    id:number;
    name:string;
    username:string;
    email:string;
}

//hook useUserById dengan parameter id dan return type User
export const useUserById=(id:number)=>{
    return useQuery<User,Error>({
        //query key disesuaikan dengan ID user
        queryKey:['user',id],

        //query function
        queryFn:async()=>{
            //get token from cookies
            const token = Cookies.get('token');

            //get user By Id from api
            const response = await Api.get(`/api/users/${id}`,{
                headers:{
                    Authorization:`Bearer ${token}`
                }
            });

            //return data
            return response.data.data as User;
        }
    })
}