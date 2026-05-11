/*
 * Articles.js === displaying grid
 
 * Inputs=
 *   - articles = > array of article objects from API
 *   - currentPage =>  which page we're on
 *   - setCurrentPage => lets us change the page
 
 */

function Articles({ articles, currentPage, setCurrentPage }) {

  //  =========>> pagionation LOGIC 
  const articlesPerPage = 6;

  // calculate which slice of articles to show on this page
  // pg1= index 0-5, p2= index 6-11, p3= index 12-14
  const lastIndex = currentPage * articlesPerPage;
  const firstIndex = lastIndex - articlesPerPage;
  const currentArticles = articles.slice(firstIndex, lastIndex);

  // figure out total pages needed
  const totalPages = Math.ceil(articles.length / articlesPerPage);

  //  ==========>>> COLUMN SPLIT 
  // odd articles go left, 
  // even go right
  // filter uses the INDEX within currentArticles, not the article's number
  const leftColumn = currentArticles.filter((_, index) => index % 2 === 0);
  const rightColumn = currentArticles.filter((_, index) => index % 2 !== 0);

  // ========>>>>> OUTPUT A SIGLE ARTICL CARD 
  // pulled into a helper function so we don't repeat ourselves
  const renderCard = (article, originalIndex) => {
    try {
     // try to get img 
      const image = article.media[0]["media-metadata"][2].url;

      return (
        <div className="article-card" key={originalIndex}>
          <img src={image} alt={article.title} />
          <div className="article-info">
            <h3>{originalIndex + 1}) {article.title}</h3>
            <p>{article.abstract}</p>
            <span className="date">{article.published_date}</span>
          </div>
        </div>
      );
    } catch (error) {
      // if anything fails => show fallback card
      return (
        <div className="article-card error-card" key={originalIndex}>
          <div className="placeholder-image">⚠</div>
          <div className="article-info">
            <h3>Article not available</h3>
            <p>This article could not be loaded.</p>
          </div>
        </div>
      );
    }
  };

  // ====>>>>>>>>> JSX OUTPUT /ui ==========
  return (
    <div className="articles-section">

      {/* two-column grid */}
      <div className="articles-grid">
        <div className="column">
          {leftColumn.map((article, i) => {
            // calculate the real index in the full articles array
            const realIndex = firstIndex + (i * 2);
            return renderCard(article, realIndex);
          })}
        </div>
        <div className="column">
          {rightColumn.map((article, i) => {
            const realIndex = firstIndex + (i * 2) + 1;
            return renderCard(article, realIndex);
          })}
        </div>
      </div>

      {/* pagination btns */}
      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            onClick={() => setCurrentPage(i + 1)}
            className={currentPage === i + 1 ? "active" : ""}
          >
            {i + 1}
          </button>
        ))}
      </div>

    </div>
  );
}

export default Articles;