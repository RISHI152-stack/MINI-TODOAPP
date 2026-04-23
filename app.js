let inp=document.querySelector('input');
let btn=document.querySelector('button');
let ul=document.querySelector('ul');
btn.addEventListener("click",function(){
    let item=document.createElement('li');
    item.innerText=inp.value;
    ul.appendChild(item);
    let delBtn=document.createElement('button');
    delBtn.innerText="delete";
    delBtn.classList.add('.del');
    item.appendChild(delBtn);
    inp.value="";
})
ul.addEventListener("click",function(e){
    if(e.target.nodeName=="BUTTON"){
        let para=e.target.parentElement;
        para.remove();
    }
})