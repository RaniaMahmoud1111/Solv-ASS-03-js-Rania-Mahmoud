//Q 01 
/*
//1.1 calc the circle area by its radius

let rad;
do{

    rad=prompt("what is the value of your circle radius ");

}while(isNaN(rad) ||rad <=0);

alert("Total area of the circle is : "+Math.PI*Math.pow(rad,2));

//1.2 Square root
let num;
do{

    num=Number(prompt("Enter the value to calculate its square root ."));

}while(isNaN(num) ||num <0);

alert("square root is : "+Math.sqrt(num));


//1.3 calc cos of an angle
let ang;
do{

    ang=Number(prompt("Enter the value  of angle to calculate its cosien ."));

}while(isNaN(ang));

alert("the cos value of the angle in degree is : "+Math.cos(ang*(Math.PI/180)));

*/

/*
//Q 02

var s,e;
function printOdds (s,e){
    for(let i=s;i<e;i++){
        if(i%2==1)
       document.write(i +" ");
    }

}
document.writeln("Odd numbers are: ");
printOdds(2,10);
*/


//Q 03
const jsTips = [
  "JavaScript is case-sensitive, so myVar and myvar are different.",
  "Use let to declare variables that can change.",
  "Use const for values that should not be changed.",
  "End statements with semicolons to avoid unexpected errors.",
  "Use console.log() to see values and debug your code.",
  "Strings can be written using single (' ') or double (\" \") quotes.",
  "JavaScript can change HTML content and styles.",
  "Use === to compare both value and type.",
  "Arrays start counting from index 0.",
  "Functions help you reuse code and keep it organized."
];

let indx;
    document.writeln("<h2 style='text-align: center;'>Tip of the day</h2>");
    indx=Math.floor((Math.random()*11));
    console.log(indx);
    document.writeln("<p style='color: blue; font-family: 'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif; '><b>"+jsTips[indx]+"</b></p>");

