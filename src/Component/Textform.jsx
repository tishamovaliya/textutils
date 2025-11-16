import React,{useState} from 'react'

export default function Textform(props) {
    const HandleUpcase = () => {
       let newText = text.toUpperCase();
       setText(newText);
    }

     const HandleLcase = () => {
       let newText = text.toLowerCase();
       setText(newText); 
    }

    const HandleExtraSpace = () => {
        setText(text.trim().replace(/\s+/g, " "));
    }

    const Handleclear = () => {
        setText("");
    }

    const HandleReverce = () => {
        let newText = text.split("").reverse().join("");
        setText(newText);
    }

    const HandleTitlecase = () => {
        let newText = text
        .toLowerCase()
        .trim()
        .split(/\s+/)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
    setText(newText);
};

    const Handlecopy = () => {
        navigator.clipboard.writeText(text);
    }

    const HandleAlttext = () => {
        let newText = text.toLowerCase().trim().replace(/\s+/g , "-");
        setText(newText);
    }

    const HandleOnchange = (event) => {
        setText(event.target.value);
    }

    const [text,setText] = useState("");
    return (
    <>
    <div className='container'>
        <h1 className='text-center my-1 mx-1'>{props.heading}</h1>
        <div className="mb-3">
            <textarea className="form-control" placeholder="Write something here!"value={text} onChange={HandleOnchange} 
            id="mybox" rows="10" style={{backgroundColor: props.mode === "dark" ? "grey": "white"
            , color: props.mode === "dark" ? "white": "dark"}}>
            </textarea>
        </div>
        <button className="btn btn-primary mx-1 my-1" onClick={HandleUpcase}>
            Convert to Upercase
        </button>
        <button className="btn btn-primary mx-1 my-1" onClick={HandleLcase}>
            Convert to Lowercase
        </button>
        <button className="btn btn-primary mx-1 my-1" onClick={HandleExtraSpace}>
            Remove Extra Space
        </button>
        <button className="btn btn-primary mx-1 my-1" onClick={HandleReverce}>
            Reverce Text
        </button>
        <button className="btn btn-primary mx-1 my-1" onClick={HandleTitlecase}>
            Convert to Titlecase
        </button>
        <button className="btn btn-primary mx-1 my-1" onClick={HandleAlttext}>
            Add (-)
        </button>
        <button className="btn btn-primary mx-1 my-1" onClick={Handlecopy}>
            Copy Text
        </button>
        <button className="btn btn-danger mx-1 my-1" onClick={Handleclear}>
            Clear
        </button>
    </div>
    <div className="container my-2">
        <h1>Your text summary</h1>
        <p className='fs-4'>{text.length === 0 ? 0 : text.trim().split(/\s+/).length } Words  {text.length} Character</p>
        <p className='fs-4'>{text.length === 0 ? 0 : 0.008 * text.split(" ").length} Minutes read</p>
        <h2>Preview</h2>
        <p className='fs-5'>{text.length>0 ? text : "Enter something to preview!"}</p>
    </div>
    </>
  )
}
