var express = require('express'); //we must have express installed!
var app = express();
var won=true;
var idCounter = 0; // we will assign every round of game play a unique ID
var gameInfo = {}; // an empty JS object, later it's going to store the code for each end-user

var port = 3000; //the port we will be running our server on

app.post('/post', (req, res) => {

    //print info to console
    console.log("New express client");
    console.log("Query received: ");
    console.log(JSON.parse(req.query['data']));

    //populate a header response
    res.header("Access-Control-Allow-Origin", "*");
    var queryInfo = JSON.parse(req.query['data']);

    if (queryInfo['action'] == 'generateWord') { //are we asked to generate a word?
        //generate a word and ID for this user
        idCounter++;
        
        var nameID = queryInfo['name'] + idCounter;
        var category=queryInfo["category"];
        generateWord(nameID,category);

        // prepare the response
        var jsontext = JSON.stringify({
            'action': "generateWord",
            'nameID': nameID,
            'len': gameInfo[nameID][0].length,
            'msg': 'New word generated!!!',
        });
        

        // send the response to the client	
        res.send(jsontext);

    } else if (queryInfo['action'] == "evaluate") { //are we asked to evaluate a guess?
        
        var [correct, counter, attemptWord] = makeGuess(gameInfo[queryInfo['name']], queryInfo['letterGuess'], queryInfo['guessWord']);
        console.log(attemptWord);
        gameInfo[queryInfo['name']][1] = counter
        
        /* the response will have 6 parts: request action, whether won or not, number of exact matches,
        number of colors that are correct, number of wrong colors, and the answer if the game ended */
        var jsontext = JSON.stringify({
            'action': 'evaluate',    //type of action
            'correct': correct,     //guess was in the word?
            'attemptWord': attemptWord,  //revised attemptWord
            'num_errors': counter   //number of errors
        });
        console.log(jsontext);
        res.send(jsontext);
    } else {
        res.send(JSON.stringify({ 'msg': 'error!!!' }));
    }
}).listen(3000);
console.log("Server is running!");

/*
 * Evauate the client's guess
 * The parameters to this function are:
 *  input, letterGuess, attemptWord
 * input is the server's stored info for this client
 * - input[0] contains the client's secret WORD
 * - input[1] contains the client's ERROR COUNT
 * letterGuess is the client attempted guess (it is a letter)
 * attemptWord records the client's current progress on the word (it is an array)
 * 
 * The function returns an array [correct, num_errors, attemptWord]
 * correct is a BOOLEAN that indicates if the user's guess is correct
 * num_errors is count of the user's ERRORS thus far
 * attemptWord is an updated record of the client's current progress on the word
 */
function makeGuess(input, letterGuess, attemptWord){
    
    //you will write this code!

    //input[0] contains this user's secret word
    //input[1] contains this user's error count
    
    //letterGuess is the letter that the user has guessed
    //attemptWord is a log of letters the user has guessed correctly.

    //STEP 1. Cycle thru the user's secret word
    //Assess if and where letterGuess appears in this word
    //If it appears in the word, update the ltters within 
    //attemptWord accordingly
    flag=false
    for(let i=0;  i<input[0].length;i++){
        if (input[0][i]==letterGuess){
            flag=true
            attemptWord[i]=letterGuess;
        }
    }
    //STEP 2. Calculate the user's error count,
    //if it is the case that letterGuess does not exist in 
    //input[0]
    if (flag==false){
        input[1]+=1
    }
    //RETURN an array containing a BOOLEAN, 
    //a NUMBER, and attemptWord (which is an array)
    //Your return statement will look something 
    //like this:
    //
    //return [correct, num_errors, attemptWord]
    return  [flag,input[1],attemptWord]
}   

/*
 * Generatea a Word for this client
 * clientName is this client's name
 */
function generateWord(clientName,category) {
    //. Allow players to select a category of word to guess, i.e. verbs, nouns, adjectives. To do this, you will need to modify generateWord to respond to the user’s request for a category.
    category=category.toLowerCase();
    var c=["verbs","nouns","adjectives","adverbs"];
    var index=c.indexOf(category);
    var possibleWords = [
    [
    ["R","U","N"],
    ["J","U","M","P"],
    ["S","W","I","M"], 
    ["E","A","T"], 
    ["S","L","E","E","P"], 
    ["D","A","N","C","E"], 
    ["S","I","N","G"], 
    ["R","E","A","D"], 
    ["W","R","I","T","E"], 
    ["P","L","A","Y"]
    ],
    [
        ["E","L","E","P","H","A","N","T"],
        ["C","O","M","P","U","T","E","R"],
        ["M","O","U","N","T","A","I","N"],
        ["C","H","A","I","R"],
        ["O","C","E","A","N"],
        ["B","O","O","K"],
        ["T","R","E","E"],
        ["B","I","C","Y","C","L","E"],
        ["S","U","N","F","L","O","W","E","R"],
        ["C","L","O","C","K"]
    
    ],

    [["B","I","G"],
    ["H","A","P","P","Y"],
    ["B","R","I","G","H","T"],
    ["F","A","S","T"],
    ["C","L","E","V","E","R"],
    ["Q","U","I","E","T"],
    ["B","E","A","U","T","I","F","U","L"],
    ["S","T","R","O","N","G"],
    ["D","E","L","I","C","I","O","U","S"],
    ["F","R","I","E","N","D","L","Y"]],
    [
        ["Q","U","I","C","K","L","Y"],
        ["H","A","P","P","I","L","Y"],
        ["C","A","R","E","F","U","L","L","Y"],
        ["Q","U","I","E","T","L","Y"],
        ["S","U","D","D","E","N","L","Y"],
        ["E","A","S","I","L","Y"],
        ["S","L","O","W","L","Y"],
        ["L","O","U","D","L","Y"],
        ["C","A","U","T","I","O","U","S","L","Y"],
        ["G","E","N","T","L","Y"]
    ]]

        //add more words if you like.
    

    //generate word
    var index2 = Math.floor(Math.random()*possibleWords[index].length); //Finish this line!! Select an element from possibleWords at random.
    
    gameInfo[clientName] = [possibleWords[index][index2], 0]; //store the secret word and error count for this user!

}

