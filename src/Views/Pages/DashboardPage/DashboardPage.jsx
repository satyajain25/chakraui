
import React from 'react';
import {
  Box, Breadcrumb,
  BreadcrumbItem,
  useColorModeValue,
  BreadcrumbLink, Heading, Text, Flex,
  Container,
} from "@chakra-ui/react";
import { FaPlane, FaGlobeAmericas, FaChartLine, FaUsers } from 'react-icons/fa';
import { BlockDashboard, GraphComponent } from "../../Components/index.js";
import { ChevronRightIcon } from '@chakra-ui/icons';
const DashboardPage = () => {
  // Custom data for the Travel Dashboard
  const travelCardData = [
    {
      title: 'Total Bookings',
      value: '1,284',
      change: 12.5,
      period: 'from last month',
      icon: FaPlane,
      color: 'blue'
    },
    {
      title: 'Revenue',
      value: '$38,290',
      change: 8.2,
      period: 'from last month',
      icon: FaChartLine,
      color: 'green'
    },
    {
      title: 'Active Users',
      value: '6,782',
      change: -2.4,
      period: 'from last month',
      icon: FaUsers,
      color: 'purple'
    },
    {
      title: 'Destinations',
      value: '46',
      change: 4,
      period: 'new this month',
      icon: FaGlobeAmericas,
      color: 'orange'
    }
  ];



  // Sample data for charts
  const bookingData = [
    { month: 'Jan', hotel: 65, flight: 42, car: 23, activity: 35 },
    { month: 'Feb', hotel: 59, flight: 39, car: 18, activity: 27 },
    { month: 'Mar', hotel: 80, flight: 58, car: 29, activity: 43 },
    { month: 'Apr', hotel: 81, flight: 56, car: 24, activity: 38 },
    { month: 'May', hotel: 56, flight: 67, car: 30, activity: 45 },
    { month: 'Jun', hotel: 55, flight: 88, car: 35, activity: 57 },
    { month: 'Jul', hotel: 72, flight: 99, car: 45, activity: 66 },
  ];

  const destinationData = [
    { name: 'Europe', value: 35 },
    { name: 'North America', value: 25 },
    { name: 'Asia', value: 20 },
    { name: 'Australia', value: 10 },
    { name: 'Africa', value: 5 },
    { name: 'South America', value: 5 },
  ];

  const revenueData = [
    { month: 'Jan', value: 4000 },
    { month: 'Feb', value: 3800 },
    { month: 'Mar', value: 5000 },
    { month: 'Apr', value: 4780 },
    { month: 'May', value: 5890 },
    { month: 'Jun', value: 6390 },
    { month: 'Jul', value: 7490 },
  ];

  const customerSatisfactionData = [
    { category: 'Excellent', value: 40 },
    { category: 'Good', value: 30 },
    { category: 'Average', value: 15 },
    { category: 'Poor', value: 10 },
    { category: 'Very Poor', value: 5 },
  ];

  const cardBgColor = useColorModeValue('white', 'gray.800');
  const subtitleColor = useColorModeValue('gray.500', 'gray.400');

  return (
    <Container maxW="container.xxl" p={4} bg={useColorModeValue('gray.50', 'gray.900')} minH="100vh">
      {/* Header  */}
      <Flex
        justify="space-between"
        align="center"
        mb={6}
        p={4}
        bg={cardBgColor}
        boxShadow="sm"
        borderRadius="lg"
      >
        <Box>
          <Heading size="lg" color="blue.600">Travel Dashboard</Heading>
          <Text color={subtitleColor}>Track performance and booking metrics</Text>
        </Box>
        <Breadcrumb
          separator={<ChevronRightIcon color="gray.500" />}
          display={{ base: "none", md: "flex" }}
        >
          <BreadcrumbItem>
            <BreadcrumbLink href="#" fontSize="sm">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem isCurrentPage>
            <BreadcrumbLink href="#" fontSize="sm" fontWeight="medium">
              Dashboard
            </BreadcrumbLink>
          </BreadcrumbItem>
        </Breadcrumb>
      </Flex>

      <BlockDashboard
        dashboardData={travelCardData}
      />

      <GraphComponent
        customerSatisfactionData={customerSatisfactionData}
        revenueData={revenueData}
        destinationData={destinationData}
        bookingData={bookingData} />
    </Container>
  );
};

export default DashboardPage;