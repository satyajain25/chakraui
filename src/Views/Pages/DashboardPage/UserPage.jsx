import React, { useState } from 'react';
import {
  Box,
  Heading,
  Text,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Badge,
  Button,
  HStack,
  VStack,
  Flex,
  Input,
  InputGroup,
  InputLeftElement,
  IconButton,
  useColorModeValue,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Select,
  Stat,
  StatLabel,
  StatNumber,
  StatGroup,
  SimpleGrid,
  Card,
  CardBody,
  Tooltip,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Avatar,
  Divider,
  Container
} from '@chakra-ui/react';
import { 
  FiSearch, 
  FiCalendar, 
  FiUsers, 
  FiMapPin, 
  FiMoreVertical, 
  FiFilter, 
  FiDownload, 
  FiCreditCard, 
  FiCheckCircle, 
  FiAlertCircle, 
  FiClock,
  FiChevronLeft,
  FiChevronRight,
  FiEye
} from 'react-icons/fi';
import { FaPlane, FaHotel, FaCar } from 'react-icons/fa';

// Mock data for user bookings
const bookingsData = [
  {
    id: 'BK-7829',
    customerName: 'Emma Johnson',
    avatar: '/api/placeholder/30/30',
    email: 'emma.j@example.com',
    destination: 'Paris, France',
    tripType: 'Flight + Hotel',
    bookingDate: '2025-04-28',
    travelDate: '2025-05-15',
    status: 'Confirmed',
    amount: 1240.50,
    paymentStatus: 'Paid'
  },
  {
    id: 'BK-7830',
    customerName: 'Michael Chen',
    avatar: '/api/placeholder/30/30',
    email: 'mchen@example.com',
    destination: 'Tokyo, Japan',
    tripType: 'Flight',
    bookingDate: '2025-04-29',
    travelDate: '2025-06-10',
    status: 'Pending',
    amount: 875.00,
    paymentStatus: 'Pending'
  },
  {
    id: 'BK-7831',
    customerName: 'Sarah Williams',
    avatar: '/api/placeholder/30/30',
    email: 'swilliams@example.com',
    destination: 'Bali, Indonesia',
    tripType: 'Complete Package',
    bookingDate: '2025-04-30',
    travelDate: '2025-05-20',
    status: 'Confirmed',
    amount: 2300.75,
    paymentStatus: 'Paid'
  },
  {
    id: 'BK-7832',
    customerName: 'David Miller',
    avatar: '/api/placeholder/30/30',
    email: 'dmiller@example.com',
    destination: 'Rome, Italy',
    tripType: 'Hotel',
    bookingDate: '2025-05-01',
    travelDate: '2025-06-05',
    status: 'Cancelled',
    amount: 650.00,
    paymentStatus: 'Refunded'
  },
  {
    id: 'BK-7833',
    customerName: 'Sophia Garcia',
    avatar: '/api/placeholder/30/30',
    email: 'sgarcia@example.com',
    destination: 'New York, USA',
    tripType: 'Flight + Car',
    bookingDate: '2025-05-03',
    travelDate: '2025-05-25',
    status: 'Confirmed',
    amount: 1875.25,
    paymentStatus: 'Paid'
  },
  {
    id: 'BK-7834',
    customerName: 'James Wilson',
    avatar: '/api/placeholder/30/30',
    email: 'jwilson@example.com',
    destination: 'Dubai, UAE',
    tripType: 'Complete Package',
    bookingDate: '2025-05-04',
    travelDate: '2025-07-15',
    status: 'Pending',
    amount: 3200.00,
    paymentStatus: 'Pending'
  }
];

// Helper function to get status color
const getStatusColor = (status) => {
  switch (status) {
    case 'Confirmed': return 'green';
    case 'Pending': return 'orange';
    case 'Cancelled': return 'red';
    default: return 'gray';
  }
}

// Helper function to get payment status color
const getPaymentStatusColor = (status) => {
  switch (status) {
    case 'Paid': return 'green';
    case 'Pending': return 'yellow';
    case 'Refunded': return 'blue';
    default: return 'gray';
  }
}

// Helper function to get trip type icon
const getTripTypeIcon = (type) => {
  switch (type) {
    case 'Flight': return <FaPlane size={16} />;
    case 'Hotel': return <FaHotel size={16} />;
    case 'Car': return <FaCar size={16} />;
    case 'Flight + Hotel': return <Flex><FaPlane size={16} /><FaHotel size={16} /></Flex>;
    case 'Flight + Car': return <Flex><FaPlane size={16} /><FaCar size={16} /></Flex>;
    case 'Complete Package': return <Flex><FaPlane size={16} /><FaHotel size={16} /><FaCar size={16} /></Flex>;
    default: return null;
  }
}

const UserPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const { isOpen, onOpen, onClose } = useDisclosure();
  
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const headerBg = useColorModeValue('gray.50', 'gray.700');
  
  const itemsPerPage = 5;
  
  // Filter bookings based on search query and status filter
  const filteredBookings = bookingsData.filter(booking => {
    const matchesSearch = 
      booking.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.destination.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || booking.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });
  
  // Paginate bookings
  const totalPages = Math.ceil(filteredBookings.length / itemsPerPage);
  const currentBookings = filteredBookings.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  
  // View booking details
  const viewBookingDetails = (booking) => {
    setSelectedBooking(booking);
    onOpen();
  };
  
  // Statistics data
  const stats = {
    totalBookings: bookingsData.length,
    confirmedBookings: bookingsData.filter(b => b.status === 'Confirmed').length,
    pendingBookings: bookingsData.filter(b => b.status === 'Pending').length,
    cancelledBookings: bookingsData.filter(b => b.status === 'Cancelled').length,
    totalRevenue: bookingsData.reduce((sum, booking) => sum + booking.amount, 0).toFixed(2)
  };
  
  return (
     <Container maxW="container.xxl" p={3 }  bg={useColorModeValue('gray.50', 'gray.900')}>
    <Box  mx="auto">
      <VStack  align="stretch">

      <Flex 
              justify="space-between" 
              align="center" 
              mb={2}     p={4} 
              bg={bgColor} 
              boxShadow="sm" 
              borderRadius="lg"
            >
        <Box>
                 <Heading size="lg" color="blue.600">User Dashboard</Heading>
                 {/* <Text color={secondaryTextColor}>Track performance and booking metrics</Text> */}
               </Box>
          <HStack>
          
            <Button leftIcon={<FiDownload />} colorScheme="blue" variant="outline">
              Export Data
            </Button>
          </HStack>
        </Flex>
        
        {/* Stats Overview */}
        <SimpleGrid columns={{ base: 1, md: 4 }} spacing={4}>
          <Card>
            <CardBody>
              <Stat>
                <StatLabel>Total Bookings</StatLabel>
                <StatNumber>{stats.totalBookings}</StatNumber>
              </Stat>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <Stat>
                <HStack>
                  <StatLabel>Confirmed</StatLabel>
                  <Badge colorScheme="green" variant="subtle" rounded="full">
                    {stats.confirmedBookings}
                  </Badge>
                </HStack>
                <HStack>
                  <StatLabel>Pending</StatLabel>
                  <Badge colorScheme="orange" variant="subtle" rounded="full">
                    {stats.pendingBookings}
                  </Badge>
                </HStack>
              </Stat>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <Stat>
                <StatLabel>Total Revenue</StatLabel>
                <StatNumber>${stats.totalRevenue}</StatNumber>
              </Stat>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <Stat>
                <StatLabel>Upcoming Travel</StatLabel>
                <StatNumber>Next 30 Days: {bookingsData.filter(b => 
                  new Date(b.travelDate) > new Date() && 
                  new Date(b.travelDate) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
                ).length}</StatNumber>
              </Stat>
            </CardBody>
          </Card>
        </SimpleGrid>
        
        {/* Search and Filters */}
        <Flex direction={{ base: "column", md: "row" }} gap={4} justify="space-between" align="center">
          <InputGroup maxW={{ base: "100%", md: "400px" }}>
            <InputLeftElement pointerEvents="none">
              <FiSearch size={20} color="gray.300" />
            </InputLeftElement>
            <Input 
              placeholder="Search bookings by name, ID or destination" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </InputGroup>
          
          <HStack>
            <Select 
              w="150px" 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Pending">Pending</option>
              <option value="Cancelled">Cancelled</option>
            </Select>
          </HStack>
        </Flex>
        
        {/* Bookings Table */}
        <Box
          borderWidth="1px"
          borderRadius="lg"
          borderColor={borderColor}
          overflow="hidden"
          bg={bgColor}
          boxShadow="sm"
        >
          <Table variant="simple">
            <Thead bg={headerBg}>
              <Tr>
                <Th>Booking ID</Th>
                <Th>Customer</Th>
                <Th>Destination</Th>
                <Th>Trip Details</Th>
                <Th>Travel Date</Th>
                <Th>Amount</Th>
                <Th>Status</Th>
                <Th width="50px"></Th>
              </Tr>
            </Thead>
            <Tbody>
              {currentBookings.map((booking) => (
                <Tr key={booking.id} _hover={{ bg: "gray.50" }}>
                  <Td fontWeight="medium">{booking.id}</Td>
                  <Td>
                    <HStack>
                      <Avatar size="sm" src={booking.avatar} name={booking.customerName} />
                      <Box>
                        <Text fontWeight="medium">{booking.customerName}</Text>
                        <Text fontSize="sm" color="gray.500">{booking.email}</Text>
                      </Box>
                    </HStack>
                  </Td>
                  <Td>
                    <HStack>
                      <FiMapPin size={16} />
                      <Text>{booking.destination}</Text>
                    </HStack>
                  </Td>
                  <Td>
                    <HStack>
                      {getTripTypeIcon(booking.tripType)}
                      <Text>{booking.tripType}</Text>
                    </HStack>
                  </Td>
                  <Td>
                    <HStack>
                      <FiCalendar size={16} />
                      <Text>{booking.travelDate}</Text>
                    </HStack>
                  </Td>
                  <Td fontWeight="medium">
                    <HStack>
                      <FiCreditCard size={16} />
                      <Text>${booking.amount.toFixed(2)}</Text>
                      <Badge colorScheme={getPaymentStatusColor(booking.paymentStatus)} size="sm">
                        {booking.paymentStatus}
                      </Badge>
                    </HStack>
                  </Td>
                  <Td>
                    <Badge 
                      colorScheme={getStatusColor(booking.status)} 
                      variant="subtle" 
                      px={2} 
                      py={1}
                      borderRadius="full"
                    >
                      {booking.status === 'Confirmed' && <FiCheckCircle size={12} style={{ marginRight: '4px' }} />}
                      {booking.status === 'Pending' && <FiClock size={12} style={{ marginRight: '4px' }} />}
                      {booking.status === 'Cancelled' && <FiAlertCircle size={12} style={{ marginRight: '4px' }} />}
                      {booking.status}
                    </Badge>
                  </Td>
                  <Td>
                    <HStack spacing={1}>
                      <Tooltip label="View Details">
                        <IconButton
                          icon={<FiEye size={16} />}
                          variant="ghost"
                          aria-label="View details"
                          size="sm"
                          onClick={() => viewBookingDetails(booking)}
                        />
                      </Tooltip>
                      <Menu>
                        <MenuButton
                          as={IconButton}
                          icon={<FiMoreVertical size={16} />}
                          variant="ghost"
                          aria-label="More options"
                          size="sm"
                        />
                        <MenuList>
                          <MenuItem>Edit Booking</MenuItem>
                          <MenuItem>Contact Customer</MenuItem>
                          <MenuItem>Send Itinerary</MenuItem>
                          <MenuItem color="red.500">Cancel Booking</MenuItem>
                        </MenuList>
                      </Menu>
                    </HStack>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
          
          {/* Pagination */}
          {totalPages > 1 && (
            <Flex justify="space-between" align="center" p={4} borderTopWidth="1px">
              <Text fontSize="sm" color="gray.600">
                Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredBookings.length)} of {filteredBookings.length} bookings
              </Text>
              <HStack>
                <IconButton
                  icon={<FiChevronLeft size={16} />}
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                  aria-label="Previous page"
                  size="sm"
                />
                <Text fontSize="sm">Page {currentPage} of {totalPages}</Text>
                <IconButton
                  icon={<FiChevronRight size={16} />}
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(currentPage + 1)}
                  aria-label="Next page"
                  size="sm"
                />
              </HStack>
            </Flex>
          )}
        </Box>
      </VStack>
      
      {/* Booking Details Modal */}
      {selectedBooking && (
        <Modal isOpen={isOpen} onClose={onClose} size="lg">
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>
              <HStack>
                <Text>Booking {selectedBooking.id}</Text>
                <Badge colorScheme={getStatusColor(selectedBooking.status)}>
                  {selectedBooking.status}
                </Badge>
              </HStack>
            </ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <Tabs>
                <TabList>
                  <Tab>Customer Info</Tab>
                  <Tab>Trip Details</Tab>
                  <Tab>Payment</Tab>
                </TabList>
                
                <TabPanels>
                  <TabPanel>
                    <VStack align="start" spacing={4}>
                      <HStack spacing={4} width="full">
                        <Avatar size="lg" name={selectedBooking.customerName} src={selectedBooking.avatar} />
                        <Box>
                          <Heading size="md">{selectedBooking.customerName}</Heading>
                          <Text color="gray.600">{selectedBooking.email}</Text>
                        </Box>
                      </HStack>
                      
                      <Divider />
                      
                      <SimpleGrid columns={2} spacing={4} width="full">
                        <Box>
                          <Text fontWeight="bold">Booking Date</Text>
                          <Text>{selectedBooking.bookingDate}</Text>
                        </Box>
                        <Box>
                          <Text fontWeight="bold">Booking ID</Text>
                          <Text>{selectedBooking.id}</Text>
                        </Box>
                      </SimpleGrid>
                    </VStack>
                  </TabPanel>
                  
                  <TabPanel>
                    <VStack align="start" spacing={4}>
                      <Box width="full">
                        <Text fontWeight="bold">Destination</Text>
                        <HStack>
                          <FiMapPin size={18} />
                          <Text>{selectedBooking.destination}</Text>
                        </HStack>
                      </Box>
                      
                      <Divider />
                      
                      <Box width="full">
                        <Text fontWeight="bold">Trip Type</Text>
                        <HStack>
                          {getTripTypeIcon(selectedBooking.tripType)}
                          <Text>{selectedBooking.tripType}</Text>
                        </HStack>
                      </Box>
                      
                      <Divider />
                      
                      <SimpleGrid columns={2} spacing={4} width="full">
                        <Box>
                          <Text fontWeight="bold">Travel Date</Text>
                          <Text>{selectedBooking.travelDate}</Text>
                        </Box>
                        <Box>
                          <Text fontWeight="bold">Return Date</Text>
                          <Text>Not specified</Text>
                        </Box>
                      </SimpleGrid>
                    </VStack>
                  </TabPanel>
                  
                  <TabPanel>
                    <VStack align="start" spacing={4}>
                      <SimpleGrid columns={2} spacing={4} width="full">
                        <Box>
                          <Text fontWeight="bold">Total Amount</Text>
                          <Text fontSize="xl">${selectedBooking.amount.toFixed(2)}</Text>
                        </Box>
                        <Box>
                          <Text fontWeight="bold">Payment Status</Text>
                          <Badge colorScheme={getPaymentStatusColor(selectedBooking.paymentStatus)}>
                            {selectedBooking.paymentStatus}
                          </Badge>
                        </Box>
                      </SimpleGrid>
                      
                      <Divider />
                      
                      <Box width="full">
                        <Text fontWeight="bold">Payment Method</Text>
                        <HStack>
                          <FiCreditCard size={18} />
                          <Text>Credit Card (xxxx-xxxx-xxxx-4321)</Text>
                        </HStack>
                      </Box>
                    </VStack>
                  </TabPanel>
                </TabPanels>
              </Tabs>
            </ModalBody>
            
            <ModalFooter>
              <Button colorScheme="blue" mr={3}>Edit Booking</Button>
              <Button variant="ghost" onClick={onClose}>Close</Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      )}
    </Box>
    </Container>
  );
};

export default UserPage;