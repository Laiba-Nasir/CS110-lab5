/*
Sidebar does NOT own any state, it recives state and setters from App.js and displays to curr selections


*/
/**
 * Sidebar.js — THE CONTROL PANEL
 * 
 * This component doesn't own any state. It receives everything from App.js.
 * 
 * Props it receives:
 *   - filter, setFilter         → which sort type is active + how to change it
 *   - timeFrame, setTimeFrame   → which period is active + how to change it
 *   - numArticles, setNumArticles → how many articles + how to change it
 * 
 * When user clicks a radio button:
 *   1. onChange fires → calls the setter (e.g., setFilter("shared"))
 *   2. App.js re-renders with new state
 *   3. useEffect sees the change → fetches new data
 *   4. Everything updates automatically
 */

function Sidebar({ filter, setFilter, timeFrame, setTimeFrame, numArticles, setNumArticles }) {

  // handler for the number input
  const handleNumChange = (e) => {
    const value = parseInt(e.target.value);

    if (value > 15) {
      alert("Number is higher than 15");
      return; // dont update bc its invlid 
    }

   // isNan = not a num
    if (!isNaN(value) && value > 0) {
      setNumArticles(value); 
    }
  };

  return (
    <div className="sidebar">

      {/* ==================>>>>> SORT BY section */}
      <h3>Sort By:</h3>

      <label>
        <input
          type="radio"
          name="sort_by"
          value="viewed"
          checked={filter === "viewed"}
          onChange={(e) => setFilter(e.target.value)}
        />
        Most Viewed
      </label>

      <label>
        <input
          type="radio"
          name="sort_by"
          value="shared"
          checked={filter === "shared"}
          onChange={(e) => setFilter(e.target.value)}
        />
        Most Shared
      </label>

      <label>
        <input
          type="radio"
          name="sort_by"
          value="emailed"
          checked={filter === "emailed"}
          onChange={(e) => setFilter(e.target.value)}
        />
        Most Emailed
      </label>

      {/* =======================>>>> TIME FRAME section */}
      <h3>Time Frame:</h3>

      <label>
        <input
          type="radio"
          name="time_frame"
          value={1}
          checked={timeFrame === 1}
          onChange={(e) => setTimeFrame(parseInt(e.target.value))}
        />
        Day
      </label>

      <label>
        <input
          type="radio"
          name="time_frame"
          value={7}
          checked={timeFrame === 7}
          onChange={(e) => setTimeFrame(parseInt(e.target.value))}
        />
        Week
      </label>

      <label>
        <input
          type="radio"
          name="time_frame"
          value={30}
          checked={timeFrame === 30}
          onChange={(e) => setTimeFrame(parseInt(e.target.value))}
        />
        Month
      </label>

      {/* ================>>> NUMBER OF ARTICLES — new Lab 5 feature */}
      <h3>Number of Articles:</h3>
      <input
        type="number"
        value={numArticles}
        onChange={handleNumChange}
        min="1"
        max="15"
      />

    </div>
  );
}

export default Sidebar;