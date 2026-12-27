let gameCount = 0;

       let p1 = document.getElementById('score');
       console.log(p1)
 

      let win = 0;
      let loose = 0;
      let Tie = 0;
      function play(playerMove) 
      {
        // Pick a random move for the computer using an array.
        const moves = ['Rock', 'Paper', 'Scissors'];
        const computerMove = moves[Math.floor(Math.random() * 3)];
  
        // Work out the result
        let result = '';
  
        if (playerMove === computerMove) 
        {
          result = 'Tie.';
        }else if 
        ( (playerMove === 'Rock' && computerMove === 'Scissors') ||
          (playerMove === 'Paper' && computerMove === 'Rock') ||
          (playerMove === 'Scissors' && computerMove === 'Paper')  ) 
        {
          result = 'You win!';
        }else
        {
          result = 'You loose.';
        }

        //Declaring the score.

        if (result === 'You win!')
        {
          win = win + 1;
          console.log(`Number of wins ${win}`)
        }
        else if(result == 'You loose.')
        {
          loose = loose + 1;
          console.log(`Number of loose ${loose}`) ;
        }else {
          Tie = Tie + 1;
          console.log(`Number of Tie ${Tie}`) ;
        }
        alert(`You picked ${playerMove}. Computer picked ${computerMove}. ${result}`) ;

        alert(`Number of wins = ${win}.\nNumber of loose = ${loose}.\nNumber of Tie = ${Tie}`);

        let p = document.getElementById('score').
      innerText= `Wins : ${win}    Loose : ${loose}  Tie : ${Tie}`
      }