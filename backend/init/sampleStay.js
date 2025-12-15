const sampleStays = [
  // Manali
  {
    title: "Himalayan Homestay",
    location: "Manali",
    price: 700,
    images: "https://images.unsplash.com/photo-1613744516210-fad1239fb6e0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bWFuYWxpJTIwaG90ZWxzfGVufDB8MHwwfHx8MA%3D%3D"
  },
  {
    title: "Eco Resort Manali",
    location: "Manali",
    price: 1500,
    images: "https://media.istockphoto.com/id/615996496/photo/view-from-hotel-room.webp?a=1&b=1&s=612x612&w=0&k=20&c=GSU6b1euB8PMg687xadJTVBNH80AJogQhmmeokGopg8="
  },
  {
    title: "Sunset View Homestay",
    location: "Manali",
    price: 900,
    images: "https://images.unsplash.com/photo-1675515640267-bae2ae9cc9d2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bWFuYWxpJTIwaG90ZWxzfGVufDB8MHwwfHx8MA%3D%3D"
  },

  // Goa
  {
    title: "Beachside Resort",
    location: "Goa",
    price: 2200,
    images: "https://images.unsplash.com/photo-1627448449276-8c139d0790a6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8QmVhY2hzaWRlJTIwUmVzb3J0JTIyfGVufDB8MHwwfHx8MA%3D%3D"
  },
  {
    title: "Goa Shack Stay",
    location: "Goa",
    price: 1200,
    images: "https://media.istockphoto.com/id/1135371134/photo/beach-huts-in-tropical-india-agonda-beach.webp?a=1&b=1&s=612x612&w=0&k=20&c=B3Pfet4W1DQwrV6LDc3Dg19oAecp4CR40-VYZDFHAxQ="
  },
  {
    title: "Luxury Beach Hotel",
    location: "Goa",
    price: 3500,
    images: "https://images.unsplash.com/photo-1729717949782-f40c4a07e3c4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8JTIyTHV4dXJ5JTIwQmVhY2glMjBIb3RlbCUyMnxlbnwwfDB8MHx8fDA%3D"
  },

  // Paris
  {
    title: "Paris Boutique Hotel",
    location: "Paris",
    price: 4000,
    images: "https://media.istockphoto.com/id/487042276/photo/hotel-sign.webp?a=1&b=1&s=612x612&w=0&k=20&c=nbrHmlGKiLZo5rknKftFKQYAzxgTDmp6nfzRHy_QXN4="
  },
  {
    title: "Eiffel Tower View Stay",
    location: "Paris",
    price: 6000,
    images: "https://images.unsplash.com/photo-1592335572625-b913db03a63e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8JTIyRWlmZmVsJTIwVG93ZXIlMjBWaWV3JTIwU3RheXxlbnwwfDB8MHx8fDA%3D"
  },
  {
    title: "Seine Riverside Hotel",
    location: "Paris",
    price: 5000,
    images: "https://images.unsplash.com/photo-1562074650-30b6e3473ccf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8JTIyU2VpbmUlMjBSaXZlcnNpZGUlMjBIb3RlbCUyMnxlbnwwfDB8MHx8fDA%3D"
  },

  // Dubai
  {
    title: "Desert Camp Stay",
    location: "Dubai",
    price: 2000,
    images: "https://images.unsplash.com/photo-1642528928073-99c77e2f323b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8JTIyRGVzZXJ0JTIwQ2FtcCUyMFN0YXklMjJ8ZW58MHwwfDB8fHww"
  },
  {
    title: "Dubai Marina Hotel",
    location: "Dubai",
    price: 4500,
    images: "https://images.unsplash.com/photo-1639626217903-df23e66c3530?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fCUyMkR1YmFpJTIwTWFyaW5hJTIwSG90ZWwlMjJ8ZW58MHwwfDB8fHww"
  },
  {
    title: "Palm Island Resort",
    location: "Dubai",
    price: 6000,
    images: "https://media.istockphoto.com/id/2167595578/photo/life-in-miami-florida.webp?a=1&b=1&s=612x612&w=0&k=20&c=iFRMlOo99q5OKtPyus8CILbqLLqobCw_2DpbMotXtic="
  },

  // Phuket (Thailand)
  {
    title: "Beachfront Bungalow",
    location: "Phuket",
    price: 2500,
    images: "https://plus.unsplash.com/premium_photo-1682285210821-5d1b5a406b97?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8JTIyQmVhY2hmcm9udCUyMEJ1bmdhbG93JTIyJTJDfGVufDB8MHwwfHx8MA%3D%3D"
  },
  {
    title: "Luxury Island Resort",
    location: "Phuket",
    price: 5000,
    images: "https://images.unsplash.com/photo-1558334466-afce6bf36c69?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fCUyMkx1eHVyeSUyMElzbGFuZCUyMFJlc29ydCUyMiUyMHRoYWlsYW5kfGVufDB8MHwwfHx8MA%3D%3D"
  },
  {
    title: "Phuket Homestay",
    location: "Phuket",
    price: 1800,
    images: "https://plus.unsplash.com/premium_photo-1697730269491-7a3425f2163c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8JTIyUGh1a2V0JTIwSG9tZXN0YXklMjIlMkN8ZW58MHwwfDB8fHww"
  },

  // Masai Mara
  {
    title: "Safari Lodge",
    location: "Masai Mara",
    price: 3500,
    images: "https://media.istockphoto.com/id/2194436611/photo/outdoor-breakfast-table-with-fruit-and-omelette-dishes-juices-and-pastry-at-sri-lanka-safari.webp?a=1&b=1&s=612x612&w=0&k=20&c=bI0mpGhFAha25M-tXwoQsQtdWEQKkMOlJE3DKAI6Ico="
  },
  {
    title: "Luxury Tent Stay",
    location: "Masai Mara",
    price: 5000,
    images: "https://images.unsplash.com/photo-1718330009677-49d0896ada3b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8THV4dXJ5JTIwVGVudCUyMFN0YXklMjJ8ZW58MHwwfDB8fHww"
  },
  {
    title: "Riverfront Camp",
    location: "Masai Mara",
    price: 3000,
    images: "https://images.unsplash.com/photo-1705083939468-314e3e2a1933?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8JTIyUml2ZXJmcm9udCUyMENhbXAlMjJ8ZW58MHwwfDB8fHww"
  },

  // Tokyo
  {
    title: "Tokyo Capsule Hotel",
    location: "Tokyo",
    price: 2000,
    images: "https://images.unsplash.com/photo-1699635808349-75a43700d0f5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8JTIyVG9reW8lMjBDYXBzdWxlJTIwSG90ZWwlMjIlMkN8ZW58MHwwfDB8fHww"
  },
  {
    title: "Shinjuku Luxury Stay",
    location: "Tokyo",
    price: 5500,
    images: "https://images.unsplash.com/photo-1529835889331-75eb5a597453?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8JTIyU2hpbmp1a3UlMjBMdXh1cnklMjBTdGF5JTIyJTJDfGVufDB8MHwwfHx8MA%3D%3D"
  },
  {
    title: "Traditional Ryokan",
    location: "Tokyo",
    price: 4000,
    images: "https://images.unsplash.com/photo-1614301246509-d1fc7d78b6b6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8JTIyVHJhZGl0aW9uYWwlMjBSeW9rYW4lMjIlMkN8ZW58MHwwfDB8fHww"
  },

  // Manaus (Brazil)
  {
    title: "Rainforest Eco Lodge",
    location: "Manaus",
    price: 3800,
    images: "https://plus.unsplash.com/premium_photo-1685305380695-90e58a33d4e9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8JTIyUmFpbmZvcmVzdCUyMEVjbyUyMExvZGdlJTIyfGVufDB8MHwwfHx8MA%3D%3D"
  },
  {
    title: "Amazon Riverside Stay",
    location: "Manaus",
    price: 4200,
    images: "https://images.unsplash.com/photo-1546882150-405ed2333d37?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8JTIyQW1hem9uJTIwUml2ZXJzaWRlJTIwU3RheSUyMnxlbnwwfDB8MHx8fDA%3D"
  },
  {
    title: "Jungle Treehouse",
    location: "Manaus",
    price: 3500,
    images: "https://images.unsplash.com/photo-1644953417898-6ca5133bf160?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fCUyMkp1bmdsZSUyMFRyZWVob3VzZSUyMnxlbnwwfDB8MHx8fDA%3D"
  },

  // Europe (multi-city stays)
  {
    title: "Hostel Europe Express",
    location: "Europe",
    price: 1800,
    images: "https://images.unsplash.com/photo-1623334663819-1bb79f9f03f8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8SG9zdGVsJTIwRXVyb3BlJTIwRXhwcmVzc3xlbnwwfDB8MHx8fDA%3D"
  },
  {
    title: "Central City Hotel",
    location: "Europe",
    price: 3200,
    images: "https://images.unsplash.com/photo-1647938544036-e15744936e68?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8JTIyQ2VudHJhbCUyMENpdHklMjBIb3RlbCUyMnxlbnwwfDB8MHx8fDA%3D"
  },
  {
    title: "Backpacker Inn",
    location: "Europe",
    price: 1500,
    images: "https://images.unsplash.com/photo-1694014676742-d23c0db6c5bd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8JTIyQmFja3BhY2tlciUyMElubiUyMiUyQyUyMGV1cm9wZXxlbnwwfDB8MHx8fDA%3D"
  },

  // California
  {
    title: "Hollywood Hills Stay",
    location: "California",
    price: 4000,
    images: "https://images.unsplash.com/photo-1594863858804-b654bc6c3a1f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8SG9sbHl3b29kJTIwSGlsbHMlMjBTdGF5fGVufDB8MHwwfHx8MA%3D%3D"
  },
  {
    title: "San Francisco Bay Hotel",
    location: "California",
    price: 4500,
    images: "https://images.unsplash.com/photo-1730864971647-174bd13a2652?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8JTIyU2FuJTIwRnJhbmNpc2NvJTIwQmF5JTIwSG90ZWwlMjIlMkN8ZW58MHwwfDB8fHww"
  },
  {
    title: "Beachside Motel",
    location: "California",
    price: 2800,
    images: "https://images.unsplash.com/photo-1738935457539-936fdb320c51?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8QmVhY2hzaWRlJTIwTW90ZWwlMjIlMkN8ZW58MHwwfDB8fHww"
  }
];

module.exports = { data: sampleStays };
