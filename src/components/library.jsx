export default function Library({ books }) {
  return (
    <div className="container mx-auto ">
      <h2 className="font-bold text-[50px] text-center ">
        Our national library
      </h2>
      <p className=" text-[20px] text-center ">Address: </p>
      <p className=" font-bold text-[20px] text-center text-lime-400">
        Total :{books.length}
      </p>
      <ul>{books.map}</ul>
    </div>
  );
}
