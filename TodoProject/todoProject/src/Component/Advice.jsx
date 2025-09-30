import UseFetch from "../utils/useFetch";

function Advice() {
  const [isLoading, data] = UseFetch(
    "https://korean-advice-open-api.vercel.app/api/advice"
  );

  return (
    <>
      <h2>명언 타임</h2>
      {!isLoading && (
        <div className="advice">
          {data.message} <br /> - {data.author} -
        </div>
      )}
    </>
  );
}

export default Advice;
