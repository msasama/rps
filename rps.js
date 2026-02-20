let cs=0,hs=0,round=1;
function getcomp(){
    let a=Math.random();
    if(a<=0.33) return "rock";
    else if(a<=0.66) return "paper";
    else return "scissors";
}
// function gethum(){
//     let a=prompt("enter your choice ")
//     return a.toLowerCase();
// }
function playround(ci,hi){
    // if(ci=="rock"&&hi=="paper") hs++;
    let div=document.createElement('div')
    if((ci=="rock"&&hi=="scissors")||(ci=="paper"&&hi=="rock")||(ci=="scissors"&&hi=="paper")) {
        cs++;
        div.textContent=` Round ${round}: computer won this round coz ${ci} beats ${hi}`
    }
    else if((ci=="rock"&&hi=="paper")||(ci=="paper"&&hi=="scissors")||(ci=="scissors"&&hi=="rock")){
        hs++;
        div.textContent=` Round ${round}: human won this round coz ${hi} beats ${ci}`
    }
    else{
        div.textContent=` Round ${round}: draw both used ${ci}`
    }
    let body=document.querySelector('body')
    div.classList.add('log')
    body.appendChild(div);
    let cs1=document.querySelector('#cs1');
    let hs1=document.querySelector('#hs1');
    cs1.textContent=cs;
    hs1.textContent=hs;
    let div1=document.createElement('div');
    div1.classList.add('log')
    if(cs==5){
        div1.textContent="Computer won the game"
        body.appendChild(div1);
    }
    else if(hs==5){
        div1.textContent="Human player won the game"
        body.appendChild(div1);
    }
    round++;
    
}
// function playgame(){
//    for(let i=0;i<5;i++){
//     let ci=getcomp();
//     let hi=gethum();
//     playround(ci,hi);
//    } 
//    if(cs>hs) console.log(`computer won with a score of ${cs} to humans ${hs}`)
//    else if(cs<hs) console.log(`human won with a score of ${hs} to ${cs}`)
//    else console.log("draw")
// }


let btn=document.querySelectorAll('.move');
btn.forEach((bt)=>{
    bt.addEventListener('click',()=>{
        if(cs<5&&hs<5){
        let move=bt.textContent.toLowerCase();
        console.log(move);
        let ci=getcomp()
        playround(ci,move)
        }
    })
})

let res=document.querySelector('.reset');
res.addEventListener('click',()=>{
    let logs=document.querySelectorAll('.log');
    let body=document.querySelector('body')
    logs.forEach((item)=>{
        body.removeChild(item);
    })
    let cs1=document.querySelector('#cs1');
    let hs1=document.querySelector('#hs1');
    cs1.textContent=0;
    hs1.textContent=0;
    cs=0,hs=0,round=1;

})

///THIS IS MY RPS -UI WALA BRANCH NOW 