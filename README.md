# Guessing game

Server generates random number 1-100 and lets user know if he guessed, said less or more

## Start

1. `npm install`
2. `DEBUG=guessing-game:* npm start`

## Endpoint
`POST /guess`

### Request body (json)
```
{
    "userId": "something", (your userId as non-empty string, may be UUID)
    "userGuess": 5 (any whole number between 1 and 100)
}
```

### Response body (json)

#### If your guessed number is less
```
{
      result: 'less',
}
```

#### If your guessed number is greater
```
{
      result: 'greater',
}
```

#### If your guessed number is equal
```
{
      result: 'equal',
      guessedAsNumber: 1 (if you were first who guessed it will be 1, else accordingly bigger)
}
```
