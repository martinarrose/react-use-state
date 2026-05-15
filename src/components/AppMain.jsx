import { useState } from "react";
import languages from "../assets/assets_react_tabs_ex/languages";
export default function AppMain() {
  const onItemCkicked = (title, description, index) => {
    // setVisible(!visible);
    /*  if (visible) {
      setVisible(false);
    } else {
      setVisible(true);
    } */
    setVisible(true);
    console.log(title, description);
    setTitle(title);
    setDescription(description);
    setTabActive(index);
  };
  const [visible, setVisible] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tabActive, setTabActive] = useState(null);
  return (
    <div className="main">
      <div className="lenguages">
        {languages.map((item, index) => {
          return (
            <button
              className={tabActive === index ? "active" : ""}
              onClick={() => {
                onItemCkicked(item.title, item.description, index);
              }}
            >
              {item.title}
            </button>
          );
        })}
        {visible && (
          <div className="lenguageDescription">
            <div className="title">{title}</div>
            <div className="description">{description}</div>
          </div>
        )}
      </div>
    </div>
  );
}
