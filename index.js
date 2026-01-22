//Q 01 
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