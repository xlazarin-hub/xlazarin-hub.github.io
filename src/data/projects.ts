export const projects = [
  {
    slug: 'catch-me', title: 'Catch Me', category: 'Multiplayer action', color: '#a7f087', team: "ByteRockers’ Games", scope: 'Released game',
    media: {
      source: 'https://www.byterockers.games/presskit-catchme',
      cover: 'https://static.wixstatic.com/media/7cd83d_994c7461adf84027b1630f25b456f4ce~mv2.png',
      gameplay: 'https://static.wixstatic.com/media/7cd83d_b9dcf328818d409faf8786aa0d731a1c~mv2.png'
    },
    intro: 'I connected PlayFab matchmaking to Steam peer-to-peer sessions so strangers could play together without exchanging invites.',
    steamUrl: 'https://store.steampowered.com/app/1741160/',
    summary: 'Catch Me! is a four-player game of tag. We wanted players to find a match even if they knew nobody else online. We had access to PlayFab, and Steam already handled NAT traversal for peer connections. Running our own matchmaking server was outside the budget.',
    caseStudy: {
      title: 'From a PlayFab match to a Steam session',
      steps: [
        {
          title: 'Start close to home',
          text: 'PlayFab first prioritized players in the same region. As the wait grew, it relaxed that preference in stages so players could find a match across regions.'
        },
        {
          title: 'Choose a host',
          text: 'Each client measured its ping to its own nearest Steam relay. I compared those readings and selected the player with the lowest relay ping to host the match.'
        },
        {
          title: 'Connect the group',
          text: 'I shared Steam IDs within the matched group and synchronized host selection across clients. The other players joined the host automatically through Steam P2P, without having to exchange invites.'
        }
      ],
      outcome: 'A low ping to a nearby relay told us little about how quickly the host could reach the other three players, especially in a cross-region match. If I revisited this, I’d measure round-trip times between the matched players and choose the host with the lowest average latency to the group.'
    },
    contributions: [
      'Led implementation of the multiplayer architecture, including authentication and session management.',
      'Built character customization systems, deployment tools, and asset recording pipelines for live operations.'
    ],
    skills: ['PlayFab', 'Steam P2P', 'Matchmaking']
  },
  {
    slug: 'insurmountable', title: 'Insurmountable', category: 'Strategy survival', color: '#8ed4ff', team: "ByteRockers’ Games", scope: 'Released game',
    steamUrl: 'https://store.steampowered.com/app/1385100/',
    media: {
      source: 'https://www.byterockers.games/insurmountable',
      cover: 'https://static.wixstatic.com/media/251cd1_7c14e879e04c4572927fabf0c93d53f2~mv2.jpg',
      gameplay: 'https://static.wixstatic.com/media/251cd1_b972bc5ba9df452a8dfd27941068cf61~mv2.jpg'
    },
    intro: 'I built a Unity level editor that let designers shape the mountain while keeping each climb different.',
    summary: 'In Insurmountable, an abandoned camp is only useful if you can reach it before you run out of oxygen. Encounters along the route give players a chance to recover health, oxygen, or sanity. I wanted each climb to feel different while giving designers enough control to balance the distance between those opportunities.',
    caseStudy: {
      title: 'How much of the mountain should be random?',
      steps: [
        {
          title: 'Prototype the whole mountain',
          text: 'I started with grayscale noise maps. I mapped the values onto a hex grid and used them to assign terrain types. That let us test changing gameplay rules quickly, but it was hard to get a convincing mountain shape and give designers enough control over the routes.'
        },
        {
          title: 'Move randomness to the chunk level',
          text: 'I proposed building the mountain on a fixed grid and dividing it into interchangeable sections. Designers could shape routes within each chunk, and the game could swap in different hand-built variants on each climb.'
        },
        {
          title: 'Edit terrain directly in Unity',
          text: 'I reused the generation algorithms in a custom Scene view overlay. Designers could hover over a hex and use shortcuts to change its height or terrain type. An on-screen menu let them place scenery across several tiles, with the editor adjusting tile heights to fit.'
        },
        {
          title: 'Give designers control over encounters',
          text: 'Should you help a stranded climber or keep moving? I built the event system and an editor where designers could tie each answer to stat changes and use dropdowns to set conditions for follow-up events. I stored events as ScriptableObjects and built a probability tree to control which encounters could occur.'
        }
      ],
      outcome: 'Designers could now tune the cost of reaching an encounter and the choices a player faced there, while different combinations of chunks kept the climb unpredictable.'
    },
    contributions: [
      'After the move from URP to HDRP, I profiled the mountain’s rendering and found that inconsistent material setups were interfering with SRP batching. I standardized texture slot assignments, including unused slots, and added GPU instancing support to custom shaders.',
      'To manage high polygon counts and overdraw, I implemented dithered level-of-detail transitions for most objects, built a separate LOD system for particle effects, and tuned HDRP quality settings. I also used HDRP’s tessellation nodes to improve rendering performance.',
      'I wrote a snow shader that used world-space height so snow appeared at a consistent elevation across different objects.',
      'The PC version’s prebuilt grid chunks exceeded the console memory budget. For the port, we sent tile positions and properties directly to the GPU and rendered the grid as instances. We also rewrote the save system to work with console storage APIs.'
    ],
    skills: ['Unity editor tools', 'Procedural generation', 'HDRP', 'GPU instancing']
  },
  {
    slug: 'beat-slayer', title: 'Beat Slayer', category: 'Rhythm action', color: '#f8a2c6', team: "ByteRockers’ Games", scope: 'Vertical slice',
    steamUrl: 'https://store.steampowered.com/app/2089830/',
    media: {
      source: 'https://www.byterockers.games/beatslayer',
      cover: 'https://static.wixstatic.com/media/7cd83d_897398c384ea45faa1fa5ea60951079b~mv2.png',
      gameplay: 'https://static.wixstatic.com/media/7cd83d_b879512855b84c7fa1ec22714f670e5d~mv2.png'
    },
    intro: 'VFX, shaders, and lighting that made the rhythm of the vertical slice readable.',
    summary: 'On the Beat Slayer vertical slice, I worked where technical art meets gameplay feedback. The visual systems needed to communicate the beat while staying within real-time performance constraints.',
    contributions: ['Developed and integrated visual effects, lighting, and shader systems.', 'Used those systems to reinforce rhythm and player feedback in the vertical slice.'],
    skills: ['Technical art', 'Shaders', 'VFX']
  },
  {
    slug: 'mercedes-benz-hmi', title: 'Mercedes-Benz HMI', category: 'Automotive visualization', color: '#fbbe7f', team: 'Siili Auto · Mercedes-Benz', scope: 'Embedded automotive systems',
    intro: 'Real-time vehicle and sensor visualization on embedded automotive hardware.',
    summary: 'At Siili Auto, I developed Unity visualization systems for Mercedes-Benz human-machine interfaces and advanced driver assistance systems. The work connected live data, interface design, and the constraints of in-vehicle hardware.',
    contributions: ['Designed, implemented, and maintained real-time HMI and ADAS visualizations.', 'Owned core architecture for processing live vehicle and sensor data.', 'Optimized CPU, GPU, memory usage, and startup time, working closely with UX, product, and platform teams.'],
    skills: ['Embedded Unity', 'Live data', 'Profiling']
  }
];
