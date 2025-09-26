import React from 'react';
import {
  Box,
  Container,
  Stack,
  SimpleGrid,
  Text,
  Link,
  Input,
  IconButton,
  Button,
  Flex,
  Heading,
  useColorModeValue,
  Divider
} from '@chakra-ui/react';
import {
  FaTwitter,
  FaGithub,
  FaLinkedin,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt
} from 'react-icons/fa';
  
const Footer = () => {
  return (
    <Box
      bg={useColorModeValue('gray.800', 'gray.900')}
      color={useColorModeValue('white', 'gray.200')}
      width="100%"
    >
      <Container as={Stack} maxW={'6xl'} py={10}>
        <SimpleGrid
          templateColumns={{ base: '1fr', md: 'repeat(4, 1fr)' }}
          spacing={8}
        >
          <Stack spacing={4}>
            <Heading as="h2" size="md">Company Name</Heading>
            <Text fontSize="sm">We create amazing digital experiences</Text>
            <Flex align="center">
              <FaMapMarkerAlt size="12px" />
              <Text ml={2} fontSize="sm">123 Street, City, Country</Text>
            </Flex>
            <Flex align="center">
              <FaPhone size="12px" />
              <Text ml={2} fontSize="sm">+1 (123) 456-7890</Text>
            </Flex>
            <Flex align="center">
              <FaEnvelope size="12px" />
              <Text ml={2} fontSize="sm">info@company.com</Text>
            </Flex>
          </Stack>

          <Stack spacing={4} align={'flex-start'}>
            <Heading as="h2" size="md">Quick Links</Heading>
            <Link href={'#'}>Home</Link>
            <Link href={'#'}>About</Link>
            <Link href={'#'}>Services</Link>
            <Link href={'#'}>Portfolio</Link>
            <Link href={'#'}>Contact</Link>
          </Stack>

          <Stack spacing={4}>
            <Heading as="h2" size="md">Subscribe</Heading>
            <Text fontSize="sm">Subscribe to our newsletter for updates</Text>
            <Stack direction={'row'}>
              <Input
                placeholder={'Your email'}
                bg={useColorModeValue('gray.700', 'whiteAlpha.100')}
                border={0}
                _focus={{
                  bg: 'whiteAlpha.300',
                }}
              />
              <Button
                bg={'blue.500'}
                color={'white'}
                _hover={{
                  bg: 'blue.600',
                }}
              >
                Subscribe
              </Button>
            </Stack>
          </Stack>


          <Stack spacing={4}>
            <Heading as="h2" size="md">Follow Us</Heading>
            <Flex>
              <IconButton
                aria-label={'Twitter'}
                icon={<FaTwitter size="20px" />}
                rounded={'full'}
                size={'md'}
                bg={'gray.700'}
                _hover={{
                  bg: 'gray.600',
                }}
                mr={2}
              />
              <IconButton
                aria-label={'LinkedIn'}
                icon={<FaLinkedin size="20px" />}
                rounded={'full'}
                size={'md'}
                bg={'gray.700'}
                _hover={{
                  bg: 'gray.600',
                }}
                mr={2}
              />
              <IconButton
                aria-label={'GitHub'}
                icon={<FaGithub size="20px" />}
                rounded={'full'}
                size={'md'}
                bg={'gray.700'}
                _hover={{
                  bg: 'gray.600',
                }}
              />
            </Flex>
          </Stack>
        </SimpleGrid>

        <Divider my={6} borderColor={'gray.700'} />

        <Text textAlign={'center'} fontSize={'sm'}>
          © {new Date().getFullYear()} Company Name. All rights reserved.
        </Text>
      </Container>
    </Box>
  );
};

export default Footer;