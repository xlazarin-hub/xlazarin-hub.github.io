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
    tooling: {
      title: 'Keeping Steam builds compatible',
      text: 'The demo and the full game had different Steam App IDs. It was easy to build one with the other’s settings, so I built a custom version of Unity’s Build Settings window. The team could select a Steam release, choose the target app and have the tool apply the right ID and hide development options such as cheats.',
      result: 'I also automated the build number increment and added a version check to matchmaking. Players could only match with others running the same build.'
    },
    contributions: [
      'Led implementation of the multiplayer architecture, including authentication and session management.',
      'Built character customization systems and asset recording pipelines for live operations.'
    ],
    skills: ['PlayFab', 'Steam P2P', 'Matchmaking', 'Unity build tools']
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
    slug: 'mercedes-benz-hmi', title: 'Mercedes-Benz HMI', category: 'Automotive visualization', color: '#fbbe7f', team: 'Siili Auto · Mercedes-Benz', scope: 'MBUX Surround Navigation',
    photo: {
      src: '/media/mbux-surround-navigation.webp',
      alt: 'The CLA driver display shows a left turn in 20 metres, with blue arrows between nearby vehicles.',
      source: 'https://www2.mercedes-benz.com.br/passengercars/models/saloon/cla/overview.html'
    },
    intro: 'I designed how Unity turns live navigation data into arrows, lane dividers and traffic lights on the MBUX Surround Navigation driver display.',
    summary: 'At Siili Auto, I worked on the 3D view that combines route guidance and nearby traffic in the Mercedes-Benz CLA. The hardest part was keeping the display in step with the road. Even when signals arrived on time, the scene could already be out of date by the time Unity drew it.',
    caseStudy: {
      title: 'Keeping the scene current',
      steps: [
        {
          title: 'Read updates off the main thread',
          text: 'I designed how we processed incoming navigation data. We read updates on a separate thread, converted them into a model of the road and combined them with vehicle signals such as speed.'
        },
        {
          title: 'Account for changes between frames',
          text: 'An object could appear in one update and disappear in the next, all before Unity had time to draw it. We merged changes up to the current timestamp so the scene reflected both additions and removals.'
        },
        {
          title: 'Balance smooth motion against accuracy',
          text: 'We interpolated positions linearly and adjusted the interpolation speed to the car’s velocity. More smoothing looked better in isolation, but it could put the display out of sync with what the driver saw through the windshield.'
        }
      ],
      outcome: 'We chose to let objects move a little faster during occasional corrections so the display could catch up with the road.'
    },
    tooling: {
      title: 'Testing a route without a car',
      text: 'I built a Unity Editor tool that could simulate most of the signals we needed. We could lay out a navigation path, spawn objects and change vehicle signals to reproduce a scenario at a desk.',
      result: 'The same tool let us compare incoming data with the state Unity was processing. When something looked wrong on screen, we could check whether the discrepancy was already present in the input.'
    },
    references: [
      { label: 'Mercedes-Benz · CLA feature overview', url: 'https://media.mercedes-benz.com/en/press-kit/512dd185-9ea7-49cb-89b5-c24a2be1b257/article/864f744f-0589-41e3-ad39-bc20c057ec4d' },
      { label: 'Unity · CLA presentation with Mercedes-Benz', url: 'https://unity.com/resources/next-gen-car-experiences-mercedes-cla' }
    ],
    contributions: [
      'I designed the asset structure and placement logic for navigation arrows, lane dividers and traffic lights, including how their materials and animations responded to updates.',
      'Unity shared the onboard computer with other applications. To keep startup time short, we loaded a minimal version of the application first and precompiled shaders.',
      'I worked with UX, product and platform teams to reduce CPU load, GPU load and memory use on the embedded hardware.'
    ],
    skills: ['Embedded Unity', 'Multithreading', 'Real-time visualization', 'Editor tools']
  },
  {
    slug: 'gravity-lane-981', title: 'Gravity Lane 981', category: 'First-person puzzle', color: '#79e3da', team: 'ByteRockers’ Games', scope: 'Unreleased vertical slice',
    gallery: { url: 'https://www.artstation.com/artwork/WmXAGv', label: 'Gallery by Dennis Bölke' },
    video: { src: '/media/gravity-lane-981.mp4', poster: '/media/gravity-lane-981.webp' },
    intro: 'I built the animation system for Greg, a talking hamster who had to keep blinking, speaking and reacting to the player, even as his pose changed.',
    summary: 'Gravity Lane 981 was a first-person puzzle game where players could change the direction of gravity for individual objects. Over roughly two years, our team grew to 15 people, including three developers. We built eight puzzle levels that took about 20 to 60 minutes to play.',
    role: {
      ownership: 'I joined as a Unity developer. This was where I started moving into technical art. I implemented all the animations and worked with two animators to decide how to author and export the clips.',
      handoff: 'One developer built the level editor and focused on level design. Another handled movement, gravity and story integration. That gave me room to focus on animation tools, rendering and performance.'
    },
    caseStudy: {
      title: 'Keeping the hamster in character',
      steps: [
        {
          title: 'Let several animations play at once',
          text: 'Greg rode on the player’s gravity gun. He might be halfway through a line of dialogue when the player moved. He needed to react and change his pose without interrupting his mouth movements or even a blink.'
        },
        {
          title: 'Give each layer control of the right bones',
          text: 'I used Unity’s animation layers and masks to control which parts of the rig each clip could affect. A pose could override the bones driving a smaller movement and leave the hamster looking stiff. The animators and I had to agree on which bones each clip should animate and check what actually came through in the export.'
        },
        {
          title: 'Cue poses alongside dialogue',
          text: 'I wrote custom Unity Timeline tracks to pair poses with spoken lines. Once the layers worked together, timing the performance was surprisingly straightforward.'
        }
      ],
      outcome: 'We could choreograph the dialogue while the hamster still reacted to what the player was doing in the moment.'
    },
    performance: {
      title: 'What could we safely combine?',
      text: 'I combined meshes in the rooms to reduce draw calls. The tricky part was deciding what could stay together. A prop that looked like part of the scenery might need to fall toward the ceiling independently a second later.',
      result: 'My teammate’s gravity system worked per object, outside Unity’s built-in physics. I had to preserve that independence when grouping the static parts of each room.'
    },
    contributions: [
      'I ported the game to URP and then HDRP, migrated shaders to Shader Graph and helped artists adapt their stylized PBR materials to a linear color workflow, including which textures to import as sRGB.',
      'An artist and I developed the lighting and baking workflow together. He later took over the bakes.',
      'I built shaders and effects with an artist who created the textures. One of our collaborations was the blue gravity beam.'
    ],
    reflection: 'It was the first time I’d worked on a team where everyone seemed to picture the same game. The animators wanted to figure out why a pose broke just as much as I did. One artist took over light baking, and another worked with me to get the most out of HDRP materials. That was how I’d always imagined making games would feel. We never released Gravity Lane commercially, and I still wish people could play it.',
    skills: ['Unity Timeline', 'Animation layers', 'HDRP', 'Shader Graph']
  }
];
