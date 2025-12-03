var express = require('express');
var router = express.Router();

let eventLog =[];

const logAndShow = (str) => {
  console.log(str);
  eventLog = [...eventLog, str];
}

let guessingNum = Math.floor(Math.random() * 100) + 1;
logAndShow('guessing number: ' + guessingNum);

let usersWhichGuessedNumber = 0;
let usersWhichGuessed = [];

router.post('/', function(req, res, next) {
  const { userId, userGuess } = req.body;

  if(!userId || typeof userId !== 'string') {
    return res.status(400).send('Please enter a string as userId');
  }

  if(!userGuess 
    || isNaN(userGuess) 
    || typeof userGuess !== 'number' 
    || userGuess < 1 
    || userGuess > 100 
    || Math.floor(userGuess) !== userGuess) {
    return res.status(400).send('Please enter a whole number (1-100) as userGuess');
  }

  if(userGuess < guessingNum) {
    logAndShow(`${userId} guessed ${userGuess} which is less than the guessing number ${guessingNum}`);
    return res.send({
      result: 'less',
    })
  } 
  if(userGuess > guessingNum) {
    logAndShow(`${userId} guessed ${userGuess} which is greater than the guessing number ${guessingNum}`);
    return res.send({
      result: 'greater',
    })
  } 
  if(userGuess === guessingNum) {
    usersWhichGuessedNumber++;
    usersWhichGuessed.push(userId);
    logAndShow(`${userId} guessed ${userGuess} as user number ${usersWhichGuessedNumber} which is equal to the guessing number ${guessingNum}`);
    return res.send({
      result: 'equal',
      guessedAsNumber: usersWhichGuessedNumber
    })
  }

  res.status(500).send('Unexpected error'); // must never be here, safety measure to stop request if not finished before
})

module.exports = router;
