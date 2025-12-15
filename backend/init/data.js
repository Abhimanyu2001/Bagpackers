

const sampleListings = [
  {
    title: "Himalayan Adventure Trek",
    description: "A thrilling trek through the Himalayas with breathtaking landscapes and cultural encounters.",
    image: "https://plus.unsplash.com/premium_photo-1697729569739-ba282659c112?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8JTIySGltYWxheWFuJTIwQWR2ZW50dXJlJTIwVHJlayUyMnxlbnwwfHwwfHx8MA%3D%3D",
    price: 1200,
    location: "Manali",
    country: "India",
    days: 7,
    famousplaces: "Rohtang Pass, Solang Valley, Beas River, Old Manali, Jogini Falls",
     itrenary: `Day 1: Arrival at Manali, acclimatization and evening walk around Mall Road. 
    Day 2: Begin trek towards Solang Valley with scenic views and campsite setup. 
    Day 3: Trek to Rohtang Pass, exploring snow-clad mountains and panoramic landscapes. 
    Day 4: Move deeper into the Beas Kund trail, enjoy alpine meadows and riverside camping. 
    Day 5: Local interactions with mountain villages, explore Jogini Falls, and relax at Old Manali cafes. 
    Day 6: Return trek with photography breaks and group activities. 
    Day 7: Wrap up the trek, farewell breakfast, and departure.`
  },
  {
    title: "Goa Beach Escape",
    description: "Relax on Goa’s pristine beaches with vibrant nightlife, seafood, and cultural experiences.",
    image: "https://images.unsplash.com/photo-1727806776117-ec4e6edbedee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8R29hJTIwQmVhY2glMjBFc2NhcGV8ZW58MHx8MHx8fDA%3D",
    price: 800,
    location: "Goa",
    country: "India",
    days: 5,
    famousplaces: "Baga Beach, Calangute Beach, Dudhsagar Falls, Fort Aguada, Anjuna Market",
     itrenary: `Day 1: Arrival in Goa, leisure evening at Baga Beach with seafood dinner. 
    Day 2: Explore Calangute Beach and water sports. Visit Anjuna Market for shopping. 
    Day 3: Full-day trip to Dudhsagar Falls and spice plantations. 
    Day 4: Visit historic Fort Aguada, evening cruise on Mandovi River with live music. 
    Day 5: Relax on beachside shacks, souvenir shopping, and departure.`
  },
  {
    title: "Paris City Lights",
    description: "Discover Paris with the Eiffel Tower, world-class museums, and romantic streets.",
    image: "https://media.istockphoto.com/id/635758088/photo/sunrise-at-the-eiffel-tower-in-paris-along-the-seine.webp?a=1&b=1&s=612x612&w=0&k=20&c=o6ycGpPSqeT6H3To6y7WFsZ0BLUEB3TKVtkHORQPGSY=",
    price: 1500,
    location: "Paris",
    country: "France",
    days: 4,
    famousplaces: "Eiffel Tower, Louvre Museum, Notre-Dame Cathedral, Montmartre, Seine River",
     itrenary: `Day 1: Arrival in Paris, evening stroll along the Seine River, and night view of Eiffel Tower. 
    Day 2: Visit Louvre Museum, explore Notre-Dame Cathedral, and local bistros. 
    Day 3: Morning in Montmartre, enjoy street art and Sacré-Cœur Basilica. Evening Seine cruise. 
    Day 4: Local markets shopping, French café breakfast, and departure.`
  },
  {
    title: "Dubai Desert Safari",
    description: "Experience desert adventure with dune bashing, camel rides, and cultural shows.",
    image: "https://plus.unsplash.com/premium_photo-1661962542692-4fe7a4ad6b54?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8RHViYWklMjBEZXNlcnQlMjBTYWZhcml8ZW58MHx8MHx8fDA%3D",
    price: 1000,
    location: "Dubai",
    country: "UAE",
    days: 3,
    famousplaces: "Burj Khalifa, Palm Jumeirah, Dubai Mall, Jumeirah Beach, Dubai Creek",
    itrenary: `Day 1: Arrival in Dubai, visit Burj Khalifa and Dubai Mall. Evening at Jumeirah Beach. 
    Day 2: Morning sightseeing to Palm Jumeirah. Afternoon desert safari with dune bashing and cultural shows. 
    Day 3: Souvenir shopping at Dubai Creek, farewell lunch, and departure.`
  },
  {
    title: "Thailand Island Hopping",
    description: "Explore the turquoise waters and white sand beaches of Thailand.",
    image: "https://images.unsplash.com/photo-1598255055115-952d59d4ba05?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8JTIyVGhhaWxhbmQlMjBJc2xhbmQlMjBIb3BwaW5nfGVufDB8fDB8fHww",
    price: 1100,
    location: "Phuket",
    country: "Thailand",
    days: 6,
    famousplaces: "Phuket Beaches, Phi Phi Islands, James Bond Island, Big Buddha, Patong Night Market",
     itrenary: `Day 1: Arrival in Phuket, evening walk at Patong Night Market. 
    Day 2: Full-day trip to Phi Phi Islands with snorkeling. 
    Day 3: Visit Big Buddha and Wat Chalong Temple. 
    Day 4: James Bond Island tour with kayaking. 
    Day 5: Relax on Phuket beaches and enjoy local Thai massage. 
    Day 6: Shopping, farewell dinner, and departure.`
  },
  {
    title: "Masai Mara Safari",
    description: "Witness the Big Five and African savannah landscapes in Kenya’s Masai Mara.",
    image: "https://images.unsplash.com/photo-1663848990481-8e0da3374a9c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8JTIyTWFzYWklMjBNYXJhJTIwU2FmYXJpJTIyfGVufDB8fDB8fHww",
    price: 2500,
    location: "Masai Mara",
    country: "Kenya",
    days: 6,
    famousplaces: "Mara River, Great Migration Trail, Talek River, Oloololo Escarpment, Masai Village",
     itrenary: `Day 1: Arrival at Nairobi, drive to Masai Mara, evening game drive. 
    Day 2: Full-day safari to witness lions, elephants, and giraffes. 
    Day 3: Visit Mara River and Great Migration trail. 
    Day 4: Explore Oloololo Escarpment with breathtaking views. 
    Day 5: Cultural visit to Masai Village and traditional dance. 
    Day 6: Morning game drive, return to Nairobi, and departure.`
  },
  {
    title: "Tokyo Explorer",
    description: "Journey through Tokyo’s neon streets, temples, and vibrant food culture.",
    image: "https://plus.unsplash.com/premium_photo-1694475598314-ff0633e5cefb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8JTIyVG9reW8lMjBFeHBsb3JlciUyMiUyQ3xlbnwwfHwwfHx8MA%3D%3D",
    price: 2200,
    location: "Tokyo",
    country: "Japan",
    days: 8,
    famousplaces: "Shibuya Crossing, Tokyo Tower, Senso-ji Temple, Akihabara, Tsukiji Market",
     itrenary: `Day 1: Arrival in Tokyo, evening visit to Shibuya Crossing. 
    Day 2: Explore Asakusa and Senso-ji Temple. 
    Day 3: Visit Tokyo Tower and Imperial Palace. 
    Day 4: Day trip to Mt. Fuji and Hakone. 
    Day 5: Akihabara shopping and anime culture exploration. 
    Day 6: Food tour at Tsukiji Market. 
    Day 7: Free day for shopping and leisure. 
    Day 8: Departure.`
  },
  {
    title: "Amazon Rainforest Expedition",
    description: "Adventure into the Amazon with eco-tours and wildlife spotting.",
    image: "https://images.unsplash.com/photo-1722648404162-394d24498f1d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fCUyMkFtYXpvbiUyMFJhaW5mb3Jlc3QlMjBFeHBlZGl0aW9uJTIyfGVufDB8fDB8fHww",
    price: 3000,
    location: "Manaus",
    country: "Brazil",
    days: 10,
    famousplaces: "Amazon River, Meeting of Waters, Anavilhanas Islands, Monkey Forest, Indigenous Villages",
     itrenary: `Day 1: Arrival at Manaus, orientation. 
    Day 2: Boat ride on Amazon River. 
    Day 3: Explore Anavilhanas Islands and spot pink dolphins. 
    Day 4: Visit Meeting of Waters natural phenomenon. 
    Day 5: Jungle trek with local guides. 
    Day 6: Visit Monkey Forest. 
    Day 7: Stay in eco-lodge, canoe rides. 
    Day 8: Indigenous village cultural exchange. 
    Day 9: Relaxation and group activities. 
    Day 10: Departure.`
  },
  {
    title: "Backpacking Europe",
    description: "A multi-country adventure through Europe’s iconic cities and landmarks.",
    image: "https://images.unsplash.com/photo-1566413468912-91f8b09020fa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8QmFja3BhY2tpbmclMjBFdXJvcGUlMjJ8ZW58MHx8MHx8fDA%3D",
    price: 2000,
    location: "Europe",
    country: "Europe",
    days: 14,
    famousplaces: "London, Paris, Rome, Amsterdam, Berlin",
    itrenary: `Day 1–3: London – Buckingham Palace, London Eye, Thames River. 
    Day 4–6: Paris – Louvre, Eiffel Tower, Montmartre. 
    Day 7–9: Rome – Colosseum, Vatican City, Trevi Fountain. 
    Day 10–11: Amsterdam – Canals, Anne Frank House, windmills. 
    Day 12–14: Berlin – Berlin Wall, Brandenburg Gate, Museum Island.`
  },
  {
    title: "California Road Trip",
    description: "A scenic drive from San Francisco to Los Angeles with stops at famous landmarks.",
    image: "https://images.unsplash.com/photo-1631874890874-45f088dd2734?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8JTIyQ2FsaWZvcm5pYSUyMFJvYWQlMjBUcmlwJTIyfGVufDB8fDB8fHww",
    price: 1800,
    location: "California",
    country: "USA",
    days: 7,
    famousplaces: "Golden Gate Bridge, Yosemite, Big Sur, Hollywood, Santa Monica Pier",
     itrenary: `Day 1: Arrival at San Francisco, visit Golden Gate Bridge. 
    Day 2: Explore Yosemite National Park. 
    Day 3: Drive along Big Sur coast. 
    Day 4: Visit Los Angeles attractions including Hollywood. 
    Day 5: Explore Santa Monica Pier and Venice Beach. 
    Day 6: Shopping and leisure in Beverly Hills. 
    Day 7: Departure.`
  }
];

module.exports = {data : sampleListings}; 

