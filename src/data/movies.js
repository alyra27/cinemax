const poster = (path) => `https://image.tmdb.org/t/p/w500/${path}`;

export const movies = [
  {
    id: 'john-wick-2', title: 'John Wick: Chapter Two', year: 2017, genre: 'Action · Thriller',
    director: 'Chad Stahelski', cast: 'Keanu Reeves, Common, Laurence Fishburne',
    description: 'Legendary hitman John Wick is forced back out of retirement by a former associate plotting to seize control of a shadowy international assassins’ guild.',
    poster: poster('hXWBc0ioZP3cN4zCu6SN3YHXZVO.jpg'), status: 'On demand', category: 'on-demand', trailer: 'ChpLV9AMqm4', duration: '2h 2m',
  },
  {
    id: 'la-la-land', title: 'La La Land', year: 2016, genre: 'Romance · Musical',
    director: 'Damien Chazelle', cast: 'Ryan Gosling, Emma Stone, John Legend',
    description: 'A jazz musician and an aspiring actress fall in love while chasing their dreams in the city of stars.',
    poster: poster('uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg'), status: 'Award winner', category: 'award-winners', trailer: '0pdqf4P9MB8', duration: '2h 8m', featured: true,
  },
  {
    id: 'power-rangers', title: 'Power Rangers', year: 2017, genre: 'Action · Adventure',
    director: 'Dean Israelite', cast: 'Dacre Montgomery, Naomi Scott, RJ Cyler',
    description: 'Five ordinary teenagers discover extraordinary powers and learn that their small town—and the world—needs saving.',
    poster: poster('bKYKyyIv5YnisxjZtDreWtYA386.jpg'), status: 'On demand', category: 'on-demand', trailer: '5kIe6UZHSXw', duration: '2h 4m',
  },
  {
    id: 'leatherface', title: 'Leatherface', year: 2017, genre: 'Horror · Thriller',
    director: 'Alexandre Bustillo, Julien Maury', cast: 'Stephen Dorff, Lili Taylor, Sam Strike',
    description: 'A young nurse is taken on a road trip through a nightmare that will shape the origin of a legendary horror icon.',
    poster: poster('nV7LPlyhUxKn5y0nuItCr8D1OSu.jpg'), status: 'On demand', category: 'on-demand', trailer: 'wt8wybR4sfk', duration: '1h 30m',
  },
  {
    id: 'robin-hood', title: 'Robin Hood', year: 2018, genre: 'Action · Adventure',
    director: 'Otto Bathurst', cast: 'Taron Egerton, Jamie Foxx, Eve Hewson',
    description: 'A battle-hardened crusader and his Moorish commander lead a daring revolt against the corrupt English crown.',
    poster: poster('AiRfixFcfTkNbn2A73qVJPlpkUo.jpg'), status: 'On demand', category: 'on-demand', trailer: 'zwPn9ZnbCo0', duration: '1h 56m',
  },
  {
    id: 'pride-and-prejudice-zombies', title: 'Pride and Prejudice and Zombies', year: 2016, genre: 'Horror · Romance',
    director: 'Burr Steers', cast: 'Lily James, Sam Riley, Matt Smith',
    description: 'Elizabeth Bennet and Mr. Darcy set aside their differences to protect their family and countryside from a zombie outbreak.',
    poster: poster('jsJlOhVHiz1xXr36616EI8tJ4b2.jpg'), status: 'On demand', category: 'on-demand', trailer: 'syjfmdvLu9c', duration: '1h 48m',
  },
  {
    id: 'all-eyez-on-me', title: 'All Eyez on Me', year: 2017, genre: 'Drama · Music',
    director: 'Benny Boom', cast: 'Demetrius Shipp Jr., Danai Gurira, Kat Graham',
    description: 'The life and legacy of Tupac Shakur, from his rise as an artist and activist to his enduring cultural impact.',
    poster: poster('zmgsaKFWbmZ1Grz4SO0PLNxilv3.jpg'), status: 'On demand', category: 'on-demand', trailer: 'njnwYSybwko', duration: '2h 20m',
  },
  {
    id: 'age-of-adaline', title: 'The Age of Adaline', year: 2015, genre: 'Romance · Fantasy',
    director: 'Lee Toland Krieger', cast: 'Blake Lively, Michiel Huisman, Harrison Ford',
    description: 'After a mysterious accident, Adaline Bowman stops aging. A chance encounter makes her question the life she has carefully protected.',
    poster: poster('3XFuCS6wBfpSnUQboLd1JtkJqe0.jpg'), status: 'On demand', category: 'on-demand', trailer: '7UzSekc0LoQ', duration: '1h 52m',
  },
  {
    id: 'american-pastoral', title: 'American Pastoral', year: 2016, genre: 'Crime · Drama',
    director: 'Ewan McGregor', cast: 'Ewan McGregor, Jennifer Connelly, Dakota Fanning',
    description: 'A family’s seemingly perfect life unravels when their daughter becomes involved in the turmoil of a changing America.',
    poster: poster('pgpMzdML9FUj3GpDU3LFi7AWbHQ.jpg'), status: 'On demand', category: 'on-demand', trailer: '079zFCh81L4', duration: '1h 48m',
  },
  {
    id: 'saw-legacy', title: 'Saw Legacy', year: 2017, genre: 'Horror · Mystery',
    director: 'Michael Spierig, Peter Spierig', cast: 'Matt Passmore, Callum Keith Rennie, Tobin Bell',
    description: 'A new investigation leads detectives to a series of chilling traps—and the possibility that Jigsaw’s games have begun again.',
    poster: poster('7RwHxhdUNS996JPFNB9a7CJtlwR.jpg'), status: 'On demand', category: 'on-demand', trailer: 'vhSHXGM7kgE', duration: '1h 32m',
  },
  {
    id: 'stronger', title: 'Stronger', year: 2017, genre: 'Drama · Biography',
    director: 'David Gordon Green', cast: 'Jake Gyllenhaal, Tatiana Maslany, Miranda Richardson',
    description: 'A survivor of the Boston Marathon bombing finds the courage to reclaim his life and become a symbol of hope.',
    poster: poster('nnkxdFeY7YAgnicxkvwuxY7gVaT.jpg'), status: 'Award winner', category: 'award-winners', trailer: 'I6MN0QfQx7I', duration: '1h 59m',
  },
  {
    id: 'hitmans-bodyguard', title: "The Hitman's Bodyguard", year: 2017, genre: 'Action · Comedy',
    director: 'Patrick Hughes', cast: 'Ryan Reynolds, Samuel L. Jackson, Salma Hayek',
    description: 'A world-class bodyguard and his unpredictable new client race across Europe, attempting to make it to a crucial trial.',
    poster: poster('5CGjlz2vyBhW5xHW4eNOZIdgzYq.jpg'), status: 'On demand', category: 'on-demand', trailer: 'IpKmt4MpctM', duration: '1h 58m',
  },
  {
    id: 'altitude', title: 'Altitude', year: 2017, genre: 'Action · Thriller',
    director: 'Alex Merkin', cast: 'Denise Richards, Dolph Lundgren, Jonathan Lipnicki',
    description: 'An FBI agent aboard a hijacked plane must find a way to stop the takeover before the flight reaches its destination.',
    poster: poster('1pSk6DU0oY7BWTK4F9keqjeCxB7.jpg'), status: 'On demand', category: 'on-demand', trailer: 'A9ok2APAjTk', duration: '1h 26m',
  },
  {
    id: 'the-shack', title: 'The Shack', year: 2017, genre: 'Drama · Fantasy',
    director: 'Stuart Hazeldine', cast: 'Sam Worthington, Octavia Spencer, Tim McGraw',
    description: 'In the wake of a family tragedy, a father receives a mysterious invitation that leads him toward a new understanding of faith.',
    poster: poster('doAzav9kfdtsoSdw1MDFvjKq3J4.jpg'), status: 'On demand', category: 'on-demand', trailer: 'CL0yUbSS5Eg', duration: '2h 12m',
  },
  {
    id: 'the-big-sick', title: 'The Big Sick', year: 2017, genre: 'Comedy · Romance',
    director: 'Michael Showalter', cast: 'Kumail Nanjiani, Zoe Kazan, Holly Hunter',
    description: 'A comedian and a graduate student fall in love, then learn to navigate family expectations and an unexpected illness.',
    poster: poster('9fJTT8pBxxQsFILJHTtHhdYFr77.jpg'), status: 'Award winner', category: 'award-winners', trailer: 'jcD0Daqc3Yw', duration: '2h',
  },
  {
    id: 'patriots-day', title: 'Patriots Day', year: 2016, genre: 'Drama · Thriller',
    director: 'Peter Berg', cast: 'Mark Wahlberg, Kevin Bacon, John Goodman',
    description: 'Survivors, first responders and investigators unite in the aftermath of the Boston Marathon bombing.',
    poster: poster('mIDxsJTrOC7NhgOo3GziiHyKfsQ.jpg'), status: 'On demand', category: 'on-demand', trailer: 'ykwSo64RYao', duration: '2h 13m',
  },
  {
    id: 'contract-to-kill', title: 'Contract to Kill', year: 2016, genre: 'Action · Thriller',
    director: 'Keoni Waxman', cast: 'Steven Seagal, Russell Wong, Jemma Dallender',
    description: 'An elite intelligence operative uncovers a dangerous international conspiracy and races to stop it before time runs out.',
    poster: poster('lSkgRQDzLYzvu0ygiVnLNyKI55z.jpg'), status: 'On demand', category: 'on-demand', trailer: '6AkmvKdKCWY', duration: '1h 30m',
  },
  {
    id: 'deepwater-horizon', title: 'Deepwater Horizon', year: 2016, genre: 'Action · Drama',
    director: 'Peter Berg', cast: 'Mark Wahlberg, Kurt Russell, Gina Rodriguez',
    description: 'The crew of an offshore drilling rig faces an unimaginable disaster in a story of courage and survival.',
    poster: poster('jgBIYCZACe3iaS9TL2XzVGkO5p5.jpg'), status: 'On demand', category: 'on-demand', trailer: 'S-UPJyEHmM0', duration: '1h 47m',
  },
  {
    id: 'justice-league', title: 'Justice League', year: 2017, genre: 'Action · Adventure',
    director: 'Zack Snyder', cast: 'Ben Affleck, Gal Gadot, Jason Momoa',
    description: 'Inspired by a selfless act, Bruce Wayne and Diana Prince assemble a team to face a catastrophic threat.',
    poster: poster('eifGNCSDuxJeS1loAXil5bIGgvC.jpg'), status: 'In theaters', category: 'in-theaters', trailer: '3cxixDgHUYw', duration: '2h',
  },
  {
    id: 'murder-orient-express', title: 'Murder on the Orient Express', year: 2017, genre: 'Mystery · Drama',
    director: 'Kenneth Branagh', cast: 'Kenneth Branagh, Penélope Cruz, Willem Dafoe',
    description: 'A snowbound train becomes a locked-room mystery as detective Hercule Poirot searches for a killer among its passengers.',
    poster: poster('7GtdJU6iAg6fjQu3E3zta3bIAQh.jpg'), status: 'Coming soon', category: 'coming-soon', trailer: 'Mq4m3yAoW8E', duration: '1h 54m',
  },
  {
    id: 'kingsman-golden-circle', title: 'Kingsman: The Golden Circle', year: 2017, genre: 'Action · Comedy',
    director: 'Matthew Vaughn', cast: 'Taron Egerton, Colin Firth, Mark Strong',
    description: 'The Kingsman agents join forces with their American counterparts to take on a global threat.',
    poster: poster('34xBL6BXNYFqtHO9zhcgoakS4aP.jpg'), status: 'In theaters', category: 'in-theaters', trailer: '6Nxc-3WpMbg', duration: '2h 21m',
  },
  {
    id: 'blade-runner-2049', title: 'Blade Runner 2049', year: 2017, genre: 'Sci-Fi · Thriller',
    director: 'Denis Villeneuve', cast: 'Ryan Gosling, Harrison Ford, Ana de Armas',
    description: 'A young blade runner’s discovery sends him on a search for a long-buried secret that could change the future.',
    poster: poster('gajva2L0rPYkEWjzgFlBXCAVBE5.jpg'), status: 'Coming soon', category: 'coming-soon', trailer: 'gCcx85zbxz4', duration: '2h 44m',
  },
  {
    id: 'greatest-showman', title: 'The Greatest Showman', year: 2017, genre: 'Drama · Musical',
    director: 'Michael Gracey', cast: 'Hugh Jackman, Zac Efron, Zendaya',
    description: 'A visionary showman creates a spectacle that celebrates imagination, ambition and the magic of being different.',
    poster: poster('b9CeobiihCx1uG1tpw8hXmpi7nm.jpg'), status: 'Coming soon', category: 'coming-soon', trailer: 'EodWwczRIe4', duration: '1h 45m',
  },
  {
    id: 'thor-ragnarok', title: 'Thor: Ragnarok', year: 2017, genre: 'Action · Adventure',
    director: 'Taika Waititi', cast: 'Chris Hemsworth, Tom Hiddleston, Cate Blanchett',
    description: 'Thor races to stop the destruction of his homeworld in an epic battle for the future of Asgard.',
    poster: poster('rzRwTcFvttcN1ZpX2xv4j3tSdJu.jpg'), status: 'Award winner', category: 'award-winners', trailer: 'ue80QwXMRHg', duration: '2h 10m',
  },
  {
    id: 'hacksaw-ridge', title: 'Hacksaw Ridge', year: 2016, genre: 'Drama · History',
    director: 'Mel Gibson', cast: 'Andrew Garfield, Sam Worthington, Vince Vaughn',
    description: 'Army medic Desmond Doss saves dozens of soldiers during the Battle of Okinawa without carrying a weapon.',
    poster: poster('fnOMP6mjmOmZwmlC1n0K7ivrzt1.jpg'), status: 'Award winner', category: 'award-winners', trailer: 's2-1hz1juBI', duration: '2h 19m',
  },
];

export const categories = [
  { id: 'featured', label: 'Featured' },
  { id: 'coming-soon', label: 'Coming soon' },
  { id: 'in-theaters', label: 'In theaters' },
  { id: 'on-demand', label: 'On demand' },
  { id: 'award-winners', label: 'Award winners' },
];

export const heroSlides = [
  {
    title: 'CINEMAX\nMOVIES',
    description: 'Discover extraordinary stories, unforgettable characters, and world-class cinematic experiences.',
    image: 'https://image.tmdb.org/t/p/original/vDKRMZGFTKP9nQolzeSB1rB1w6p.jpg',
    filmId: 'hacksaw-ridge',
  },
  {
    title: 'STORIES\nTHAT MOVE',
    description: 'Big-screen adventures. Bold new voices. The stories you’ll be talking about long after the credits.',
    filmId: 'deepwater-horizon',
    image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=2400&q=88',
  },
  {
    title: 'THE NEXT\nCHAPTER',
    description: 'Step into another world with the films that bring us closer, take us further, and stay with us forever.',
    filmId: 'blade-runner-2049',
    image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=2400&q=88',
  },
];
