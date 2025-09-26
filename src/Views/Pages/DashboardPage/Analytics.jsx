import React from 'react';
import { useState } from 'react';
import {
  Box,
  Container,
  Flex,
  Heading,
  Text,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  Select,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Badge,
  Card,
  CardHeader,
  CardBody,
  Button,
  useColorModeValue,
  IconButton
} from '@chakra-ui/react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
// Import react-icons
import {
  FiTrendingUp,
  FiActivity,
  FiGlobe,
  FiBarChart2,
  FiRefreshCw,
} from 'react-icons/fi';

import { BsStars } from 'react-icons/bs';
import { BlockDashboard } from '../../Components';
import { FaPlane, FaGlobeAmericas, FaChartLine, FaUsers } from 'react-icons/fa';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('monthly');

  const bgColor = useColorModeValue('white', 'gray.800');
  const textColor = useColorModeValue('gray.800', 'white');
  const secondaryTextColor = useColorModeValue('gray.500', 'gray.400');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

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

  const monthlyRevenueData = [
    { name: 'Jan', revenue: 48000, bookings: 310 },
    { name: 'Feb', revenue: 52000, bookings: 340 },
    { name: 'Mar', revenue: 61000, bookings: 380 },
    { name: 'Apr', revenue: 65000, bookings: 410 },
    { name: 'May', revenue: 72000, bookings: 450 },
    { name: 'Jun', revenue: 80000, bookings: 520 },
  ];

  const destinationData = [
    { name: 'Paris', value: 25 },
    { name: 'Tokyo', value: 20 },
    { name: 'New York', value: 18 },
    { name: 'Bali', value: 15 },
    { name: 'London', value: 12 },
    { name: 'Others', value: 10 },
  ];

  const packageTypeData = [
    { name: 'Premium', bookings: 210 },
    { name: 'Standard', bookings: 350 },
    { name: 'Budget', bookings: 180 },
    { name: 'Custom', bookings: 120 },
  ];

  const recentBookings = [
    { id: 'B-7821', customer: 'Emma Thompson', destination: 'Maldives', package: 'Premium', amount: '$3,200', status: 'Confirmed' },
    { id: 'B-7820', customer: 'James Wilson', destination: 'Barcelona', package: 'Standard', amount: '$1,800', status: 'Pending' },
    { id: 'B-7819', customer: 'Sophia Chen', destination: 'Tokyo', package: 'Custom', amount: '$2,600', status: 'Confirmed' },
    { id: 'B-7818', customer: 'Michael Brown', destination: 'Paris', package: 'Budget', amount: '$1,200', status: 'Confirmed' },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82ca9d'];

  return (
    <Container maxW="container.xxl" p={4} bg={useColorModeValue('gray.50', 'gray.900')} minH="100vh">

      {/* Header */}
      <Flex
        justify="space-between"
        align="center"
        mb={6}
        p={4}
        bg={bgColor}
        boxShadow="sm"
        borderRadius="lg"
      >
        <Box>
          <Heading size="lg" color="blue.600">Travel Analytics Dashboard</Heading>
          <Text color={secondaryTextColor}>Track performance and booking metrics</Text>
        </Box>
        <Flex align="center" gap={4}>
          <Select
            w="120px"
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            focusBorderColor="blue.500"
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
          </Select>
          <IconButton
            aria-label="Refresh data"
            icon={<FiRefreshCw />}
            colorScheme="blue"
            variant="ghost"
            size="md"
          />
        </Flex>
      </Flex>

      {/* Key Stats */}
      <BlockDashboard
        dashboardData={travelCardData}
      />

      {/* Charts Section */}
      <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6} mb={8}>
        {/* Revenue & Bookings Chart */}
        <Card boxShadow="md" h="full">
          <CardHeader pb={0}>
            <Flex justify="space-between" align="center">
              <Flex align="center">
                <FiTrendingUp color="var(--chakra-colors-blue-600)" size={20} />
                <Heading size="md" ml={2}>Revenue & Bookings Trend</Heading>
              </Flex>
              <Badge colorScheme="blue" borderRadius="full" px={3} py={1}>
                {timeRange.charAt(0).toUpperCase() + timeRange.slice(1)}
              </Badge>
            </Flex>
          </CardHeader>
          <CardBody>
            <Box h="300px">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={monthlyRevenueData}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke={useColorModeValue('#f0f0f0', '#444')} />
                  <XAxis dataKey="name" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Legend />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="revenue"
                    stroke="#4f46e5"
                    strokeWidth={2}
                    activeDot={{ r: 8 }}
                    name="Revenue ($)"
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="bookings"
                    stroke="#10b981"
                    strokeWidth={2}
                    name="Bookings"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </CardBody>
        </Card>

        {/* Top Destinations Chart */}
        <Card boxShadow="md" h="full">
          <CardHeader pb={0}>
            <Flex justify="space-between" align="center">
              <Flex align="center">
                <FiGlobe color="var(--chakra-colors-green-600)" size={20} />
                <Heading size="md" ml={2}>Top Destinations</Heading>
              </Flex>
              <Badge colorScheme="green" borderRadius="full" px={3} py={1}>
                Popular
              </Badge>
            </Flex>
          </CardHeader>
          <CardBody>
            <Box h="300px">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={destinationData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {destinationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Box>
          </CardBody>
        </Card>
      </SimpleGrid>

      <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6} mb={8}>
        {/* Package Bookings Chart */}
        <Card boxShadow="md" h="full">
          <CardHeader pb={0}>
            <Flex justify="space-between" align="center">
              <Flex align="center">
                <FiBarChart2 color="var(--chakra-colors-purple-600)" size={20} />
                <Heading size="md" ml={2}>Package Bookings</Heading>
              </Flex>
              <Badge colorScheme="purple" borderRadius="full" px={3} py={1}>
                Analysis
              </Badge>
            </Flex>
          </CardHeader>
          <CardBody>
            <Box h="300px">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={packageTypeData}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke={useColorModeValue('#f0f0f0', '#444')} />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="bookings" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </CardBody>
        </Card>

        {/* Recent Bookings Table */}
        <Card boxShadow="md" h="full">
          <CardHeader pb={0}>
            <Flex justify="space-between" align="center">
              <Flex align="center">
                <BsStars color="var(--chakra-colors-blue-600)" size={20} />
                <Heading size="md" ml={2}>Recent Bookings</Heading>
              </Flex>
              <Badge colorScheme="blue" borderRadius="full" px={3} py={1}>
                Latest
              </Badge>
            </Flex>
          </CardHeader>
          <CardBody>
            <TableContainer>
              <Table variant="simple" size="sm">
                <Thead>
                  <Tr>
                    <Th>ID</Th>
                    <Th>Customer</Th>
                    <Th>Destination</Th>
                    <Th>Package</Th>
                    <Th isNumeric>Amount</Th>
                    <Th>Status</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {recentBookings.map((booking) => (
                    <Tr key={booking.id} _hover={{ bg: useColorModeValue('gray.50', 'gray.700') }}>
                      <Td color="blue.500" fontWeight="medium">{booking.id}</Td>
                      <Td>{booking.customer}</Td>
                      <Td>{booking.destination}</Td>
                      <Td>{booking.package}</Td>
                      <Td isNumeric fontWeight="medium">{booking.amount}</Td>
                      <Td>
                        <Badge
                          colorScheme={booking.status === 'Confirmed' ? 'green' : 'yellow'}
                          borderRadius="full"
                        >
                          {booking.status}
                        </Badge>
                      </Td>
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            </TableContainer>
            <Flex justify="center" mt={4}>
              <Button colorScheme="blue" variant="outline" size="sm" rightIcon={<FiActivity />}>
                View All Bookings
              </Button>
            </Flex>
          </CardBody>
        </Card>
      </SimpleGrid>
    </Container>
  );
};

export default Analytics;