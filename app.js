const element=React.createElement("h1",{id:"first" ,className:"xyz", style:{background:"red",fontsize:"32px",color:"Black"}},"Hello coder army");
const element1=React.createElement("h1",{id:"second" ,className:"abc", style:{background:"green",fontsize:"32px",color:"Black"}},"Hello bachhooo");
const div=React.createElement('div',{},[element,element1])
// ReactDOM.render(element,document.getElementById('root'));

const Reactroot=ReactDOM.createRoot(document.getElementById('root'));
// Reactroot.render(element);
// Reactroot.render(element1);

Reactroot.render(div);
