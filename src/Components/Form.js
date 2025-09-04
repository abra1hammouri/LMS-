import { useState } from "react";
import "../Styles/Contact.css";
export default function MyForm(){
const [formInputs,setFormInputs]=useState({
    name:"",email:"",subject:"",msg:""});
    function handleCheackBoxChanged(event){
   setFormInputs({...formInputs,isStudent: event.target.checked});
    }
return(
    <div className="container py-5">
      <h3 className="text-center mb-4  form-title">Send your message.</h3>

    <form className="mx-auto" onSubmit={(event) =>{event.preventDefault(); }}>
      <div className="row mb-3">
        <div className="col-md-6 mb-3">
          <label className="form-label fw-bold ">Name</label>
          <input 
            type="text"
            className="form-control  border-0"
            value={formInputs.name}
            onChange={(event) => 
                {setFormInputs({...formInputs,name: event.target.value});
            }}
          />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label fw-bold ">Your Email</label>
          <input 
            type="email"
            className="form-control border-0"
            value={formInputs.email}
            onChange={(event) => 
                {setFormInputs({...formInputs,email: event.target.value});
            }}
          />
        </div>
      </div>
      
      <div className="mb-3">
        <label className="form-label fw-bold ">Your Subject</label>
        <input 
          type="text"
          className="form-control  border-0"
          value={formInputs.subject}
          onChange={(event) => 
              {setFormInputs({...formInputs,subject: event.target.value});
          }}
        />
      </div>
      
      <div className="mb-4">
        <label className="form-label fw-bold ">Your Message</label>
        <textarea 
          className="form-control  border-0"
          rows="5"
          value={formInputs.msg}
          onChange={(event) => 
              {setFormInputs({...formInputs,msg: event.target.value});
          }}
        />
      </div>
      
      <div className="text-center">
        <button className="btn btn px-4 py-3 rounded-pill fw-bold">Send Message</button>
      </div>
    </form>
    </div>

    );
}