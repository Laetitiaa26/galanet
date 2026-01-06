import Button from "./Button"
import Icon from "./Icon"


const Search = () => {
    return (
        <div className=" bg-slate-800 h-9 w-4/12">
            < div className=" text-white text-sm flex justify-between gap-4 ml-3 mt-1">
                <Icon/>
        <input type="text" placeholder="Fouiller dans les archives des contrebandiers"/>
           <div className="bg-purple-600 mr-2">
                <Button/>
            </div>
            </div>
        </div>
    )
};

export default Search