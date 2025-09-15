// If recruiter connections are visible;  send message 
// If recruiter connections are not visbile; skip message 
// If recruiter is not connected; Send connection request 

// if(condition){
//    statement
// }

// else if (anotherCondition){
//      statement
// }

// else if (yetAnotherCondition){
//     statement
// }

// else 
//     statement 

// If Hour is between 6 AM to 11 AM send : Good Morning 
// If Hour is between 12 PM to 2 PM : Good AfterNoon 
// If Hour is between 3 PM to 7 PM : Good Evening

let hour = 20;  // Do Not greet 

if (hour>= 6 && hour<=11)
    console.log('Good Morning');

else if (hour>=12 && hour<=14)
    console.log('Good Afternoon');

else if (hour>=15 && hour<=19)
    console.log('Good Evening');

else 
    console.log('Do Not Greet');


//  Switch and Case (another way)

// let role='guest'; 

// switch (role) {
//     case 'guest':
//     console.log('Guest User')
//         break;

//     case'moderator':
//     console.log('Moderator user')
//         break;
    
//     default:
//         console.log('Unknown user')

// }

let role = 'guest'; 

if (role === 'guest') console.log('Guest User');
else if (role=== 'Moderator') console.log('Moderatr User')
else  console.log('Unknown User');

// For loop i to initilaize the variable 
// for (let i=0; condition; incrementalexpression) // the loop will continue to run as long as it meets the condition 

for (let i=0; i<5; i++){    
    console.log('Hello World', i);
}

