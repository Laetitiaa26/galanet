
import Search  from "./Search"
import { Logo } from "./Logo"
import Buttonn from "./Buttonn"






const HeaderNav = () => {
    return (
        <div className=" bg-slate-900 flex justify-center  items-center gap-14 h-20"> 
        <Logo/>
        <Search/>
         <div className="flex items-center gap-4">
            <Buttonn link text="Etablir la liaison" href="/"/>
            <div className="border-amber-50 rounded-xs">
            <Buttonn link text="Vider sa soute" href="/" />
            </div>
       </div>
        </div>
    
    )
};

export default HeaderNav