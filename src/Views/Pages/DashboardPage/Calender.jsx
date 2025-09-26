import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Flex,
  Heading,
  Text,
  SimpleGrid,
  useColorModeValue,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Badge,
} from '@chakra-ui/react';

const Calender = () => {
  const bgColor = useColorModeValue('white', 'gray.800');
  const secondaryTextColor = useColorModeValue('gray.500', 'gray.400');

  // Sample booking data
  const bookings = [
    { id: 1, customer: 'John Doe', destination: 'Paris', date: '2025-05-10', amount: '$1200', status: 'Confirmed' },
    { id: 2, customer: 'Jane Smith', destination: 'Tokyo', date: '2025-05-11', amount: '$900', status: 'Pending' },
    { id: 3, customer: 'Alice Johnson', destination: 'London', date: '2025-05-10', amount: '$1100', status: 'Confirmed' },
  ];

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth(); // May is 4 (zero-based)
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const [selectedDate, setSelectedDate] = useState(null);
  const [daysArray, setDaysArray] = useState([]);

  useEffect(() => {
    const arr = [];
    for (let day = 1; day <= daysInMonth; day++) {
      arr.push(new Date(year, month, day));
    }
    setDaysArray(arr);
  }, [year, month]);

  const handleDateClick = (date) => {
    const iso = date.toISOString().split('T')[0]; // format: yyyy-mm-dd
    setSelectedDate(iso);
  };

  const filteredBookings = bookings.filter(booking => booking.date === selectedDate);

  return (
    <Container maxW="container.xl" p={4}>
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
          <Heading size="lg" color="blue.600">Calendar Dashboard</Heading>
          <Text color={secondaryTextColor}>Click a date to view bookings</Text>
        </Box>
      </Flex>

      {/* Calendar */}
      <Box mb={8}>
        <SimpleGrid columns={7} spacing={4}>
          {daysArray.map((day, idx) => {
            const isSelected = selectedDate === day.toISOString().split('T')[0];
            return (
              <Box
                key={idx}
                p={4}
                bg={isSelected ? 'blue.500' : bgColor}
                color={isSelected ? 'white' : 'inherit'}
                textAlign="center"
                borderRadius="md"
                boxShadow="sm"
                cursor="pointer"
                onClick={() => handleDateClick(day)}
              >
                {day.getDate()}
              </Box>
            );
          })}
        </SimpleGrid>
      </Box>

      {/* Booking Table */}
      <Box bg={bgColor} p={4} borderRadius="md" boxShadow="sm">
        <Heading size="md" mb={4}>
          Bookings for {selectedDate || '...'}
        </Heading>

        <TableContainer>
          <Table variant="simple">
            <Thead>
              <Tr>
                <Th>Booking ID</Th>
                <Th>Customer</Th>
                <Th>Destination</Th>
                <Th>Amount</Th>
                <Th>Status</Th>
              </Tr>
            </Thead>
            <Tbody>
              {filteredBookings.length > 0 ? (
                filteredBookings.map((booking) => (
                  <Tr key={booking.id}>
                    <Td>{booking.id}</Td>
                    <Td>{booking.customer}</Td>
                    <Td>{booking.destination}</Td>
                    <Td>{booking.amount}</Td>
                    <Td>
                      <Badge colorScheme={booking.status === 'Confirmed' ? 'green' : 'yellow'}>
                        {booking.status}
                      </Badge>
                    </Td>
                  </Tr>
                ))
              ) : (
                <Tr>
                  <Td colSpan="5" textAlign="center">
                    No bookings found for this date.
                  </Td>
                </Tr>
              )}
            </Tbody>
          </Table>
        </TableContainer>
      </Box>
    </Container>
  );
};

export default Calender;
