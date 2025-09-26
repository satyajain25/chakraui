import React from 'react';
import {
  Box,
  Grid,
  GridItem,
  Heading,
  useColorModeValue
} from '@chakra-ui/react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from 'recharts';


const COLORS = ['#4299E1', '#48BB78', '#ECC94B', '#F56565', '#9F7AEA', '#ED64A6'];

const GraphComponent = ({ customerSatisfactionData, revenueData, destinationData, bookingData }) => {
  const bgColor = useColorModeValue('gray.50', 'gray.800');
  const cardBgColor = useColorModeValue('white', 'gray.700');

  return (
    <Box bg={bgColor} p={6} borderRadius="lg" boxShadow="lg">
      <Grid templateColumns={{ base: "repeat(1, 1fr)", md: "repeat(2, 1fr)" }} gap={6}>
        {/* Booking Trends Chart */}
        <GridItem>
          <Box bg={cardBgColor} p={4} borderRadius="lg" boxShadow="md" h="full">
            <Heading as="h2" size="md" mb={4}>
              Booking Trends
            </Heading>
            <Box height="300px">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={bookingData}>
                  <defs>
                    <linearGradient id="colorHotel" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#8884d8" stopOpacity={0.1} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="hotel"
                    stroke="#8884d8"
                    strokeWidth={2}
                    activeDot={{ r: 8 }}
                    fill="url(#colorHotel)"
                  />
                  <Line type="monotone" dataKey="flight" stroke="#82ca9d" strokeWidth={2} />
                  <Line type="monotone" dataKey="car" stroke="#ff7300" strokeWidth={2} />
                  <Line type="monotone" dataKey="activity" stroke="#3182CE" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </Box>
        </GridItem>

        {/* Popular Destinations Chart */}
        <GridItem>
          <Box bg={cardBgColor} p={4} borderRadius="lg" boxShadow="md" h="full">
            <Heading as="h2" size="md" mb={4}>
              Popular Destinations
            </Heading>
            <Box height="300px">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={destinationData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    fill="#8884d8"
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {destinationData?.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Box>
          </Box>
        </GridItem>

        {/* Revenue Chart */}
        <GridItem>
          <Box bg={cardBgColor} p={4} borderRadius="lg" boxShadow="md" h="full">
            <Heading as="h2" size="md" mb={4}>
              Monthly Revenue
            </Heading>
            <Box height="300px">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4299E1" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#4299E1" stopOpacity={0.1} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`$${value}`, 'Revenue']} />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#4299E1"
                    fill="url(#colorRevenue)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </Box>
        </GridItem>

        {/* Customer Satisfaction Chart */}
        <GridItem>
          <Box bg={cardBgColor} p={4} borderRadius="lg" boxShadow="md" h="full">
            <Heading as="h2" size="md" mb={4}>
              Customer Satisfaction
            </Heading>
            <Box height="300px">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={customerSatisfactionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" radius={[5, 5, 0, 0]}>
                    {customerSatisfactionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Box>
        </GridItem>
      </Grid>
    </Box>
  );
};

export default GraphComponent;