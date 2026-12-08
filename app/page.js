const names = ["Filipe", "Renata", "Oliver", "Lily", "Miki"];

export default function Home() {
  return (
    <ul>
      {names.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}
