//create element through js 

           //method-1
// const header1=document.createElement('h1');
// header1.innerText="hello coder army";
// header1.style.backgroundColor="Blue";
// header1.style.fontSize="32px";
// header1.style.color="white";

// const header2=document.createElement('h2');
// header2.innerText="hello coder";
// header2.style.backgroundColor="Blue";
// header2.style.fontSize="32px";
// header2.style.color="white";


// const root=document.getElementById('root');
// root.append(header1);
// root.append(header2);


//React :- Object
const React={
    //method : createElement
    createElement:function(tag,styles,children){
        
        //tag
        const element=document.createElement(tag);
        
        //styles
         for(let key in styles){
            element.style[key]=styles[key];
         }

         //children
        element.innerText=children;
        return element;

    }
}

const header1=React.createElement('h1',{backgroundColor:"blue",color:"white",fontSize:"32px"},"hello");
const header2=React.createElement('h2',{backgroundColor:"black",color:"green",fontSize:"32px"},"hello coder army");


const ReactDom ={
    render:function(element,root){
        root.append(element);
    }
}
ReactDom.render(header1,document.getElementById('root'));
ReactDom.render(header2,document.getElementById('root'));

