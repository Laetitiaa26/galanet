import type { ReactNode } from "react"

interface Props {
    link? : boolean,
    text? : string,
    icon? : ReactNode,
    href? : string
}

const Buttonn = ({ text, href} : Props) => {
    return(
        <>
            
               
        <a href={href} className='bg-slate-900 text-slate-200 flex items-center gap-4 px-6 py-3 border-amber-50 w-fit'>
            {text}
        </a>
        
            
        </>
    )
};

export default Buttonn