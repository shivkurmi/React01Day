const React={
  createElement:function (tag,styles,con) {

    const element=document.createElement(tag);
    for(let key in styles)
     element.style[key]=styles[key];
     
    if(typeof con === Object)
    {
   for(let val of con)
    element.append(val)
    }
    else
    element.textContent=con;
    return element;
  },
  

}


const ReactDOM={
  render:function(parent,child){
    parent.append(child);

  }
}

const root=document.getElementById("root");

const h1=React.createElement("h1",{backgroundColor:"blue",fontSize:"30px",color:"red"},"This is my first  react code which is writing in  vs code editor");


const h2=React.createElement("h2",{color:"green",fontSize:"20px"},"Hello guy how are you")
ReactDOM.render(root,h1);
ReactDOM.render(root,h2);


const li1=React.createElement("li",{color:aqua},"HTML");
const li2=React.createElement("li",{color:aqua},"CSS");
const li3=React.createElement("li",{color:aqua},"JS");
const li4=React.createElement("li",{color:aqua},"React");

const ul=React.createElement("ul",{backgroundColor:"yellow"},[li1,li2,li3,li4]);
ReactDOM.render(root,ul);