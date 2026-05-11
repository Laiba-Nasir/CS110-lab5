/*
App.js = main function 
- manages all states and passes it down to child compoenets 

- App -> own states 
    --> Title = recives filter & timeFrame --> displays them 
    --> Sidebar = recives state and setters --> lets user change filers 
    --> Articles = recives articles and page state --> display article cards 


    ** user actions flow up: child -> parent
    - no manual DOM updates
*/

import { useState, useEffect } from 'react';
import './App.css';
import Title from './Title';
import Sidebar from './Sidebar';
import Articles from './Articles';


function App() {
  // =========>>>> STATE DECLERATIONS - when any of these change, react re-renders whatever depends on them 

  // viewwed, shared, or emailed   
  const [filter, setFilter] = useState("viewed");
  // day, wk, month 
  const [timeFrame, setTimeFrame] = useState(1);
  // array of article objects returend by API
  const [articles, setArticles] = useState([]);
  // how many articles the usr wants to see - max is 15
  const [numArticles, setNumArticles] = useState(5);
  // which page of pagination we're on --> 6 articles per page max 
  const [currentPage, setCurrentPage] = useState(1);


  // =========>>>> EFFEECTS  -- what happens when state changes
  useEffect(() => {
  const getArticles = async () => {
    try {
      const url = `https://api.nytimes.com/svc/mostpopular/v2/${filter}/${timeFrame}.json?api-key=yHr3eOYMcRvnSKGSxR5GDdINiHAsbg1LEB9jSIHHErgpYEls`;
      const response = await fetch(url);
      const data = await response.json();
      setArticles(data.results.slice(0, numArticles));
    } catch (error) {
      console.error('Error fetching articles:', error);
    }
  };
  getArticles();
}, [filter, timeFrame, numArticles]);


// ========>>> RETURN [JSX] --> given curr state, the page should look like this 
  return (
    <div className="App">
      {/* title displays filter and timeFrame */}
      <Title filter={filter} timeFrame={timeFrame}/>   

      {/* sidebar gets state and setters - bc it reads curr values  AND writes new values via setters */}
      <Sidebar 
        filter={filter} setFilter={setFilter}
        timeFrame={timeFrame} setTimeFrame={setTimeFrame}
        numArticles={numArticles} setNumArticles={setNumArticles}
      />

      {/* articles get fetched data and curr state  */}
      <Articles 
        articles={articles} 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
      />
    </div>
  );
}
export default App; 