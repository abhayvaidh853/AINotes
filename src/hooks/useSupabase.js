import { useMemo } from "react";
import { useSession } from "@clerk/react";
import { createClerkSupabaseClient } from "../lib/supabse";

function useSupabse(){

    const {session} = useSession()

    const supabase = useMemo(() => {
        if (!session) return null
    },[session])
    
    return supabase
}


export default useSupabse