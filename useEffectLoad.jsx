import { useState, useEffect } from 'react';

function NameTitle() {
  const [name, setName] = useState("");

  useEffect(() => {
    document.title = name ? `Hello ${name}` : "My App";
  }, [name]);

  return (
    <div>
      <input
        type="text"
        placeholder="Enter your name"
        onChange={(e) => setName(e.target.value)}
      />
    </div>
  );
}

export default NameTitle;
