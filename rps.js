let cs=0,hs=0;
function getcomp(){
    let a=Math.random();
    if(a<=0.33) return "rock";
    else if(a<=0.66) return "paper";
    else return "scissors";
}
function gethum(){
    let a=prompt("enter your choice ")
    return a.toLowerCase();
}
function playround(ci,hi){
    // if(ci=="rock"&&hi=="paper") hs++;
    if((ci=="rock"&&hi=="scissors")||(ci=="paper"&&hi=="rock")||(ci=="scissors"&&hi=="paper")) {
        cs++;
        console.log(`computer won this round coz ${ci} beats ${hi}`)
    }
    else if((ci=="rock"&&hi=="paper")||(ci=="paper"&&hi=="scissors")||(ci=="scissors"&&hi=="rock")){
        hs++;
        console.log(`human won this round coz ${hi} beats ${ci}`)
    }
    else{
        console.log(`draw both used ${ci}`)
    }

    
}
function playgame(){
   for(let i=0;i<5;i++){
    let ci=getcomp();
    let hi=gethum();
    playround(ci,hi);
   } 
   if(cs>hs) console.log(`computer won with a score of ${cs} to humans ${hs}`)
   else if(cs<hs) console.log(`human won with a score of ${hs} to ${cs}`)
   else console.log("draw")
}




playgame();

///THIS IS MY RPS -UI WALA BRANCH NOW 