import "../Styles/button.css"

export default function Button({title, className}){
    return(
        <div className="d-flex gap-2 ">
           <button className={`btn0 ${className}`}> 
             {title}
           </button>
        </div>
    );
}

export function Button2({title}){
    return(
        <button className="btn0 explore-btn"><a>{title}<i className="fa fa-arrow-right"></i></a></button>
        
    );
}
