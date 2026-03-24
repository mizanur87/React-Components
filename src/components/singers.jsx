export default function Singers({ singer }) {
  return (
    <>
      <h1 className="mt-10">ID:{singer.id}</h1>
      <h3>Name: {singer.name}</h3>
      <p className="mb-10">Age: {singer.age}</p>
    </>
  );
}
