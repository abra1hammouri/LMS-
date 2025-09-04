import "../Styles/HeadSection.css"; 

export default function HeadSection({ title, textsuccess, textmuted}) {
  return (
    <div className="headsection d-flex flex-column justify-content-center align-items-center text-center">
        <h1 className="title1 display-4  ">{title}</h1>
         <div className="bg-white px-4 py-2 rounded shadow-sm mt-3">
        <span className="success">{textsuccess}</span>
        <span className="muted"> / {textmuted}</span>
          </div>
      </div>
  );
}



