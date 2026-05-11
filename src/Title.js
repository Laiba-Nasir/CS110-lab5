function Title({ filter, timeFrame }) {
  const filterLabel = filter.charAt(0).toUpperCase() + filter.slice(1);
  const timeFrameLabel = { 1: "Day", 7: "Week", 30: "Month" }[timeFrame];

  return (
    <h1>NYT Popular Articles - {filterLabel} - {timeFrameLabel}</h1>
  );
}

export default Title;