// import { Container, selectClasses, Typography } from "@mui/material";
// import React, { useContext, useState } from "react";
// import { UserData } from "./TrialContext";
// // import { UserData } from "./FirstTrial";

// const Scard = () => {
//   const { selectedTrial, name } = useContext(UserData);

   


  
  

//   return (
//     <Container
//       sx={{
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         flexDirection: "column",
//         height: "max-content",
//         width: "max-content",
//         bgcolor: "lightGray",
//         marginTop: "40px",
//       }}
//     >
//       <Typography variant="h6">User: {name}</Typography>

//       <div >
//         {selectedTrial.map((item, i) => (
//           <>
//           <Typography key={i} variant="h6">
//              {item.title}
//           </Typography>

//           <Typography key={i} variant="h6">
//             {item.price}
//           </Typography>
          

//           </>
          
//         ))}
//       </div>
//     </Container>
//   );
// };

// export default Scard;


import { Container, Typography } from "@mui/material";
import React, { useContext } from "react";
import { UserData } from "./TrialContext";

const Scard = () => {
  const { selectedTrial, name, totalPrice } = useContext(UserData);

  return (
    <Container
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        height: "max-content",
        width: "max-content",
        bgcolor: "lightGray",
        marginTop: "40px",
        p: 3,
        borderRadius: 2,
      }}
    >
      <Typography variant="h6" sx={{ mb: 2 }}>
        User: {name}
      </Typography>

      {selectedTrial.length > 0 ? (
        <>
          {selectedTrial.map((item, i) => (
            <div key={i} style={{ textAlign: "center", marginBottom: "8px" }}>
              <Typography variant="subtitle1">{item.title}</Typography>
              <Typography variant="body2">{item.price}</Typography>
            </div>
          ))}

          <Typography variant="h6" sx={{ mt: 2, color: "green" }}>
            Total Price: ${totalPrice}
          </Typography>
        </>
      ) : (
        <Typography variant="body2">No trials selected yet.</Typography>
      )}
    </Container>
  );
};

export default Scard;
