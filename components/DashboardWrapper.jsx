
// import { useState } from "react";
// import { StyleSheet, View } from "react-native";
// import MenuToggleButton from "./MenuToggleButton";

// const DashboardWrapper = ({ children }) => {
//   const [open, setOpen] = useState(false);

//   return (
//     <View style={styles.wrapper}>
//       <MenuToggleButton isOpen={open} onToggle={() => setOpen(!open)} />
//       {/* Ensure children also take the full height */}
//       <View style={styles.childrenWrapper}>{children}</View>
//     </View>
//   );
// };

// export default DashboardWrapper;

// const styles = StyleSheet.create({
//   wrapper: {
//     flex: 1,  // Ensure the wrapper takes the full screen height
//   },
//   childrenWrapper: {
//     flex: 1,  // Ensures the child components also take the full screen height
//   },
// });

import { useState } from "react";
import { StyleSheet, View } from "react-native";
import MenuToggleButton from "./MenuToggleButton";

const DashboardWrapper = ({ children, showMenuToggle = true }) => {
  const [open, setOpen] = useState(false);

  return (
    <View style={styles.wrapper}>
      {/* Render menu toggle only if showMenuToggle is true */}
      {showMenuToggle && (
        <MenuToggleButton isOpen={open} onToggle={() => setOpen(!open)} />
      )}

      {/* Ensure children also take the full height */}
      <View style={styles.childrenWrapper}>{children}</View>
    </View>
  );
};

export default DashboardWrapper;

const styles = StyleSheet.create({
  wrapper: {
    flex: 1, // Ensure the wrapper takes the full screen height
  },
  childrenWrapper: {
    flex: 1, // Ensures the child components also take the full screen height
  },
});

