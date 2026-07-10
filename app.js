let max=prompt("enter maximum number");

const random=Math.floor(Math.random() * max) + 1;

let guess=prompt("guess the number");

while(true){
    if(guess == "quit"){
        console.log("user quit");
        break;
    }

if(guess == random){
    console.log("You are right! Congrats!! random number was "+random);
    break;
}else if(guess<random){
    guess=prompt("hint:your guess was too small pls try again");
}else{
    guess=prompt("hint:your guess was large pls try again");
}
}
