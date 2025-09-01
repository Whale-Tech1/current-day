let day;
 let today=new Date();
 let message= "";

switch (new Date().getDay()) {
  case 0:
    day = "Sunday";
    break;
  case 1:
    day = "Monday";
    break;
  case 2:
    day = "Tuesday";
    break;
  case 3:
    day = "Wednesday";
    break;
  case 4:
    day = "Thursday";
    break;
  case 5:
    day = "Friday";
    break;
  case  6:
    day = "Saturday";
}

document.getElementById("demo1").innerHTML = "Today is " + day;
if (today.getHours() < 12){
    message = "Good Morning!";
} else if (today.getHours() < 17) {
    message = "Good Afternoon!";
} else {
    message = "Good Evening!";
}
   
document.getElementById("demo2").innerHTML ="Greetings: " + message;
