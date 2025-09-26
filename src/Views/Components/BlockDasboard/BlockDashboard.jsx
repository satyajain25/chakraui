
import React from 'react';
import {
  Container,
  Flex,
  Box,
  Icon,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  useColorModeValue,
  Grid,
  GridItem,

} from '@chakra-ui/react';


const BlockDashboard = ({
  dashboardData
}) => {
  const bgColor = useColorModeValue('gray.50', 'gray.900');
  const cardBgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');


  const data = dashboardData;

  return (
    <Container maxW="container.xxl" p={4} bg={bgColor} >
      <Box >
        <Grid
          templateColumns={{ base: "repeat(1, 1fr)", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" }}
          gap={4}
          mb={8}
        >
          {data.map((stat, index) => (
            <GridItem key={index}>
              <Box
                bg={cardBgColor}
                p={4}
                borderRadius="lg"
                boxShadow="sm"
                borderWidth="1px"
                borderColor={borderColor}
                transition="transform 0.3s, box-shadow 0.3s"
                _hover={{ transform: 'translateY(-5px)', boxShadow: 'md' }}
              >
                <Flex justify="space-between" align="center">
                  <Stat>
                    <StatLabel fontSize="sm" color="gray.500">{stat.title}</StatLabel>
                    <StatNumber fontSize="2xl" fontWeight="bold" color={`${stat.color}.500`}>{stat.value}</StatNumber>
                    <StatHelpText mb={0}>
                      <StatArrow type={stat.change > 0 ? 'increase' : 'decrease'} />
                      {Math.abs(stat.change)}% {stat.period}
                    </StatHelpText>
                  </Stat>
                  <Flex
                    p={3}
                    borderRadius="full"
                    bg={`${stat.color}.50`}
                    color={`${stat.color}.500`}
                    justify="center"
                    align="center"
                  >
                    <Icon as={stat.icon} boxSize={5} />
                  </Flex>
                </Flex>
              </Box>
            </GridItem>
          ))}
        </Grid>
      </Box>
    </Container>
  );
};

export default BlockDashboard;