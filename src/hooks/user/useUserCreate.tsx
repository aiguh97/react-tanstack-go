import {useMutation} from '@tanstack/react-query'
import Api from '../../services/api'
import Cookies from 'js-cookie'

interface UserRequest{
    name:string;
    username:string;
    email:string;
    password:string;
}

export const useUserCreate=()=>{
    return useMutation({
        //mutation untuk create user
        mutationFn:async(data:UserRequest)=>{

            //get token from cookies
            const token = Cookies.get('token');

            //menggunakan service api untuk register user
            const response = await Api.post('/api/users',data,{
                headers:{
                    Authorization:`Bearer ${token}`
                }
            });

            //mengembalikan response data
            return response.data
        }
    })
}