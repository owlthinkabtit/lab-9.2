
export default function StatsDisplay({ text } : { text: string}) {

  const charCount = text.length;
  const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const readingTime = (wordCount / 200).toFixed(1);
  return (
    <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '10px'}}>
      <h1>Stats Display</h1>
      <p>Characters: {charCount}</p>
      <p>Words: {wordCount}</p>
      <p>Reading Time: {readingTime} minutes</p>
      
    </div>
  );
}
