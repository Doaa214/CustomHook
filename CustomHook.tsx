import { useState , useEffect } from "react";

interface User{
    id:number,
    name:string
}

function useFetch(url:string) {
    const [data,setData]=useState<User[]>([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState<string|null>(null);
    
    useEffect(()=>{
        const fetchData=async ()=>{
            try{
                const response=await fetch(url);
                if(!response.ok) throw new Error("حدث خطأ في جلب البيانات")
                const result=await response.json();
                setData(result);
            }catch(err){
                if(err instanceof Error){
                    setError(err.message);
                }         
    }finally {
        setLoading(false);
      }
        }
        fetchData()
    },[url])

    return {error,loading,data};
}

export default useFetch;