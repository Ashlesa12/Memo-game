
import './App.css'
import React, { useState ,useEffect} from 'react';
import './index.css';
import {v4 as uuidv4} from 'uuid';


function App() {

  const[cards, setcards] = useState([]);

  const[choiceOne, setChoiceOne]  = useState(null);
  const[choiceTwo, setChoiceTwo] = useState(null);

 
  const[disabled, setDisabled] = useState(false);


const shuffleCards = () => {

  const cardImages = [
      {src: "🍙", matched: false},
      {src: "🐒", matched: false },   
      {src: "🍜", matched: false},
      {src: "🍧", matched: false},
      {src: "🐷" , matched: false},
      {src: "🐸", matched: false},
      {src: "🍔", matched: false}
  ];

  const shuffledCards = [...cardImages , ...cardImages] // duplicating

  .sort( () => Math.random() - 0.5 ) // Random suffle
  
  .map ( (card) =>({...card, id:uuidv4()}) );

  setcards(shuffledCards);
  setChoiceOne(null);
  setChoiceTwo(null);
  setDisabled(false);

};

const handleChoice = (card) => {

  if(disabled) return ;

    if (choiceOne===null){
      setChoiceOne(card)
    } else {
      setChoiceTwo(card)
     
  }
  };



  useEffect(() => {
    shuffleCards();
  }, []);

  useEffect(() => {

    if (choiceOne && choiceTwo) {
      setDisabled(true);

      const timer = setTimeout(()=> { 

      if (choiceOne.src === choiceTwo.src) {
          setcards(prevCards => { 
            return prevCards.map(card => {
              if(card.src === choiceOne.src) {
                return { ...card, matched: true};
                
              } else {
                return card;
              }
            });
          });    
      }

      setDisabled(false);
      setChoiceOne(null);
      setChoiceTwo(null);
    },1000);

    return()=> clearTimeout(timer);
  }

  }, [choiceOne, choiceTwo] );

  

  
    return (

    <>

      <div className="bg-cyan-600 overflow-hidden rounded-t-lg rounded-b-lg">


   <div className="h-16 bg-cyan-600 w-full"></div>

      <div className="border-t-10 border-b-10 border-black ">

    <div className=" bg-gray-600 text-white flex flex-col items center justify-start p-6">
      <h1> Memory Game </h1> 
   
    <button
          className="mb-4 px-4 py-2 bg-violet-500 hover:bg-violet-700 text-white rounded"
          onClick={shuffleCards}
        >
          New Game
        </button>
       
    {/* grid of cards 7x7*/}
    <div className='grid grid-cols-7 gap-3'>
      {cards.map((card, index)=>(
        <button
          key={card.id}  

          className={`${card.matched?'bg-green-400': choiceOne?.id===card.id || choiceTwo?.id==card.id?'bg-blue-400':'bg-yellow-400'} p-4 text-2xl font-bold rounded shadow border-4 border-white  `}
          onClick={
          choiceOne === null || choiceOne.id !== card.id    
            ? () => handleChoice(card)          
            : undefined
}
          disabled ={card.matched || disabled}
        >
          
          
{card.matched || card.id === choiceOne?.id || card.id === choiceTwo?.id ? card.src : '?'}

        </button>
      ))}
    </div>
    </div>
    </div>
     <div className="h-16 bg-cyan-600 w-full"></div>
    </div>
    </>
  );

  }

export default App;

