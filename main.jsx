import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import MyCar from './Components/useStateHook';
import Timer from './Components/useEffectHook';
import Component1 from './Components/useContextHook';
import NameTitle from './Components/useEffectLoad';

function FavoriteColor() {
  const [color, setColor] = useState("red");

  return (
    <>
      <h1>My favorite color is {color}!</h1>
      <button
        type="button"
        onClick={() => setColor("blue")}
      >Blue</button>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <>
  <FavoriteColor />
  <MyCar />
  <Timer />
  <Component1 />
  <NameTitle />
  
  </>
);
