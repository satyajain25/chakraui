import React, { useState } from 'react';
import {
  Box,
  VStack,
  Text,
  Flex,
  Divider,
  Icon,
  IconButton,
  useColorModeValue,
  Tooltip,
  Heading,
  useBreakpointValue,
  Drawer,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  DrawerBody,
  DrawerHeader,
  Image,
  Button,
  useDisclosure, 
} from '@chakra-ui/react';
import { Link } from 'react-router-dom'; 
import { logo } from '../../../assets';
import {
  FiHome,
  FiBarChart2,
  FiSettings,
  FiUsers,
  FiCalendar,
  FiMessageSquare,
  FiMenu,
  FiLogOut,
  FiLogIn,
} from 'react-icons/fi';
import { FaUserPlus } from 'react-icons/fa';

const SidebarItem = ({ icon, label, active, onClick, collapsed }) => {
  const activeColor = useColorModeValue('blue.500', 'blue.300');
  const hoverBg = useColorModeValue('gray.100', 'gray.700');
  const textColor = useColorModeValue('gray.800', 'white');

  return (
    <Tooltip label={collapsed ? label : ''} placement="right" hasArrow isDisabled={!collapsed}>
      <Flex
        p={3}
        mb={2}
        alignItems="center"
        cursor="pointer"
        borderRadius="md"
        role="group"
        bg={active ? useColorModeValue('blue.50', 'blue.900') : 'transparent'}
        color={active ? activeColor : textColor}
        transition="all 0.2s"
        _hover={{ bg: hoverBg }}
        onClick={onClick}
        width="full"
      >
        <Icon as={icon} fontSize="lg" mr={collapsed ? 0 : 3} />
        {!collapsed && <Text fontWeight={active ? 'bold' : 'medium'}>{label}</Text>}
        {active && collapsed && (
          <Box 
            position="absolute"
            left="0"
            width="4px"
            height="70%"
            bg={activeColor}
            borderRightRadius="md"
          />
        )}
      </Flex>
    </Tooltip>
  );
};

const Sidebar = () => {
  const [activeItem, setActiveItem] = useState('Dashboard');
  const { isOpen, onOpen, onClose } = useDisclosure();

  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  // const primaryColor = useColorModeValue('blue.600', 'blue.300');

  const isMobile = useBreakpointValue({ base: true, md: false });

  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { icon: FiHome, label: 'Dashboard', href: '/' },
    { icon: FiBarChart2, label: 'Analytics', href: '/analytics' },
    { icon: FiUsers, label: 'Users', href: '/user' },
    { icon: FiCalendar, label: 'Calendar', href: '/calendar' },
    { icon: FaUserPlus, label: 'Registration', href: '/registration' },
    { icon: FiLogIn, label: 'Login', href: '/login' },

    
  ];

  const SidebarContent = ({ isDrawer = false }) => (
    <Box
      as="aside"
      h="100%"
      bg={bgColor}
      borderColor={borderColor}
      transition="all 0.2s"
      w={isDrawer ? 'full' : collapsed ? '70px' : '240px'}
      px={3}
      py={5}
      position="relative"
    >
      <Flex align="center" mb={6}>
        <Box mr={3}>
          <Image
            h="40px"
            src={logo}
            fallbackSrc="https://via.placeholder.com/40"
            alt="Admin Logo"
            borderRadius="md"
          />
        </Box>
        {(!collapsed || isDrawer) && (
          <Box>
            <Heading
              as="h1"
              size="sm"
              fontWeight="bold"
              bgGradient="linear(to-r, blue.600, blue.400)"
              bgClip="text"
              letterSpacing="wider"
            >
              Travel
            </Heading>
            <Text fontSize="xs" fontWeight="medium" letterSpacing="wide" color="gray.500">
              MANAGE PANEL
            </Text>
          </Box>
        )}
      </Flex>
      {(!collapsed || isDrawer) && (
        <Flex align="center" mb={4}>
          <Divider />
          <Text fontSize="xs" color="gray.500" mx={2} textTransform="uppercase">
            Menu
          </Text>
          <Divider />
        </Flex>
      )}

      <VStack spacing={1} align="stretch">
        {menuItems.map((item) => (
          <Link key={item.label} to={item.href}>
            <SidebarItem
              icon={item.icon}
              label={item.label}
              active={activeItem === item.label}
              collapsed={collapsed && !isDrawer}
              onClick={() => setActiveItem(item.label)}
            />
          </Link>
        ))}
      </VStack>

      <Divider my={6} />
      {(!collapsed || isDrawer) ? (
        <Button
          leftIcon={<FiLogOut />}
          variant="outline"
          size="sm"
          width="full"
          colorScheme="red"
          opacity={0.8}
          mt={4}
        >
          Logout
        </Button>
      ) : (
        <Tooltip label="Logout" placement="right">
          <IconButton
            icon={<FiLogOut />}
            variant="ghost"
            size="md"
            colorScheme="red"
            aria-label="Logout"
            opacity={0.8}
            mt={4}
          />
        </Tooltip>
      )}
    </Box>
  );

  return (
    <>
      {isMobile && (
        <IconButton
          aria-label="Open Menu"
          icon={<Icon as={FiMenu} boxSize={5} />}
          onClick={onOpen}
          variant="ghost"
          position="fixed"
          top="4"
          left="4"
          zIndex="1000"
        />
      )}
      <Drawer isOpen={isOpen} placement="left" onClose={onClose} size="xs">
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton color={useColorModeValue('gray.800', 'white')} />
          <DrawerHeader borderBottomWidth="1px" px={4} py={5}></DrawerHeader>
          <DrawerBody p={0}>
            <SidebarContent isDrawer={true} />
          </DrawerBody>
        </DrawerContent>
      </Drawer>
      {!isMobile && (
        <Box
          position="fixed"
          left={0}
          h="100vh"
          boxShadow="sm"
        >
          <SidebarContent />
        </Box>
      )}
      <Box ml={isMobile ? 0 : collapsed ? '70px' : '240px'} transition="margin-left 0.2s">
      </Box>
    </>
  );
};

export default Sidebar;
