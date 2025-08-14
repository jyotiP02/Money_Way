import {useEffect, useState} from "react";
import './App.css';

function App() {
  const [name , setName] = useState('');
  const [datetime , setDatetime] = useState('');
  const [description , setDescription] = useState('');
  const [transactions,setTransactions] = useState([]);

  useEffect(() => {
    getTransactions().then(setTransactions);
  }, []);

  async function getTransactions() {
    const url = `${process.env.REACT_APP_API_URL}/api/transactions`;
    const response = await fetch(url);
    return await response.json();
  }

  function addNewTransaction(ev) {
    ev.preventDefault();
    const url = `${process.env.REACT_APP_API_URL}/api/transaction`; 
    console.log("Fetching URL:",url);

    const price = parseFloat(name.split(' ')[0]);
    fetch(url, {
      method: 'POST',
      headers: { 'Content-type': 'application/json'},
      body: JSON.stringify({
         price,
         name: name.substring(price.toString().length + 1).trim(),
         description,
         datetime
      }),
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json().then(json => {
        setName('');
        setDatetime('');
        setDescription('');
        console.log('result:',json);
        setTransactions([...transactions, json]);
      });
    })
    .catch(error => {
      console.error('Error:', error); // Catch any errors
    });
  }
  let balance = 0;
  for (const transaction of transactions) {
    balance += transaction.price;
  }

  return (
    <main>
      <h1>Rs.{balance}</h1>
      <form onSubmit={addNewTransaction}>
        <div className="basic">
         <input 
                type="text" 
                value={name}
                onChange={ev => setName(ev.target.value)}
                placeholder='new item (price name)' 
                />
         <input 
                type="datetime-local"
                value={datetime}
                onChange={ev => setDatetime(ev.target.value)}/>
        </div>
        <div className="description">
         <input 
                type="text" 
                value={description}
                onChange={ev => setDescription(ev.target.value)}
                placeholder="description"/>
        </div>
        <button type="submit">Add new transaction</button>
      
      </form>
      <div className="transactions">
        {transactions.length > 0 && transactions.map((transaction, index) => (
          <div className="transaction" key={index}>
          <div className="left">
            <div className="name">{transaction.name}</div>
            <div className="description">{transaction.description}</div>
          </div>
          <div className="right">
            <div className={`price ${transaction.price <0 ?'red':'green'}`}>
              Rs.{transaction.price}
            </div>
            <div className="datetime">{new Date(transaction.datetime).toLocaleString()}</div>
          </div>
        </div>
      ))}
    </div>
    </main>
  );
  }
  

export default App;
