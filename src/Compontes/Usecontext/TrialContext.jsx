// import { createContext, useState } from "react";

// export const UserData = createContext();

// export const TrialProvider = ({ children }) => {
//   const [selectedTrial, setSelectedTrial] = useState([]);
//   const name = "abbas";
//   const address = "Bara Durushkhela";

//   const handleTrail = (trail) => {
//     setSelectedTrial((prev) => {
//       const updated = [...prev, trail];
      

//       console.log(updated, "selected trail");
//       return updated;
//     });
//   };

//   return (
//     <UserData.Provider value={{ selectedTrial, handleTrail, name, address }}>
//       {children}
//     </UserData.Provider>
//   );
// };
// src/Components/Usecontext/TrialContext.jsx
import { createContext, useState } from "react";

export const UserData = createContext();

const TrialContext = ({ children }) => {
  const [selectedTrial, setSelectedTrial] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);

  const handleTrail = (trail) => {
    setSelectedTrial((prev) => [...prev, trail]);

    // Convert price string to number and add to total
    const priceValue = Number(trail.price.replace("$", ""));
    setTotalPrice((prev) => prev + priceValue);
  };

  const name = "abbas";
  const address = "Bara Durushkhela";

  return (
    <UserData.Provider value={{ selectedTrial, name, address, handleTrail, totalPrice }}>
      {children}
    </UserData.Provider>
  );
};

export default TrialContext;
