import React, { useState  } from 'react'

const App = () => {
  const[quote, setQuote] = useState("");
  const[author, setAuthor] = useState("");
  const[category , setCategory] = useState("");

  const fetchQuote = ()=> {
    fetch("https://api.api-ninjas.com/v1/quotes" , {
      headers: {"X-Api-Key" : "1VluQqlvvTKDqmr6BG8n0A==aWjpj7g4jEyK9Z6v"}
    })
    .then(res => res.json())
    .then(data =>{
      setQuote(data[0].quote);
      setAuthor(data[0].author);
      setCategory(data[0].category);
    })
    .catch(err => console.log("err"));
  };

  return (
    <>
    <div className='h-screen w-screen flex justify-center flex-col items-center bg-zinc-600 '>
      <div  className='border-2 border-white bg-zinc-100  h-120 w-120 flex justify-center flex-col rounded-md items-center hover: drop-shadow-xl drop-shadow-zinc-700'>
        <h1 className='text-2xl p-4  '>Quote Generator</h1>
        <p className='text-md p-4'>Click the button below to generate a random quote!</p>
        <button className='border-2 pl-2 pr-2 pt-1 pb-1 m-2 cursor-pointer hover:bg-black/10' onClick={fetchQuote}>Generate Quote</button>
        <p className='text-center'>Quote : {quote}</p>
        <p>Author: {author}</p>
        <p>Category : {category}</p>
    </div>
    </div>
    </>
  )
}

export default App
