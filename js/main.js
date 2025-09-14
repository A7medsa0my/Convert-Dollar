
// /* Show Date , Time*/
// document.getElementById('click').onclick= function(){

//     document.getElementById('result').innerHTML=Date();
// }  

// /* Turn on , Turn Off the Lump */
// document.getElementById('turn on').onclick= function(){

//     document.getElementById('myimage').src ='img/turn On Lump.gif';
// }
// document.getElementById('turn off').onclick= function(){

//     document.getElementById('myimage').src='img/Turn Off Lump.gif'
// }

// Array:
// var names=["abdo","ali","Gamal","Mostafa",12,5.7,true]
// console.log(typeof[names])

// Object
// var person={
//     firstname : "Abulrahman",
//     lastname : "Abdelhameed",
//     Age: 19,
//     color: "White"
// }
// console.log( person.firstname)

// Function
// function getresult(){
// var x=10;
// var y =20;
// var z = x+y;
//    return z ;
// }

// var c = getresult() + 20;
// console.log(c);

// if Case
// var x =["asmaa","ziad","mona","ali"]

// if (x<20){
//     alert("Good price for you , ser")
// }else if(x>20){
//     alert("Sorry ser , Expensive for you")
// }else if(x==20){
//     alert("Good luck ser , this price is very suitable for you")
// }else{
//     alert("You enter invalid value ser , please check your entry value and try again.")
// }



function ConvertDollar() {
    var dollar = document.getElementById('dollar').value;
    var result = document.getElementById('result');

    if (dollar == "") {
        result.innerHTML = "Please Enter your amount";
        return false;
    } else if(isNaN(dollar)){
        result.innerHTML="Please enter number not text";
        return false;
    }else if(dollar<0){
        result.innerHTML="Please enter positive amount";
        return  false;
    }else if(dollar>0){
        result.innerHTML=dollar*49 +"Egyption pound";
        return false;
    }
}

