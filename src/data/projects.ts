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
    intro: 'I built terrain and encounter tools for designers and helped bring frame rates from about 25 to 60 FPS on our GTX 1050 test PC.',
    summary: 'Oxygen drains faster as you climb in Insurmountable. Do you take a detour to look for another tank, knowing that a choice along the way could cost you health or sanity?',
    role: {
      ownership: 'I started out alongside one junior developer. When he left, I was the only developer on the project for several months. I later helped hire two developers, and a third joined through a team referral. Across development, five of us worked on the game, with at most three at a time.',
      systems: 'I led development of the quest system, map editor, character stats, and event probabilities. I also led work on animation, the day–night cycle, and the technical art involved in integrating assets.',
      handoff: 'When I moved to Gravity Lane 981, the other developers continued refining these systems. I later returned as a technical artist to tackle performance while our team rebuilt the game’s models and effects.'
    },
    caseStudy: {
      title: 'How much of the mountain should be random?',
      steps: [
        {
          title: 'Prototype the whole mountain',
          text: 'I mapped grayscale noise values onto a hex grid to assign terrain types. That made it easy to test new rules. In one prototype, players could rig ropes to reduce the cost of backtracking. We eventually cut that mechanic. The harder problem was giving designers control over the climb while still generating a believable mountain.'
        },
        {
          title: 'Build the mountain from interchangeable chunks',
          text: 'I proposed dividing a fixed grid into sections. Designers built variants for each section, and the game randomly swapped them in. Each chunk’s borders adjusted automatically to meet its neighbors, keeping the terrain continuous.'
        },
        {
          title: 'Shape terrain in the Scene view',
          text: 'I reused the generation algorithms in a Unity level editor. Designers could use shortcuts to adjust height and terrain under the cursor, paint groups of tiles, and place scenery that automatically leveled the ground beneath it.'
        },
        {
          title: 'Author and test branching encounters',
          text: 'I built a custom Inspector so designers could write encounters without code. Each event was a ScriptableObject with text, images, and choices. Designers set resource effects and conditions through dropdowns, then dragged other event assets into slots to chain them together.'
        }
      ],
      outcome: 'I built a probability tree to determine which encounters could occur during a climb. To test a particular branch, designers could trigger the event directly instead of playing until it appeared by chance.'
    },
    performance: {
      title: 'From roughly 25 to 60 FPS on a GTX 1050',
      text: 'After the switch from URP to HDRP, I used the Unity Profiler and Frame Debugger to investigate the cost of rendering the mountain. I standardized material slot assignments for SRP batching and added GPU instancing support to custom shaders.',
      result: 'I also implemented dithered LOD transitions, built a custom LOD system for particle effects, and tuned HDRP quality settings and tessellation. Across that optimization work, we saw the frame rate on our GTX 1050 test PC rise from about 25 FPS to around 60.'
    },
    contributions: [
      'For the console port, the prebuilt grid chunks exceeded the memory budget. We passed tile positions and properties to the GPU and rendered the grid with Graphics.DrawMeshInstanced.',
      'We rewrote the save system to work with console storage APIs.',
      'I wrote a shader that used world-space height to keep the snow line consistent across objects.'
    ],
    retrospective: 'We already stored hex coordinates and tile properties separately from the visuals. I’d use that separation from day one and render the grid directly from the tile data with GPU instancing. Designers could still build interchangeable chunks in the editor without us having to keep entire chunks as prefabs at runtime.',
    skills: ['Unity editor tools', 'Procedural generation', 'HDRP', 'GPU instancing']
  },
  {
    slug: 'beat-slayer', title: 'Beat Slayer', category: 'Rhythm action', color: '#f8a2c6', team: "ByteRockers’ Games", scope: 'Vertical slice & technical art',
    gallery: { url: 'https://www.artstation.com/artwork/3qEW1D', label: 'Early VFX by Dennis Bölke' },
    steamUrl: 'https://store.steampowered.com/app/2089830/',
    media: {
      source: 'https://www.byterockers.games/beatslayer',
      cover: 'https://static.wixstatic.com/media/7cd83d_897398c384ea45faa1fa5ea60951079b~mv2.png',
      gameplay: 'https://static.wixstatic.com/media/7cd83d_b879512855b84c7fa1ec22714f670e5d~mv2.png'
    },
    intro: 'VFX, shaders, and lighting that made the rhythm of the vertical slice readable.',
    summary: 'Our Gravity Lane 981 team built the original Beat Slayer vertical slice. I worked on the visual cues that helped players read the beat during combat.',
    contributions: ['I developed and integrated effects, shaders, and lighting for the slice.', 'When another team took over production, I stayed involved as a technical artist, working on performance and helping carry elements of the prototype into the game. The team finished Beat Slayer after I left the studio.'],
    skills: ['Technical art', 'Shaders', 'VFX']
  },
  {
    slug: 'mercedes-benz-hmi', title: 'Mercedes-Benz HMI', category: 'Automotive visualization', color: '#fbbe7f', team: 'Siili Auto · Mercedes-Benz', scope: 'Embedded automotive systems',
    intro: 'Real-time vehicle and sensor visualization on embedded automotive hardware.',
    summary: 'At Siili Auto, I developed Unity visualization systems for Mercedes-Benz human-machine interfaces and advanced driver assistance systems. The work connected live data, interface design, and the constraints of in-vehicle hardware.',
    contributions: ['Designed, implemented, and maintained real-time HMI and ADAS visualizations.', 'Owned core architecture for processing live vehicle and sensor data.', 'Optimized CPU, GPU, memory usage, and startup time, working closely with UX, product, and platform teams.'],
    skills: ['Embedded Unity', 'Live data', 'Profiling']
  },
  {
    slug: 'gravity-lane-981', title: 'Gravity Lane 981', category: 'First-person puzzle', color: '#79e3da', team: 'ByteRockers’ Games', scope: 'Unreleased vertical slice',
    gallery: { url: 'https://www.artstation.com/artwork/WmXAGv', label: 'Gallery by Dennis Bölke' },
    intro: 'A library turned on its side, a pool table and a very different sense of which way is down.',
    summary: 'I joined the Gravity Lane 981 team after working on Insurmountable. We built a playable vertical slice of a first-person puzzle game set in rooms where gravity changes how you read the space.',
    reflection: 'Gravity Lane never got a commercial release. I still wish people could play it. It’s the best-looking project I’ve worked on, and the most fun I’ve had making a game. That had a lot to do with the people. We went on to build the original Beat Slayer prototype together.',
    skills: ['Unity', 'C#', 'Puzzle mechanics']
  }
];
