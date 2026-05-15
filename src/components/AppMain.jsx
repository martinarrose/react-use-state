import languages from "../assets/assets_react_tabs_ex/languages";
export default function AppMain() {
  const asd = (title, description) => {
    console.log(title, description);
  };

  return (
    <div className="main">
      <div className="lenguages">
        {languages.map((item) => {
          return <button onClick={() => asd(item)}>{item.title}</button>;
        })}
      </div>
    </div>
  );
}
