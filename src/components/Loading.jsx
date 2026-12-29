import { LoaderCircle } from "lucide-react";


function Loading(){
    return(

        <div className="loading-container" role="status" aria-live="polite">
            <LoaderCircle className="spin" size={30} />

            <p>AI is generating your summary...</p>
        </div>
    )
}


export default Loading