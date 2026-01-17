// import { Box, Button, Grid, List, Stack, Typography } from "@mui/material";
// import { useState, createContext } from "react";

// export const UserData = createContext();

// const FirstTrial = ({ children }) => {
//   const [selectedTrial, setSelectedTrial] = useState([]);

//   const Name = [
//     { title: "Half Day SnowShoe", details: "Offered Daily", price: "$80" },
//     { title: "Full Day Ski Adventure", details: "Offered Weekends", price: "$120" },
//     { title: "Mountain Hike", details: "Every Saturday", price: "$90" },
//     { title: "Night Snow Trek", details: "Fridays Only", price: "$100" },
//   ];

//   const handleTrail = (trail) => {
//     setSelectedTrial((prev) => {
//       const updated = [...prev, trail];
//       console.log(updated, "selected trail");
//       return updated;
//     });
//   };

//   const name = "abbas";
//   const address = "Bara Durushkhela";

//   return (
//     <>
//       <UserData.Provider value={{ selectedTrial, name, address }}>
//         {children}
//       </UserData.Provider>

//       <Grid container spacing={0}>
//         {/* LEFT SIDE IMAGE */}
//         <Grid item md={5} xs={12} sx={{ border: "1px solid black" }}>
//           <Box>
//             <img
//               src="/assets/images/first.jpg"
//               alt="Adventure"
//               style={{
//                 width: "100%",
//                 height: "100%",
//                 objectFit: "cover",
//                 objectPosition: "center",
//               }}
//             />
//           </Box>
//         </Grid>

//         {/* RIGHT SIDE CONTENT */}
//         <Grid item md={7} xs={12} sx={{ bgcolor: "black", color: "white" }}>
//           <Stack spacing={4} sx={{ p: 4 }}>
//             <Typography variant="h3" sx={{ textAlign: "center", fontWeight: 300 }}>
//               Our Trials
//             </Typography>

//             {Name.map((trial, index) => (
//               <List
//                 key={index}
//                 sx={{
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent: "space-between",
//                   borderBottom: "1px solid gray",
//                   pb: 1,
//                 }}
//               >
//                 <Box>
//                   <Typography variant="h6">{trial.title}</Typography>
//                   <Typography variant="body2">{trial.details}</Typography>
//                   <Typography variant="body2">{trial.price}</Typography>
//                 </Box>
//                 <Box>
//                   <Button
//                     variant="contained"
//                     sx={{
//                       backgroundColor: "red",
//                       color: "white",
//                       "&:hover": { backgroundColor: "darkred" },
//                     }}
//                     onClick={() => handleTrail(trial)}
//                   >
//                     Book Now
//                   </Button>
//                 </Box>
//               </List>
//             ))}
//           </Stack>
//         </Grid>
//       </Grid>
//     </>
//   );
// };

// export default FirstTrial;

import { Box, Button, Grid, List, Stack, Typography } from "@mui/material";
import { useContext } from "react";
import { UserData } from "./TrialContext";
// import { UserData } from "./trialcontext"; // updated import

const FirstTrial = () => {
  const { handleTrail } = useContext(UserData);

  const Name = [
    { title: "Half Day SnowShoe", details: "Offered Daily", price: "$80" },
    { title: "Full Day Ski Adventure", details: "Offered Weekends", price: "$120" },
    { title: "Mountain Hike", details: "Every Saturday", price: "$90" },
    { title: "Night Snow Trek", details: "Fridays Only", price: "$100" },
  ];

  return (
    <Grid container spacing={0} textAlign={"center"} justifyContent={"center"}>
      <Grid item md={5} xs={12} sx={{ border: "1px solid black" }}>
        <Box>
          <img
            src="/assets/images/first.jpg"
            alt="Adventure"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
          />
        </Box>
      </Grid>

      <Grid item md={7} xs={12} sx={{ bgcolor: "black", color: "white" }}>
        <Stack spacing={4} sx={{ p: 4 }}>
          <Typography variant="h3" sx={{ textAlign: "center", fontWeight: 300 }}>
            Our Trials
          </Typography>

          {Name.map((trial, index) => (
            <List
              key={index}
              sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid gray", pb: 1 }}
            >
              <Box>
                <Typography variant="h6">{trial.title}</Typography>
                <Typography variant="body2">{trial.details}</Typography>
                <Typography variant="body2">{trial.price}</Typography>
              </Box>
              <Box>
                <Button
                  variant="contained"
                  sx={{ backgroundColor: "red", color: "white", "&:hover": { backgroundColor: "darkred" } }}
                  onClick={() => handleTrail(trial)}
                >
                  Book Now
                </Button>
              </Box>
            </List>
          ))}
        </Stack>
      </Grid>
    </Grid>
  );
};

export default FirstTrial;
