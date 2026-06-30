let input=document.querySelector('input')
let buttons=document.querySelectorAll('button');
let string=0;
Array.from(buttons).forEach((button) =>{
    button.addEventListener('click', (e)=>{
        if(e.target.innerHTML=='Increase'){
            string=string+1;
            input.value=string;
        }
        else if(e.target.innerHTML=='Decrease'){
            string=string-1;
            input.value=string;
        }else{
            string=null;
            input.value=string;
        }
    })
})