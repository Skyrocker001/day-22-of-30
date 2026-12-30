//Array
const hobbies=["Football", "Dancing", "Eating", "Coding", "Music"];

console.log (hobbies[0]);
console.log(hobbies[1]);
console.log(hobbies[2]);
console.log(hobbies[3]);
console.log(hobbies[4]);

console.log(hobbies.length);

//Adding a new item
hobbies.push("Travelling");
console.log(hobbies);

//Removing last item
const removedhobbies=hobbies.pop();
console.log(hobbies);

//Returning what was removed by pop
console.log(removedhobbies);

//changing items using their index
hobbies[2]="swimming";
console.log(hobbies);

//writing a loop

for(let i=1; i<=5; i++){console.log(i);}
for(let i=2; i<=10; i+=2){console.log(i);}
for(let i=1; i<=12; i++){console.log(`7x${i}=${7*i}`);}

for(const hobby of hobbies){
  console.log(`I enjoy ${hobby}`);
}

let countdown=5;
while(countdown>=1){
  console.log(countdown); countdown--
}
console.log("Go!");

let numbers=[10, 20, 30, 40, 50];
let total=0;
for(number of numbers) {
  total += number;
}

console.log(total);