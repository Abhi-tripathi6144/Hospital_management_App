// fill in javascript code here
let source=document.querySelector("form")
source.addEventListener("submit",getData);
function getData(e){
    e.preventDefault();
    // console.log("hi");
    let name=document.querySelector("#name").value;
    let Id=document.querySelector("#docID").value;
    let depart=document.querySelector("#dept").value;
    let exper=document.querySelector("#exp").value;
    let email=document.querySelector("#email").value;
    let mblno=document.querySelector("#mbl").value;
    // console.log(name);
    // console.log(Id);
    // console.log(depart);
    // console.log(exper);
    // console.log(email);
    // console.log(mblno);
    
    let Obj={name,Id,depart,exper,email,mblno};
    console.log(Obj);
    
    displaytable(Obj);
}

function displaytable(Obj){
    let row=document.createElement("tr");
    let th1=document.createElement("th");
    th1.innerText=Obj.name;
    let th2=document.createElement("th");
    th2.innerText=Obj.Id;
    let th3=document.createElement("th");
    th3.innerText=Obj.depart;
    let th4=document.createElement("th");
    th4.innerText=Obj.exper;

    let role;
    if(Obj.exper > 5){
        role="Seinior";
    }else if(Obj.exper>=2 && Obj.exper<=5){
        role="junior"
    }else{
        role="Trainee";
    }
    console.log(role);
    
    

    let th5=document.createElement("th");
    th5.innerText=Obj.email;
    let th6=document.createElement("th");
    th6.innerText=Obj.mblno;
    let th7=document.createElement("th");
    th7.innerText=role;
    let th8=document.createElement("button");
    th8.innerText="Delete";
    th8.addEventListener("click",delete_);

    // console.log(th1);
    // console.log(th2);
    // console.log(th3);
    // console.log(th4);
    // console.log(th5);
    // console.log(th6);
    

    row.append(th1,th2,th3,th4,th5,th6,th7,th8);
    console.log(row);
    
    document.querySelector("tbody").append(row);
}
function delete_(e){
    e.target.closest("tr").remove();
}

