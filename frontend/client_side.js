var url = "http://localhost:3000/post"; //you will run a server on your machine!

var myID; //my ID on the server
var guessWord;
/*
Start a new game
*/
function resetGame(){
    
    var myName = prompt("What is your name?")
    var category=prompt("what category would you like to play. Please enter verbs/nouns/adjectives/adverbs")
    //reset the count of incorrect letters
    document.getElementById("mistakes").innerHTML = "Wrong Letters: "

    // request server to start a new game!
    $.post(url+'?data='+JSON.stringify({
                            'name':myName, //client's identity on the server
                            'action':'generateWord',
                            'category':category}),
           response);
    
}

/*
Print the current guess to the HTML
*/
function printGuess(){

    //you write code here!
    let guessarea=document.getElementById("guessarea").innerHTML;
    //1. Locate the HTML element with ID 'guessarea'
    //2. Cycle through the 'guessWord' array and write
    //   each character to the 'guessarea' in turn
    var word=""
    for (let i=0; i< (guessWord.length); i++){
        word=word+" "+guessWord[i];
    }
    document.getElementById("guessarea").innerHTML=word;

}
    
/*
Checks if the the letter provided by the user 
matches one or more of the letters in the word
*/
function makeGuess(){

    //ask the server to validate the guess
    $.post(
        url+'?data='+JSON.stringify({
        'name':myID, 
        'action':'evaluate', 
        'letterGuess':document.hangman.elements["guess"].value, //the user's guess!
        'guessWord':guessWord
        }),
        response // a function that will be called once the server responds.
    );
        
}
    
/*
Handle server's response.
Input: 
-- data, a json formatted string from the server
-- status, the status of the response (e.g. success or failure)
*/
function response(data, status){

    var response = JSON.parse(data);
    console.log(response)
    if (response['action'] == 'generateWord'){ //have we asked to generate a word?
        
        //retrieve info from the response
        //this includes the word length and user ID
        myID = response['nameID']; //store our ID on the server
        var wordLen = response['len'] //length of the word
        //TO DO: initialize the guessWord array
        //1. Create a new Array that contains from for wordLen elements
        //2. Initialize each element in guessWord to be this: "_ "
        guessWord=new Array(wordLen).fill("_");

        printGuess(); //print the current guess to the HTML

    } else if (response['action'] == 'evaluate'){

        //retrieve info from the response
        //this includes the number of incorrect responses
        //and the updated state of the guess word
        var correct = response['correct'];
        var error_count = response['num_errors'];
        guessWord = response['attemptWord']; //update the guessWord
        
        printGuess(); //print out the guess 
        
        //TO DO:
        //1. If the letter is NOT correct, we need to add it to the MISTAKES! In this case:
        //1a. Get the value in the HTML element with the ID "guess"
        //1b. Add this letter to the letters in the HTML element with the ID "mistakes"  
        //1c. Once you've done this, make sure the HTML element with the ID "guess" is set to contain "" (an empty string)
        if (correct==false){
            var guess=document.getElementById("guess").value;
            var current=document.getElementById("mistakes").innerHTML
            current=current+"  "+guess;
            document.getElementById("mistakes").innerHTML=current;
            document.getElementById("guess").value="";
        }
        //2. Check to see if you have a winner!
        //2a. To do this, cycle thru guessWord to see if every element is a LETTER
        //2b. If yes, you have a winner!  In this case, create an alert that reads "You Won!" 
        //2c. Then, call 'resetGame()' to start the game over
        flag="true";
        for(let i=0; i<(guessWord.length);i++){
            if (guessWord[i]=="_"){
                flag='false';
            }
        }
        if (flag=='true'){
            alert("You won!");
            resetGame();
            
        }
        //3. Check to see if you have a loser!
        //3a. To do this, check to see if error_count is >= 6
        //3b. If yes, you have a loser :(.  In this case, create an alert that reads "You Lose!" 
        //3c. Then, call 'resetGame()' to start the game over
        if (error_count>=60000){
            alert("You Lose!");
            resetGame();
            
        }
        
    }
}
