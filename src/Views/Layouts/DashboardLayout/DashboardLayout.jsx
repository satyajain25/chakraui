import { Box } from "@chakra-ui/react";
import { Header, Sidebar, Footer } from "../../Components";
// import { DashboardPage,Analytics } from "../../Pages";
import { Outlet } from 'react-router-dom';
const DashboardLayout = () => {
  return (
    <Box>
      <Box
        display={{ base: "none", md: "block" }}
        position="fixed"
        top="0"
        left="0"
        width="230px"
        height="100vh"
        zIndex="1000"
        bg="white"
        boxShadow="md"
      >
        <Sidebar />
      </Box>

      <Box display={{ base: "block", md: "none" }}>
        <Sidebar />
      </Box>

      <Box
        position="fixed"
        top={{ base: "auto", md: "0px" }}
        left={{ base: "0px", md: "0px" }}
        right="0"
        zIndex="900"
        bg="transparent"
      >
        <Header />
      </Box>

      <Box ml={{ base: 0, md: "250px" }} mt={{ base: "0px", md: "80px" }} transition="all 0.2s">
        <Outlet />
      </Box>
      <Box
        position="sticky"
        bottom="0"
        left="0"
        width="100%"
        height="0px"
        zIndex="1000"
        bg="white"
        boxShadow="0 -2px 10px rgba(0,0,0,0.1)"
      >
        <Footer />
      </Box>
    </Box>
  );
};

export default DashboardLayout;
