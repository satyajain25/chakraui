import React from 'react';
import {
  Container,
  Heading,
  Text,
  SimpleGrid,
  Stack,
  Avatar,
  Divider,
  HStack,
  VStack,
  Card,
  CardBody,
  Stat,
  StatLabel,
  StatNumber,
  List,
  ListItem,
  ListIcon,
  useColorModeValue
} from '@chakra-ui/react';
import {
  FiMail,
  FiCalendar,
  FiClock,
  FiMapPin,
  FiPhone,
} from 'react-icons/fi';

const ProfilePage = () => {

  const adminData = {
    name: "Alex Rodriguez",
    role: "Senior Administrator",
    email: "alex.rodriguez@company.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    avatar: "/api/placeholder/100/100",
    created: "January 15, 2023",
    lastLogin: "May 8, 2025 • 09:35 AM",
    permissions: ["User Management", "System Configuration", "Analytics Dashboard", "Financial Reports"],
    recentActivity: [
      { action: "Updated system settings", time: "Today, 08:15 AM" },
      { action: "Approved new user accounts", time: "Yesterday, 06:30 PM" },
      { action: "Generated monthly report", time: "May 6, 2025, 11:22 AM" },
      { action: "Modified user permissions", time: "May 5, 2025, 02:45 PM" }
    ]
    
  };

  const bgColor = useColorModeValue('white', 'gray.800');
  const subtleColor = useColorModeValue('gray.600', 'gray.400');

  return (
    <Container maxW="container.xl" py={6}>
      <Heading size="lg" mb={6} color="blue.600">Admin Profile</Heading>
      
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
        <Card bg={bgColor} boxShadow="md" borderRadius="lg">
          <CardBody>
            <VStack spacing={4} align="center">
              <Avatar 
                size="xl" 
                color="white"
                bgColor="blue.600"
                name={adminData.name} 
                src={adminData.avatar}
                mb={2}
              />
              <Heading size="md">{adminData.name}</Heading>
             
              
              <Divider my={2} />
              
              <List spacing={3} width="full">
                <ListItem>
                  <HStack>
                    <ListIcon as={FiMail} color="blue.500" />
                    <Text>{adminData.email}</Text>
                  </HStack>
                </ListItem>
                <ListItem>
                  <HStack>
                    <ListIcon as={FiPhone} color="blue.500" />
                    <Text>{adminData.phone}</Text>
                  </HStack>
                </ListItem>
                <ListItem>
                  <HStack>
                    <ListIcon as={FiMapPin} color="blue.500" />
                    <Text>{adminData.location}</Text>
                  </HStack>
                </ListItem>
              </List>
              
             
            </VStack>
          </CardBody>
        </Card>
        
        {/* Account Info Card */}
        <Card bg={bgColor} boxShadow="md" borderRadius="lg">
          <CardBody>
            <Heading size="md" mb={4}>Account Information</Heading>
            
            <Stack spacing={4}>
              <Stat>
                <StatLabel color={subtleColor}>
                  <HStack>
                    <FiCalendar />
                    <Text>Account Created</Text>
                  </HStack>
                </StatLabel>
                <StatNumber fontSize="md">{adminData.created}</StatNumber>
              </Stat>
              
              <Stat>
                <StatLabel color={subtleColor}>
                  <HStack>
                    <FiClock />
                    <Text>Last Login</Text>
                  </HStack>
                </StatLabel>
                <StatNumber fontSize="md">{adminData.lastLogin}</StatNumber>
              </Stat>
              
              <Divider />
              
            
          
              
            
            </Stack>
          </CardBody>
        </Card>
        
        
      </SimpleGrid>
      
      
    </Container>
  );
};

export default ProfilePage;