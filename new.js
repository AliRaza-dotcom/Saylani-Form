const nameAll = [
    {
        value:"Ali",
        name:"ALI RAZA"
    },{
        value:"israr",
        name:"Israr Ahmed"
    },{
        value:"dheeraj",
        name:"Dheeraj Khatri"
    },
];

var named = document.getElementById('name');
const textname = document.getElementById('textname');
let dhee = document.getElementById('dhee');
dhee.style.background="Pink"

const fprintText = ()=>{
    dhee.innerHTML=textname.value;
}
// textname.onclick((e)=>{console.log(e)})
nameAll.map((e,i)=>{
    named.innerHTML=`<option id='${i}' value='${e.value}'>${e.name}</option>`
})