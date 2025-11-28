// //--------------------------------------- Assignment1 -----------------------------------------//

// //HORSE ONE//
// let horseOneObj={
//   name: "Brandy",
//   age: 8,
//   nickname: "Bibi",
//   color: "black",
//   favoriteSnack: "Oreo",
//   isInside: true,
//   rent: "monthlyFee",
//   lateFee: 300,
// }

// //HORSE TWO//
// let horseTwoObj = {
//   name: "Garfield",
//   age: 9,
//   nickname: "Fatty",
//   color: "brown",
//   favoriteSnack: "KitKat",
//   isInside: true,
//   rent: "monthlyFee",
//   lateFee: 200,
// }

// //HORSE THREE//
// let horseThreeObj = {
//   name: "Patrick",
//   age: 7,
//   nickname: "Patty",
//   color: "pink",
//   favoriteSnack: "Pringles",
//   rent: "300",
//   isInside: false,
//   rent: "monthlyFee",
//   lateFee: 250,
// }

// //HORSE FOUR//
// let horseFourObj = {
//   name: "Taylor",
//   age: 6,
//   nickname: "tt",
//   color: "brown",
//   favoriteSnack: "Sourpatch",
//   isInside: false,
//   rent: "monthlyFee",
//   lateFee: 250,
// }

// //--------------------------------------- Assignment2 -----------------------------------------//

// let numberOfStalls = 5;
// let horseInStable = 4 
// function printStallsAvailable(numberOfStalls, horseInStable) {
//   console.log(
//     " There are " + (numberOfStalls - horseInStable) + 
//     " stalls that still available in the stables "
//   );
// }
// printStallsAvailable(numberOfStalls, horseInStable);

// function printLateFee(horse,rent,lateFee,) {
//   let paidLate = rent + lateFee;
//   console.log(horse.name + " is late, You owe " + paidLate + " dollars! ");
// }

// printLateFee(horseTwoObj, monthlyFee,lateFee);

// function giveNickname(horse){
//   return horse.nickname;
// }

// Welcome!
//
//                                                  #    #
//                                             %%% ##   ##
//                                          %%%%% ###%🎀###
//                                         %%%%% ### %%% #
//                                       %%%%%% ### %%% ###
//                                        %%%% ## %% #######
//                                       %%%%% # %% #@#####
//                                     %%%%%% # % #########
//                                    %%%%% ##### #########
//                          ###        %% ####### #########
//                 %%% ############    ########### ########
//              %%%% ############################### #######
//            %%%%% ################################## ######
//          %%%%%% #################################### #C###
//         %%%🌸%% #####################################  ###
//         %%%%% #######################################
//        %%%%%% ############### BEANS ##################
//     % %%%%%%% ############### BEANS ##################
//      %%%%%%%%% ############## BEANS ##################
//     %%%%%%%%%% ########################################
//  %%% %%%%%%%%   ###### ################################
//    %%%%%%%%      ###### #################### ##########
// % %%%🌸%%%%        ####### ########### ###### ##########
//  %%%%%%%%%         #######  ########### ###### ########
// %%%%%%%%%%          ##### ###  ######### ####### ######
//  %%%%%%%%%%          #### ##               ####### ####
//  %🌸%%%%%%%%%           ## #                  ##### ###
//   %%  %% % %%         # ##                      ## ###
//     %   %    %        # ###                      # ###
//                        # ###                     ## ###
//                        # ###                     ## ###
//                        # ####                   #### ##
//                       ### ###                  ##### ###
//                      ####  ###                 ####   ##
//                     #####   ###                 ##    ##
//                    #####    ####                      ###
//                     ##        ###                     ###
//                                ####                     ##
//                                 ####                    ###
//                                                         ####
//                                                          ##
//
// This is a template for the final project. You'll be setting up a stable and making
// sure it runs smoothly.
//
// You can copy and paste this into your stables.js file, and then use it to guide you.
// Please do not create a new file!
// Feel free to keep the headings (e.g.: "Variables"), but please delete any boilerplate
// comments. (Your own comments, where necessary, are acceptable.)
//
// NOTE: UNLESS SPECIFIED, VARIABLE NAMING IS UP TO YOU. THERE SHOULD BE NO HARD-CODED
// NUMBERS OR STRINGS WHERE VARIBALES WOULD BE PREFERRED.

//------------------------- Seting up shop -------------------------//

// Initialize a variable called "horses" that will store the horses in your stable.
// Create a variable and use it to store a message that welcomes visitors to the stable.
// Create a variable and use it to store the cost of a late payment fee.
// Create a variable and use it to store the number of available stalls in the stable.

//------------------------- First day -------------------------//

// Using a constructor, add at least 3 horses to your stables.
//
// The horse should have the following properties:
// - name, nickname, favorite treat (string)
// - age, monthly rent (number)
// - location (boolean inside/outside)
// - two unique properties of your choice (use any primitive)
// - a method that introduces your horse and references at least 3 object properties.
// - a second, unique method of your choice

// Store the horses you've just created in your "horses" variable.

// Fancy! Another horse wants to be stabled! Create a variable that stores an object
// literal of your new horse, and add it to your "horses" variable.

// Initialize new property to your horses: a boolean that allows you to check if your horse
// is hungry or not. Use dot notation.

//------------------------- Stable roster -------------------------//

// We want to keep track of our horses and how they are doing. Paste the data structure
// of our horse variable below so we can reference it. It is okay to comment it out.

//---------------------- Growing business ----------------------//

// We've added some horses! Re-assign the variable that contains the number of available stalls.
// Use the math operator to determine how many stables you should have left, given the number of
// horses you've added.

// Express the following in code: If the variable that contains your remaining stalls
// is less than 2, log out "We need to build more stalls", otherwise log out "We have
// [number of stalls] available!"

// Create a function that logs out how much will an individual horse will owe if rent is
// paid late. Invoke the function.

// Add loop that checks to find out if a certain horse likes a treat. If the horse does not like
// the treat, log out their disatisfaction and check the next horse. Exit the loop when you find
// the horse that likes the treat.

// Create and invoke a function that returns (not logs) the nickname of a chosen horse. Log out
// the return value outside of the function.

//------------------------- Day to day operations -------------------------//

// Create and invoke a function references one of your unique horse properties. It should
// contain a conditional or a loop.

// Morning! Create and invoke a function that moves all your horses outside. It should
// log out statement indicating the horses have been moved to spend time in the sun.

// Initialize a method on your horses that moves them inside if they are outside, and
// vice versa.

// Food! Create and invoke a function that feeds your horses. If the horse is outside, it
// should call them in, and then all horses should be fed a treat. Log the activity of
// the horses.

// Bedtime! Update the function that lets your horses outside so that it also calls them
// in if it is getting dark. Only the horses that moved should log out a message. Invoke the function.

//------------------------- Bonus -------------------------//

// Replace the ascii art at the top of the file with art representing your stable.


//---set the shop
let horses = [];  //horses = variable
let welcomeMessage = "Welcome to the stable";
let lateFee = 200;
let stallsAvailable = 5;

// constructor //
//horse propeties
let Horse = function(name, nickname, favoriteTreat, age, monthlyrent, location, color, isSmart) {
  this.name = name;
  this.nickname = nickname;
  this.favoriteTreat = favoriteTreat;
  this.age = age;
  this.monthlyrent = monthlyrent;
  this.location = location;
  this.color = color;
  this.isSmart = isSmart;

  //introduce 
  this.introduction = function () {
    let message = 
    " My horse name is " + 
    this.name + 
    " his age is " + 
    this.age + 
    " and he is " + 
    this.age + 
    " years old!";

    console.log(message);

  };

//my choice
  this.printColor = function () {
    console.log(this.color);
  };

};

// Using a constructor, add at least 3 horses to your stables.
let horseOne = new Horse ("grinch", "baddy", "onion", 60, 150, true, "green", false);
let horseTwo = new Horse ("max", "doggy", "tea", 30, 300, false, "blue", true);
let horseThree = new Horse ("cindy", "loo", "chocolate", 20, 400, true, "yellow", true);

// Store the horses you've just created in your "horses" variable.
horses.push(horseOne);
horses.push(horseTwo);
horses.push(horseThree);

//new horse
// Fancy! Another horse wants to be stabled! Create a variable that stores an object
// literal of your new horse, and add it to your "horses" variable.

let horseFour = {
  name: "Angel",
  nickname: "boo",
  favoriteTreat: "oreo",
  age: 18,
  monthlyrent: 200,
  location: true,
  color: "pink",
  isSmart: false,

  introduction: function () {
      let message = 
    " My horse name is " + 
    this.name + 
    " his age is " + 
    this.age + 
    " and he is " + 
    this.age + 
    " years old!";

    console.log(message);
  },

  printColor: function () {
    console.log(this.color);
   
}
};

horses.push(horseFour); //this code is adding new horses in variables

// Initialize new property to your horses: a boolean that allows you to check if your horse
// is hungry or not. Use dot notation.
horses[0].isHungry = true;
horses[1].isHungry = false;
horses[2].isHungry = true;
horses[3].isHungry = true;


// We've added some horses! Re-assign the variable that contains the number of available stalls.
// Use the math operator to determine how many stables you should have left, given the number of
// horses you've added.
stallsAvailable = stallsAvailable - horses.length;

// Express the following in code: If the variable that contains your remaining stalls
// is less than 2, log out "We need to build more stalls", otherwise log out "We have
// [number of stalls] available!"
if (stallsAvailable < 2) {
  console.log("We need to build more stalls");
} else {
  console.log(" We have " + stallsAvailable + "available!")
}

// Create a function that logs out how much will an individual horse will owe if rent is
// paid late. Invoke the function.

function costLatePay(horse, lateFee) {
  let total = horse.monthlyrent + lateFee;
  console.log(" You are late, you owe " + total + "." );
}

costLatePay(horseOne, lateFee); //invoke the function

// Add loop that checks to find out if a certain horse likes a treat. If the horse does not like
// the treat, log out their disatisfaction and check the next horse. Exit the loop when you find
// the horse that likes the treat.

for (let i = 0; i < horses.length; i++){
  if(horses[i].favoriteTreat !== "onion"){
    console.log("horse doesn't like it")}
  else {
    console.log("Woohoo")
    break;
  }
};

// Create and invoke a function that returns (not logs) the nickname of a chosen horse. Log out
// the return value outside of the function.

function getHorseNickname(horse){
  return horse.nickname;
}
console.log(getHorseNickname(horses[3]));


// Create and invoke a function references one of your unique horse properties. It should
// contain a conditional or a loop.
function isHorseSmart(horse) {
  if (horse.isSmart === true) {
    console.log("he is clever");
  } else {
    console.log("He needs to study.");
  }
}

isHorseSmart(horses[2]);

// Morning! Create and invoke a function that moves all your horses outside. It should
// log out statement indicating the horses have been moved to spend time in the sun.

function moveHorseOutside(horses) {
  for (let i=0; i < stable.length; i++) {
    //check horse inside or outside

     if (horses[i].location === true) {
      console.log("Go Outside pls!");
      horses[i].location = false; // make it false because the horse is now outside 
    }   // = means assign// === means equal
  }
}

// Initialize a method on your horses that moves them inside if they are outside, and
// vice versa.
for (let i = 0; i < horses.length; i++) { //go through the horse inside array

  horses[i].flipLocation = function () {
    //take the current boolean make it opposite
    this.location = !this.location;
  }
}

console.log(horses[0].location);
horseOne.flipLocation();

// Food! Create and invoke a function that feeds your horses. If the horse is outside, it
// should call them in, and then all horses should be fed a treat. Log the activity of
// the horses.

function feedHorse(horses) {
  for (let i = 0; i< horses.length; i++) {
    if(horses[i].location === false) {
      horses[i].flipLocation(); //move inside
    }
    console.log("go inside and eat");
  }
}

feedHorse(horses);

// Bedtime! Update the function that lets your horses outside so that it also calls them
// in if it is getting dark. Only the horses that moved should log out a message. Invoke the function.

function updateHorsesLocation(horses, isDarkTime) {
  for (let i=0; i < horses.length; i++) {
    //check horse inside or outside

     if (horses[i].location === true) {
      console.log("Go Outside pls!");
      horses[i].location = false; // make it false because the horse is now outside
    }
    if (horses[i].location === false && isDarkTime === true) {
      horses[i].flipLocation();
      console.log("It's dark, get inside")
    }
  }
}

updateHorsesLocation(horses, true);