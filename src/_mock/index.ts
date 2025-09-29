// Mock data for components and examples

// Sample images from Pexels
export const _mock = {
  image: {
    cover: (index: number) => {
      const coverImages = [
        'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Nature landscape
        'https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Mountain landscape
        'https://images.pexels.com/photos/1379636/pexels-photo-1379636.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Ocean waves
        'https://images.pexels.com/photos/1426718/pexels-photo-1426718.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Forest path
        'https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Desert sunset
        'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // City skyline
        'https://images.pexels.com/photos/1769852/pexels-photo-1769852.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Aurora borealis
        'https://images.pexels.com/photos/1571442/pexels-photo-1571442.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Beach sunset
        'https://images.pexels.com/photos/1462935/pexels-photo-1462935.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Mountain lake
        'https://images.pexels.com/photos/1559386/pexels-photo-1559386.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Autumn forest
        'https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Tropical beach
        'https://images.pexels.com/photos/1670187/pexels-photo-1670187.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Snow mountains
        'https://images.pexels.com/photos/1612461/pexels-photo-1612461.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Cherry blossoms
        'https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Valley landscape
        'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // River canyon
        'https://images.pexels.com/photos/1402787/pexels-photo-1402787.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Golden hour
        'https://images.pexels.com/photos/1755385/pexels-photo-1755385.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Countryside
        'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Rocky coast
        'https://images.pexels.com/photos/1366630/pexels-photo-1366630.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Foggy mountains
        'https://images.pexels.com/photos/1181292/pexels-photo-1181292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Sunrise
        'https://images.pexels.com/photos/1261728/pexels-photo-1261728.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Pine forest
        'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Starry night
        'https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Urban landscape
        'https://images.pexels.com/photos/1434819/pexels-photo-1434819.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Northern lights
      ];
      return coverImages[index % coverImages.length];
    },
    product: (index: number) => {
      const productImages = [
        'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&dpr=1', // Watch
        'https://images.pexels.com/photos/322207/pexels-photo-322207.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&dpr=1', // Headphones
        'https://images.pexels.com/photos/341523/pexels-photo-341523.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&dpr=1', // Laptop
        'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&dpr=1', // Sunglasses
        'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&dpr=1', // Sneakers
        'https://images.pexels.com/photos/1667088/pexels-photo-1667088.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&dpr=1', // Camera
        'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&dpr=1', // Backpack
        'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&dpr=1', // Phone
        'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&dpr=1', // Tablet
        'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&dpr=1', // Earbuds
        'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&dpr=1', // T-shirt
        'https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&dpr=1', // Shoes
        'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&dpr=1', // Accessories
        'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&dpr=1', // Electronics
        'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&dpr=1', // Gadgets
        'https://images.pexels.com/photos/3394651/pexels-photo-3394651.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&dpr=1', // Audio
        'https://images.pexels.com/photos/1852382/pexels-photo-1852382.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&dpr=1', // Fashion
        'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&dpr=1', // Footwear
        'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=500&h=500&dpr=1', // Tech
        'https://images.pexels.com/photos/1456705/pexels-photo-1456705.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&dpr=1', // Lifestyle
        'https://images.pexels.com/photos/2047905/pexels-photo-2047905.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&dpr=1', // Computing
        'https://images.pexels.com/photos/3394652/pexels-photo-3394652.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&dpr=1', // Sound
        'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&dpr=1', // Clothing
        'https://images.pexels.com/photos/2529157/pexels-photo-2529157.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&dpr=1', // Sports
      ];
      return productImages[index % productImages.length];
    },
    avatar: (index: number) => {
      const avatarImages = [
        'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1', // Professional man
        'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1', // Professional woman
        'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1', // Young man
        'https://images.pexels.com/photos/1674752/pexels-photo-1674752.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1', // Young woman
        'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1', // Mature man
        'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1', // Mature woman
        'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1', // Casual man
        'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1', // Casual woman
        'https://images.pexels.com/photos/1024311/pexels-photo-1024311.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1', // Business man
        'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1', // Business woman
        'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1', // Student
        'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1', // Creative
        'https://images.pexels.com/photos/1438081/pexels-photo-1438081.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1', // Executive
        'https://images.pexels.com/photos/1300402/pexels-photo-1300402.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1', // Manager
        'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1', // Consultant
        'https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1', // Specialist
        'https://images.pexels.com/photos/1644888/pexels-photo-1644888.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1', // Developer
        'https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1', // Designer
        'https://images.pexels.com/photos/1484794/pexels-photo-1484794.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1', // Analyst
        'https://images.pexels.com/photos/1497394/pexels-photo-1497394.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1', // Coordinator
        'https://images.pexels.com/photos/1559486/pexels-photo-1559486.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1', // Team lead
        'https://images.pexels.com/photos/1580267/pexels-photo-1580267.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1', // Project manager
        'https://images.pexels.com/photos/1391498/pexels-photo-1391498.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1', // Entrepreneur
        'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1', // Freelancer
      ];
      return avatarImages[index % avatarImages.length];
    },
    portrait: (index: number) => {
      const portraitImages = [
        'https://images.pexels.com/photos/1680172/pexels-photo-1680172.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1', // Portrait man
        'https://images.pexels.com/photos/1844547/pexels-photo-1844547.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1', // Portrait woman
        'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1', // Creative portrait
        'https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1', // Artistic portrait
        'https://images.pexels.com/photos/1484794/pexels-photo-1484794.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1', // Professional portrait
        'https://images.pexels.com/photos/1559486/pexels-photo-1559486.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1', // Business portrait
        'https://images.pexels.com/photos/1580267/pexels-photo-1580267.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1', // Modern portrait
        'https://images.pexels.com/photos/1391498/pexels-photo-1391498.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1', // Casual portrait
        'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1', // Natural portrait
        'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1', // Outdoor portrait
        'https://images.pexels.com/photos/1438081/pexels-photo-1438081.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1', // Studio portrait
        'https://images.pexels.com/photos/1300402/pexels-photo-1300402.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1', // Classic portrait
        'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1', // Fashion portrait
        'https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1', // Elegant portrait
        'https://images.pexels.com/photos/1644888/pexels-photo-1644888.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1', // Contemporary portrait
        'https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1', // Dynamic portrait
        'https://images.pexels.com/photos/1497394/pexels-photo-1497394.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1', // Expressive portrait
        'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1', // Stylish portrait
        'https://images.pexels.com/photos/1559486/pexels-photo-1559486.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1', // Executive portrait
        'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1', // Creative professional
        'https://images.pexels.com/photos/1680172/pexels-photo-1680172.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1', // Distinguished portrait
        'https://images.pexels.com/photos/1844547/pexels-photo-1844547.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1', // Confident portrait
        'https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1', // Authentic portrait
        'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1', // Refined portrait
      ];
      return portraitImages[index % portraitImages.length];
    },
  },

  // Sample text content
  text: {
    title: (index: number) =>
      [
        'The sun slowly set over the horizon, painting the sky in vibrant shades of orange and pink.',
        'Modern technology has revolutionized the way we communicate and interact with the world.',
        'The ancient library contained thousands of books, each holding secrets of knowledge and wisdom.',
        'Ocean waves crashed against the rocky shore, creating a symphony of natural sounds.',
        'Innovation drives progress, pushing humanity toward a brighter and more connected future.',
      ][index % 5],

    description: (index: number) =>
      [
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
        'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
        'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
        'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
      ][index % 5],

    sentence: (index: number) =>
      [
        'This is a sample sentence for demonstration purposes.',
        'Another example of placeholder text content.',
        'Mock data helps in developing and testing components.',
        'Consistent sample data improves development workflow.',
        'Placeholder content makes prototyping more efficient.',
      ][index % 5],
  },

  // Sample names and details
  person: {
    fullName: (index: number) =>
      [
        'John Smith',
        'Sarah Johnson',
        'Michael Brown',
        'Emily Davis',
        'David Wilson',
        'Lisa Anderson',
        'Robert Taylor',
        'Jennifer Miller',
        'Christopher Garcia',
        'Amanda Martinez',
      ][index % 10],

    firstName: (index: number) =>
      [
        'John',
        'Sarah',
        'Michael',
        'Emily',
        'David',
        'Lisa',
        'Robert',
        'Jennifer',
        'Christopher',
        'Amanda',
      ][index % 10],

    lastName: (index: number) =>
      [
        'Smith',
        'Johnson',
        'Brown',
        'Davis',
        'Wilson',
        'Anderson',
        'Taylor',
        'Miller',
        'Garcia',
        'Martinez',
      ][index % 10],

    email: (index: number) => {
      const names = ['john.smith', 'sarah.johnson', 'michael.brown', 'emily.davis', 'david.wilson'];
      const domains = ['example.com', 'test.org', 'demo.net', 'sample.io', 'mock.dev'];
      return `${names[index % 5]}@${domains[index % 5]}`;
    },
  },

  // Sample numbers and data
  number: {
    price: (index: number) => {
      const prices = [29.99, 49.99, 89.99, 129.99, 199.99, 299.99, 399.99, 499.99, 699.99, 999.99];
      return prices[index % prices.length];
    },

    rating: (index: number) => {
      const ratings = [3.5, 4.0, 4.2, 4.5, 4.7, 4.8, 4.9, 5.0];
      return ratings[index % ratings.length];
    },

    percent: (index: number) => {
      const percents = [15, 25, 35, 45, 55, 65, 75, 85, 95];
      return percents[index % percents.length];
    },
  },

  // Sample colors
  color: {
    primary: '#1976d2',
    secondary: '#dc004e',
    success: '#2e7d32',
    warning: '#ed6c02',
    error: '#d32f2f',
    info: '#0288d1',
  },

  // Utility functions
  id: (index: number) => `item-${index.toString().padStart(3, '0')}`,

  postTitle: (index: number) =>
    [
      'Amazing Nature Photography Tips',
      'Modern Web Development Trends',
      'The Art of Digital Design',
      'Exploring New Technologies',
      'Creative Business Solutions',
      'Innovative Marketing Strategies',
      'Sustainable Living Guide',
      'Photography Masterclass',
      'Design Inspiration Gallery',
      'Tech Innovation Hub',
    ][index % 10],
};

// E-commerce mock data
export const _ecommerceNewProducts = Array.from({ length: 5 }, (_, index) => ({
  id: `product-${index}`,
  name: _mock.text.title(index),
  image: _mock.image.product(index),
  price: _mock.number.price(index),
  rating: _mock.number.rating(index),
  colors: ['#FF4842', '#1890FF', '#FFC107', '#00AB55'],
  priceSale: _mock.number.price(index + 5),
}));

export const _ecommerceBestSalesman = Array.from({ length: 5 }, (_, index) => ({
  id: `salesman-${index}`,
  name: _mock.person.fullName(index),
  category: ['Electronics', 'Fashion', 'Home', 'Sports', 'Books'][index % 5],
  country: ['US', 'UK', 'CA', 'AU', 'DE'][index % 5],
  totalAmount: _mock.number.price(index) * 100,
  rank: index + 1,
  avatar: _mock.image.avatar(index),
}));

export const _ecommerceSalesOverview = Array.from({ length: 12 }, (_, index) => ({
  month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][
    index
  ],
  totalSales: Math.floor(Math.random() * 1000) + 500,
  totalOrders: Math.floor(Math.random() * 100) + 50,
}));

export const _ecommerceLatestProducts = Array.from({ length: 5 }, (_, index) => ({
  id: `latest-${index}`,
  name: _mock.text.title(index),
  image: _mock.image.product(index),
  price: _mock.number.price(index),
  priceSale: index % 2 === 0 ? _mock.number.price(index + 3) : null,
  colors: ['#FF4842', '#1890FF', '#FFC107', '#00AB55'],
}));
