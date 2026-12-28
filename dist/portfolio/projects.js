const enProjects = {
    CD: {
        shortname: "Clon Digital",
        icon: "../img/CD.jpg",
        title: "Clon Digital",
        description: [
            "Clon Digital is a SaaS platform I developed during my time at Dypsela. The platform let users upload 3D models that were automatically optimized to under 100k triangles and 1K textures, so they could be viewed on low-end devices and in virtual reality. The platform worked on mobile (Android and iOS), VR, and PCs",
            "I developed the backend in Node.js on an AWS instance, with PostgreSQL on an RDS instance as the database. The decimation algorithm was on a Docker image that was executed on an instance only when needed. The landing page was on another AWS instance running wordpress and al the instances where kept under the url clondigital.com by a reverse proxy using nginx.  The 3D models could be used to create multiplayer rooms: each model automatically got a collider, and users could move around the room and talk to each other. You could also add PDFs, videos, and other models, control lighting and visibility, and room admins could restrict access or voice permissions for other users. The multiplayer ran on another AWS instance, also in Node.js, using websockets for real-time communication.",
            "The 3D models could also be viewed in augmented reality. In the example experience below, opening the left-hand menu shows the models, and clicking the QR icon opens a QR code that, when scanned, lets you view the AR experience on your phone.",
            "Links: the first one goes to the platform's main page, and the second to a sample room where you can try out the experience."
        ],
        photos: [
            { label: "Clon Digital, user page", first: true, type: "img", url: "../img/clon1.png" },
            { label: "Before entering a room", type: "img", url: "../img/clon2.png" },
            { label: "A sample room", type: "img", url: "../img/clon3.png" }
        ],
        links: [
            { label: "clondigital.com", url: "https://www.clondigital.com" },
            { label: "View sample room", url: "https://www.clondigital.com/VRUpload/di861rgvm7opp1fr.html?code=di861rgvm7opsnnz" }
        ]
    },
    AirT: {
        shortname: "AirT",
        icon: "../img/Airt.jpg",
        title: "AirT",
        description: [
            "This project was built over 3 months under a European grant at the public University of Valencia. It consisted of software to give commands to an automated drone. ",
            "In the app, the user could calibrate the drone, scan a room and upload its point cloud to Unity or use a Collada file, plan a path for the drone to follow automatically, and finally watch the drone fly along the drawn path."
        ],
        photos: [
            { label: "Video of how AirT worked", first: true, type: "video", url: "https://www.dropbox.com/scl/fi/5q78gz23979zy9yv2uadl/recordingAirtApp.mp4?rlkey=ajcac82i79wt7cpzdvh7uf8ja&st=yezgy2mu&raw=1" }
        ],
        links: [
            { label: "Project website", url: "https://airt.webs.upv.es/" }
        ]
    },
    BCE: {
        shortname: "Bank of Spain",
        icon: "../img/banco.jpg",
        title: "Bank of Spain",
        description: [
            "This project was built in one month for the Bank of Spain.",
            "It's a web viewer where users can take a guided tour of the Bank of Spain building in both VR and 2D. In the top-left corner there's a map to move between all the views of the bank, and some rooms have points of interest you can open to see AI-generated 3D objects from the bank, with a QR code to view them in augmented reality.",
            "This project was built using React.js."
        ],
        photos: [
            { label: "The opening screen with the instructions", first: true, type: "img", url: "../img/bce1.png" },
            { label: "One of the views containing a 3D object", type: "img", url: "../img/bce2.png" },
            { label: "Another example view", type: "img", url: "../img/bce3.png" }
        ],
        links: [
            { label: "Project website", url: "https://www.clondigital.com/internal/bce" }
        ]
    },
    Margon: {
        shortname: "Margon",
        icon: "../img/margon.png",
        title: "Dra. Margon y el viaje del agua",
        description: [
            "In this Dypsela project I worked on fixing audio desync on low-power devices, general optimizations, and making the app multilingual instead of having a separate app for each language.",
            "La Doctora Margon y el Viaje del Agua was an app built with Unity and Vuforia where children, using augmented reality on a phone or tablet along with a companion book, could see scenes explaining the journey of water.",
            "The secret code to access it is GLOBAL."
        ],
        photos: [
            { label: "The app's main menu", first: true, type: "img", url: "../img/margon1.jpg" },
            { label: "Once you scan the page, tap the green play button", type: "img", url: "../img/margon2.jpg" },
            { label: "Example scene", type: "img", url: "../img/margon3.jpg" }
        ],
        links: [
            { label: "App link", url: "https://www.dropbox.com/scl/fi/e2vf3rlhc8hrou16tyu0k/Doctora-Margon.apk?rlkey=o6hxd4tre1qnwmtjrgvj8rwma&st=3815ftj6&dl=0" },
            { label: "Book link", url: "https://www.doctoramargon.com/wp-content/uploads/2019/02/La-Doctora-Margon-y-el-Gran-Viaje-del-agua.pdf" }
        ]
    },
    PRL: {
        shortname: "PRL",
        icon: "../img/PRL.png",
        title: "PRL (Occupational Risk Prevention)",
        description: [
            "In this Dypsela project I worked on programming a virtual reality app for Android phones using Unity.",
            "In the app, whose goal was to train Global Omnium workers in occupational risk prevention, a worker profile was created first. After creating the profile, the worker put on cardboard VR glasses and started the VR experience, where a supervisor sent tasks through a chat.",
            "When choosing a task, on one of the 2 maps built for the experience, the worker could move around and repair pipes, clean asbestos, or handle other occupational risk tasks. At the end of the task, a final screen judged whether the worker had followed the correct steps, such as making sure there was no gas buildup in a basement or that the asbestos had been properly cleaned."
        ],
        photos: [
            { label: "First scene, where you had to cut an asbestos pipe, behind the asbestos cleanup truck", first: true, type: "img", url: "https://static.tumblr.com/upjk3mf/6VGqkym9c/foto2.png" },
            { label: "Second scenario, indoors, where you had to replace a pipe-cleaning pump.", type: "img", url: "https://static.tumblr.com/upjk3mf/V5Fqkym8q/foto6.png" },
            { label: "Second scenario, outdoors", type: "img", url: "https://static.tumblr.com/upjk3mf/ol6qkym89/foto5.png" },
            { label: "Quest port of the app, showing the worker registration interface", type: "img", url: "../img/PRL4.png" }
        ],
        links: []
    },
    ULL: {
        shortname: "UlldeBou",
        icon: "../img/Ull.png",
        title: "Ull de Bou",
        description: [
            "Reusing the movement system from the PRL app, we built a guided tour with a 3D model of the Ull de Bou water treatment plant.",
            "The application was developed in Unity. With the Quest controllers you'd draw an arrow and choose where to teleport."
        ],
        photos: [
            { label: "Photo of the tour", first: true, type: "img", url: "https://static.tumblr.com/upjk3mf/DUYqkynog/ulldebou.jpg" },
            { label: "Photo of the indoor tour", type: "img", url: "https://static.tumblr.com/upjk3mf/jsJtjt7r3/ulldebou2.png" },
            { label: "Video of how the app worked", type: "video", url: "https://drive.google.com/file/d/1cYs4KIx8E99EL4nOv9aWKI4gFVYAcPw2/preview" }
        ],
        links: []
    },
    Hospital: {
        shortname: "Hospital",
        icon: "../img/hospital.png",
        title: "Hospital",
        description: [
            "An app built in Godot for a hospital, where a 3D model from Unreal Metahuman, attached to the Quest controllers, is overlaid on a training device for doctors used to practice inserting tubes through the mouth."
        ],
        photos: [
            { label: "App video", type: "video", first: true, url: "https://drive.google.com/file/d/1RiG57CjL_ainLzEWZkqM_UCnatcRvAk4/preview" }
        ],
        links: []
    },
    Bomberos: {
        shortname: "Firefighters",
        icon: "../img/firefighter.png",
        title: "Firefighters",
        description: [
            "This was a demo built in a couple of days for a fire department.",
            "Built in Unity, we created an Android app showing a map of an area that needed responders and, since the app had an online component connecting several users, the session host could place responders on the ground while the rest of the users watched where they were placed.",
            "The app used augmented reality so you could view the terrain as if it were a scale model."
        ],
        photos: [
            { label: "App screenshot", type: "img", first: true, url: "https://static.tumblr.com/upjk3mf/DVoqkyyx8/screenshot_2020-12-07-13-29-07-736_com.dypsela.incendio.jpg" }
        ],
        links: []
    },
    TFG: {
        shortname: "TFG",
        icon: "../img/tfg.png",
        title: "Bachelor's Thesis (TFG)",
        description: [
            "My Bachelor's thesis was a video game built in Unity that used machine learning, called Rufidio's Adventure.",
            "The game is an idle game, meaning a game where the player manages incremental resources and it mostly plays itself.",
            "The game uses machine learning through neural networks to control the main character, and it had 2 phases. In the first, the player would tell the protagonist, at home, to learn a skill using money; in the second, on a jumping level, the protagonist would try to complete the level automatically and earn money to learn skills.",
            "Because of how old this project is, the Unity version is very outdated and wasn't compatible with some of the processes used, which I had to build from scratch.",
            "The first video shows the idle game part, where the player teaches the protagonist to jump. In the second you can see the protagonist learning the map, going home to rest when needed, and upgrading resting methods with coins. In the third you can see the effects of upgrading items. And in the last one, how it learns to attack in order to complete the game."
        ],
        photos: [
            { label: "the idle game part, where the player teaches the protagonist to jump.", first: true, type: "video", url: "https://drive.google.com/file/d/0B6rsjhW1bXvvTWJQbHJLSnJJTUE/preview?resourcekey=0-FSlhOW71dvxUVaYefh4zjA" },
            { label: "Here you can see the protagonist learning the map, going home to rest when needed, and upgrading resting methods with coins.", type: "video", url: "https://drive.google.com/file/d/0B6rsjhW1bXvvQVFOZlJnQkZiek0/preview?resourcekey=0--DPQTI5semOwZ-EoRUYBkg" },
            { label: "3rd video", type: "video", url: "https://drive.google.com/file/d/0B6rsjhW1bXvvSkZTMU4zS0RrZGc/preview?resourcekey=0-pLr46HVm265FJhxKHkCjqA" },
            { label: "4th video", type: "video", url: "https://drive.google.com/file/d/0B6rsjhW1bXvvS01Cb3hyRUVRckE/preview?resourcekey=0-NlFz6pRXGoWzPnXVlit4tA" }
        ],
        links: [
            { label: "Game download link", url: "https://drive.google.com/file/d/0B6rsjhW1bXvvS3NHczExdWVmUE0/view?usp=sharing&resourcekey=0-EPB2em1doBkyDKGF4DkPnA" }
        ]
    },
    TFM: {
        shortname: "TFM",
        icon: "../img/universidad.png",
        title: "Master's Thesis (TFM)",
        description: [
            "This was my Master's thesis project. It involved implementing RTDesk (Real Time Discrete Simulation Kernel, a C++ library designed for real-time management of discrete events) in Unity, replacing Unity's C# methods with methods managed by UPV's RTDesk engine.",
            "I managed to replace Unity's FixedUpdate, LateUpdate and Update methods with my own, improving fps by 17% and increasing the number of enemies on the map to 1000.",
            "There are some bugs because the Unity engine I used didn't expose its methods for modification, so complex workarounds were needed to change it."
        ],
        photos: [
            { label: "Screenshot of the sample game built to test the engine.", first: true, type: "img", url: "https://static.tumblr.com/upjk3mf/uKbql4m2r/rtdesk_game.png" }
        ],
        links: [
            { label: "Thesis document with more details.", url: "https://riunet.upv.es/entities/publication/81d6b515-7f89-4a7b-a145-7007427b02a9" }
        ]
    },
    Vuf: {
        shortname: "Vuforia",
        icon: "../img/vuforia.jpg",
        title: "Vuforia Game",
        description: [
            "This game was built for an augmented reality course using Unity and Vuforia.",
            "The game consists of shooting down planes that come out of a Vuforia marker in augmented reality."
        ],
        photos: [
            { label: "Video", first: true, type: "video", url: "https://drive.google.com/file/d/1Ty-2GTCgjkZJRwzEpY7glePIiuvQStWY/preview" }
        ],
        links: []
    },
    Jhon: {
        shortname: "Jhon",
        icon: "../img/wizard.png",
        title: "Jhon's Magical Adventures",
        description: [
            "This game, built with a classmate, was the first video game we made during our degree.",
            "Built in Starling (an open-source JavaScript engine), it's an adventure game where you control a wizard who must reach the end of a map, plus a map editor where you can create your own levels."
        ],
        photos: [
            { label: "Video", first: true, type: "video", url: "https://www.dropbox.com/scl/fi/3rsr97hd5tl4ohyg42k67/jhon.webm?rlkey=b3icmb3iw78p8a2lxrbp1oxpd&st=roeun2ie&raw=1" }
        ],
        links: []
    },
    Pokedex: {
        shortname: "Pokedex",
        icon: "../img/pokemon.png",
        title: "Pokedex",
        description: [
            "This app was the final project for the Android applications course.",
            "Built in Java for Android, it's a simple app that calls pokeapi.co to get information about each Pokémon.",
            "Remade in Vue.js to learn Vue, used pinia store to store the favourited pokemon and indexdb to cache the calls to the pokeapi.co"
        ],
        photos: [
            { label: "Photo of a Pokémon", first: true, type: "img", url: "https://static.tumblr.com/upjk3mf/fuqohskkt/screenshot_20161207-023732.png" },
            { label: "Photo of the full Pokémon list", type: "img", url: "https://static.tumblr.com/upjk3mf/o3Aohskkw/screenshot_20161207-023750.png" }
        ],
        links: [
            { label: "Remake", url: "https://drain111.github.io/pokedex/" }
        ]
    },
    Unreal: {
        shortname: "Unreal",
        icon: "../img/unreal.png",
        title: "Unreal Game",
        description: [
            "This game, built with another classmate, was the final project for the AI course.",
            "Built in Unreal and C++, it's a game where you compete against 3 AIs to reach the top. It was mainly built to learn about pathfinding using navmesh and node direction using A*."
        ],
        photos: [
            { label: "video", first: true, type: "video", url: "https://www.dropbox.com/scl/fi/anym2tdcbxm3yoxb8u452/VulcanEscape.mp4?rlkey=w0hyloqlveolqxo7c48j8gpos&st=re6rn5f6&raw=1" }
        ],
        links: []
    },
    WebGL: {
        shortname: "WebGL",
        icon: "../img/majora.jpg",
        title: "WebGL",
        description: [
            "This website was built by me for a 3D graphics development course.",
            "Built in JavaScript and pure WebGL with no engine, it's the example you can see above, showing a scene inspired by The Legend of Zelda."
        ],
        photos: [
            { label: "Model image", first: true, type: "img", url: "https://static.tumblr.com/upjk3mf/nnQtjtk5v/majora_s.png" }
        ],
        links: [
            { label: "Link to the website", url: "https://adricarb.tumblr.com/webgl" }
        ]
    },
    Android: {
        shortname: "Android",
        icon: "../img/android.png",
        title: "Android AR",
        description: [
            "This app was the final project for the computer vision course.",
            "Built in Java for Android, it was an app that sent the camera image to another Java server that used OpenCV to analyze the image and detect whether the object, of the color specified at the start of the app, collided with the falling objects."
        ],
        photos: [
            { label: "Video", first: true, type: "video", url: "https://www.dropbox.com/scl/fi/k04i3vfw3g3l1qmk7v1ud/final.mp4?rlkey=ot0em35bf5atfgir22p7fzc4i&st=y5qqhsco&raw=1" }
        ],
        links: []
    },
    GJ: {
        shortname: "Penguin",
        icon: "../img/penguin.png",
        title: "Penguin",
        description: [
            "This game was made for a Game Jam together with several people credited on the website.",
            "Built in Unity in 3 days, it's a game where you have to help a penguin escape a ship."
        ],
        photos: [
            { label: "First screen", first: true, type: "img", url: "https://img.itch.zone/aW1hZ2UvMTE5MDk5LzUxNDcxMTQucG5n/original/8ZNKII.png" },
            { label: "Second screen", type: "img", url: "https://img.itch.zone/aW1hZ2UvMTE5MDk5LzUxNDcxMjcucG5n/original/LHu8Yn.png" }
        ],
        links: [
            { label: "Download the game on itch.io", url: "https://urkaz.itch.io/penguin" }
        ]
    },
    ME: {
        shortname: "About me",
        icon: "../img/profile3.jpg",
        title: "About me",
        description: [
            "My name is Adrián Carboneras Mas. I'm a software developer with a degree in Video Game Design and Development and a Master's degree in Artificial Intelligence, Pattern Recognition and Digital Image Processing from UPV.",
            "My native language is Spanish and I've got the C1 title in English.",
            "I worked for 6 months at UPV on the AirT project, programming the interface to control a drone, and 7 years at Dypsela as a Unity developer developing apps like Margon, full stack engineer on Clon Digital, and systems administrator using AWS to run Clon DIgital.",
            "If you'd like to get in touch, my email is adriacs23@gmail.com."
        ],
        photos: [
            { label: "", first: true, type: "img", url: "../img/20250402_173658.jpg" }
        ],
        links: [
            { label: "LinkedIn", url: "https://www.linkedin.com/in/adrián-carboneras-mas-b1bb36109" },
            { label: "GitHub", url: "https://github.com/drain111?tab=repositories" }
        ]
    },
    Attr: {
        shortname: "Attributions",
        icon: "../img/universidad.png",
        title: "Attributions",
        description: [
            "Some of the icons on this website come from Flaticon, and the carousel design was made possible thanks to Bootstrap. Some icons come from Font Awesome. Here's the attribution for each of the Flaticon icons:"
        ],
        photos: [],
        links: [
            { label: "Hospital iconos creados por Magnific - Flaticon", url: "https://www.flaticon.es/iconos-gratis/hospital" },
            { label: "Firefighter icons created by Futuer - Flaticon", url: "https://www.flaticon.com/free-icons/firefighter" },
            { label: "Universidad iconos creados por Hilmy Abiyyu A. - Flaticon", url: "https://www.flaticon.es/iconos-gratis/universidad" },
            { label: "Wizard icons created by Magnific - Flaticon", url: "https://www.flaticon.com/free-icons/wizard" },
            { label: "Android icons created by Magnific - Flaticon", url: "https://www.flaticon.com/free-icons/android" },
            { label: "Gaming icons created by Hilmy Abiyyu A. - Flaticon", url: "https://www.flaticon.com/free-icons/gaming" },
            { label: "Bootstrap", url: "https://getbootstrap.com/" },
            { label: "Font Awesome", url: "https://fontawesome.com/" }
        ]
    },
    Buscaminas: {
        shortname: "Minesweeper",
        icon: "../img/game.png",
        title: "Minesweeper",
        description: [
            "Play classic Minesweeper right here."
        ],
        photos: [
            { label: "Minesweeper", first: true, type: "game", url: "https://minesweeper.one/" }
        ],
        links: [
            { label: "Open in a new tab", url: "https://minesweeper.one/" }
        ]
    },
    Solitario: {
        shortname: "Solitaire",
        icon: "../img/game.png",
        title: "Solitaire",
        description: [
            "Play classic Solitaire right here."
        ],
        photos: [
            { label: "Solitaire", first: true, type: "game", url: "https://games.htmlgames.com/JSSolitaire/" }
        ],
        links: [
            { label: "Open in a new tab", url: "https://games.htmlgames.com/JSSolitaire/" }
        ]
    },
    SpaceCadet: {
        shortname: "Space Cadet",
        icon: "../img/game.png",
        title: "Space Cadet",
        description: [
            "Play classic Space Cadet pinball right here."
        ],
        photos: [
            { label: "Space Cadet", first: true, type: "game", url: "https://98.js.org/programs/pinball/space-cadet.html" }
        ],
        links: [
            { label: "Open in a new tab", url: "https://98.js.org/programs/pinball/space-cadet.html" }
        ]
    },
    Mediasoup: {
        shortname: "MediaSoup",
        icon: "fa-video",
        iconType: "fa",
        title: "MediaSoup Video/Voice Chat",
        description: [
            "A video and voice chat application built with Angular (frontend) and NestJS (backend), using mediasoup for real-time WebRTC communication. The app features a hexagonal architecture design for the login system, supporting fake login, custom OAuth login, and Google login.",
            "Redis is used to store created rooms and chat messages, with the ability to choose between two Redis libraries (ioredis or node-redis) through the hexagonal pattern. Users can screen share during calls, and admins have controls to kick, mute, or turn off cameras of other participants.",
            "The app records conversations which are sent to a transcriber service. The transcriber also uses hexagonal architecture to support self-hosted Whisper or Google's transcription API (which is paid). An LLM is used to analyze the transcription, with multiple model options available. The analysis is saved as a text file and can be emailed if configured via a server environment variable.",
            "The source code is available on GitHub. I attempted to deploy it to a cloud provider for a live demo but found no free hosting option suitable for a mediasoup SFU."
        ],
        photos: [
            { label: "Login screen with hexagonal design", first: true, type: "img", url: "../img/mediasoup1.png" },
            { label: "Room creation", type: "img", url: "../img/mediasoup2.png" },
            { label: "Video call with the text chat", type: "img", url: "../img/mediasoup3.png" }
        ],
        links: [
            { label: "View on GitHub", url: "https://github.com/drain111/Media-soup-angular-" }
        ]
    }
};
const esProjects = {
    CD: {
        shortname: "Clon Digital",
        icon: "../img/CD.jpg",
        title: "Clon Digital",
        description: [
            "Clon Digital es un SaaS que desarrollé durante mi etapa en dypsela. La plataforma permitía subir modelos 3D que se optimizaban automáticamente por debajo de 100k triángulos y texturas de 1K, para que pudieran visualizarse en dispositivos de gama baja y en realidad virtual. La plataforma funcionaba tanto en móvil (Android e iOS), VR y PCs",
            "Desarrollé el backend en Node.js sobre una instancia de AWS, con PostgreSQL en una instancia RDS como base de datos. El algoritmo de decimación se encuentra en un contenedor de Docker que se ejecutaba en una instancia solo cuando se necesitaba. La landing se encontraba en otra instancia de AWS y funcionaba en WordPress, el cual mantenía unidos en la dirección clondigital.com a través de un proxy reverso nginx. Los modelos 3D podían usarse para crear salas multijugador: cada modelo recibía automáticamente un colisionador, y los usuarios podían moverse por la sala y hablar entre ellos. También era posible añadir PDFs, vídeos y otros modelos, controlar la iluminación y la visibilidad, y los administradores de la sala podían restringir el acceso o los permisos de voz de otros usuarios. El multijugador corría sobre otra instancia de AWS también en node.js que usaba websockets para comunicaciones en tiempo real.",
            "Los modelos 3D también podían visualizarse en realidad aumentada. En la experiencia de ejemplo de abajo, abriendo el menú izquierdo se pueden ver los modelos y al hacer clic en el icono de QR, se abrirá un QR que al escanear te permitirá visualizar en el móvil la realidad aumentada.",
            "Enlaces: el primer enlace es a la página principal de la plataforma y el segundo sala de ejemplo para probar la experiencia."
        ],
        photos: [
            { label: "Clon Digital, página de usuario", first: true, type: "img", url: "../img/clon1.png" },
            { label: "Antes de entrar en una sala", type: "img", url: "../img/clon2.png" },
            { label: "Una sala de ejemplo", type: "img", url: "../img/clon3.png" }
        ],
        links: [
            { label: "clondigital.com", url: "https://www.clondigital.com" },
            { label: "Ver sala de ejemplo", url: "https://www.clondigital.com/VRUpload/di861rgvm7opp1fr.html?code=di861rgvm7opsnnz" }
        ]
    },
    AirT: {
        shortname: "AirT",
        icon: "../img/Airt.jpg",
        title: "AirT",
        description: [
            "Este proyecto fue creado en 3 meses bajo una beca europea en la Universidad pública de Valencia. Consistía en un software para dar órdenes a un dron automático.",
            "En la app, el usuario podía calibrar el dron, escanear una habitación y subir su nube de puntos a Unity o usar un archivo collada, programar un camino para que el dron lo siga automáticamente y finalmente ver el dron volar por el camino dibujado."
        ],
        photos: [
            { label: "Video de como funcionaba AirT", first: true, type: "video", url: "https://www.dropbox.com/scl/fi/5q78gz23979zy9yv2uadl/recordingAirtApp.mp4?rlkey=ajcac82i79wt7cpzdvh7uf8ja&st=yezgy2mu&raw=1" }
        ],
        links: [
            { label: "Web del proyecto", url: "https://airt.webs.upv.es/" }
        ]
    },
    BCE: {
        shortname: "Banco de España",
        icon: "../img/banco.jpg",
        title: "Banco de España",
        description: [
            "Este proyecto se desarrolló en un mes para el Banco de España.",
            "Es un visor web donde el usuario puede realizar una visita guiada tanto en VR como en 2D del edificio del Banco de España. En la esquina superior izquierda hay un mapa donde el usuario se puede mover entre todas las vistas del banco, y en algunas habitaciones hay puntos de interés que el usuario puede abrir para ver objetos en 3D del banco hechos con IA con un QR para verlo en Realidad Aumentada.",
            "Este proyecto se realizó usando React.js."
        ],
        photos: [
            { label: "La pantalla del principio donde aparecen las instrucciones", first: true, type: "img", url: "../img/bce1.png" },
            { label: "Una de las vistas que contiene un objeto 3d", type: "img", url: "../img/bce2.png" },
            { label: "Otra vista de ejemplo", type: "img", url: "../img/bce3.png" }
        ],
        links: [
            { label: "Web del proyecto", url: "https://www.clondigital.com/internal/bce" }
        ]
    },
    Margon: {
        shortname: "Margon",
        icon: "../img/margon.png",
        title: "La doctora Margon y el Viaje del agua",
        description: [
            "En este proyecto de dypsela trabajé para arreglar la desincronización de audio en dispositivos de baja potencia, optimizaciones y hacer la app multilenguaje, en vez de tener varias apps para cada idioma.",
            "La Doctora Margon y el Viaje del agua era una app que usaba Unity y Vuforia donde los niños, usando la realidad aumentada con el móvil/tablet y un libro de compañía podían ver escenas donde se les explicaba el viaje del agua.",
            "El código secreto para acceder es GLOBAL."
        ],
        photos: [
            { label: "El menu inicial de la app", first: true, type: "img", url: "../img/margon1.jpg" },
            { label: "Una vez escaneada la página, pulsa en el botón verde de play", type: "img", url: "../img/margon2.jpg" },
            { label: "Ejemplo de escena", type: "img", url: "../img/margon3.jpg" }
        ],
        links: [
            { label: "Link a la app", url: "https://www.dropbox.com/scl/fi/e2vf3rlhc8hrou16tyu0k/Doctora-Margon.apk?rlkey=o6hxd4tre1qnwmtjrgvj8rwma&st=3815ftj6&dl=0" },
            { label: "Link al libro", url: "https://www.doctoramargon.com/wp-content/uploads/2019/02/La-Doctora-Margon-y-el-Gran-Viaje-del-agua.pdf" }
        ]
    },
    PRL: {
        shortname: "PRL",
        icon: "../img/PRL.png",
        title: "PRL",
        description: [
            "En este proyecto de dypsela trabajé programando una app de realidad virtual para teléfonos de Android usando Unity.",
            "En la app, cuyo objetivo era entrenar a los trabajadores de Global Omnium para Prevención de Riesgos Laborales, primero se creaba un perfil del trabajador. Tras crear el perfil, el trabajador se ponía las gafas de cardboard y comenzaba la experiencia de RV, donde un supervisor enviaba tareas a través de un chat.",
            "Al elegir una tarea, en 1 de los 2 mapas creados para la experiencia, el trabajador se podía mover y reparar tuberías, limpiar amianto o realizar otras tareas de riesgos laborales. Al acabar la tarea se juzgaba en una pantalla final si el trabajador había seguido los pasos correctos, como asegurarse de que no había acumulación de gas en un sótano o si se había limpiado correctamente el amianto."
        ],
        photos: [
            { label: "Primera escena, donde había que cortar una tubería de amianto, detrás del camión de limpieza de amianto", first: true, type: "img", url: "https://static.tumblr.com/upjk3mf/6VGqkym9c/foto2.png" },
            { label: "Segundo escenario, interior, donde había que cambiar una bomba de limpieza de tuberías.", type: "img", url: "https://static.tumblr.com/upjk3mf/V5Fqkym8q/foto6.png" },
            { label: "Segundo escenario, exterior", type: "img", url: "https://static.tumblr.com/upjk3mf/ol6qkym89/foto5.png" },
            { label: "Port a Quest de la app, donde se ve la interfaz de registro de trabajadores", type: "img", url: "../img/PRL4.png" }
        ],
        links: []
    },
    ULL: {
        shortname: "UlldeBou",
        icon: "../img/Ull.png",
        title: "Ull de Bou",
        description: [
            "Reusando el movimiento de la app de PRL se realizó una visita guiada con un modelado en 3D de la planta de tratamiento de agua de ULL de Bou.",
            "La aplicación fue desarrollada en Unity. Con los mandos de las quest creabas una flecha y elegías dónde teletransportarte."
        ],
        photos: [
            { label: "Foto de la visita", first: true, type: "img", url: "https://static.tumblr.com/upjk3mf/DUYqkynog/ulldebou.jpg" },
            { label: "Foto de la visita interior", type: "img", url: "https://static.tumblr.com/upjk3mf/jsJtjt7r3/ulldebou2.png" },
            { label: "Video de como funcionaba la app", type: "video", url: "https://drive.google.com/file/d/1cYs4KIx8E99EL4nOv9aWKI4gFVYAcPw2/preview" }
        ],
        links: []
    },
    Hospital: {
        shortname: "Hospital",
        icon: "../img/hospital.png",
        title: "Hospital",
        description: [
            "Una app hecha en godot para un hospital donde un modelo 3d sacado de Unreal Metahuman, que está atado a los mandos de las quest, se sobrepone sobre un dispositivo de entrenamiento para médicos que sirve para practicar la inserción de sondas por la boca."
        ],
        photos: [
            { label: "Video de la app", type: "video", first: true, url: "https://drive.google.com/file/d/1RiG57CjL_ainLzEWZkqM_UCnatcRvAk4/preview" }
        ],
        links: []
    },
    Bomberos: {
        shortname: "Bomberos",
        icon: "../img/firefighter.png",
        title: "Bomberos",
        description: [
            "Esta fue una demo realizada en un par de días para un departamento de bomberos.",
            "Realizado en Unity, creamos una app para android en la que se veia el mapa de una zona que necesitaría efectivos y, debido a que la app tenía un componente online donde varios se conectaban, el host de la sesión podía emplazar efectivos en el terreno mientras el resto de usuarios visualizaban donde los ponían.",
            "La app era de Realidad Aumentada para poder observar el terreno como si fuera una maqueta."
        ],
        photos: [
            { label: "Imagen de la app", type: "img", first: true, url: "https://static.tumblr.com/upjk3mf/DVoqkyyx8/screenshot_2020-12-07-13-29-07-736_com.dypsela.incendio.jpg" }
        ],
        links: []
    },
    TFG: {
        shortname: "TFG",
        icon: "../img/tfg.png",
        title: "TFG",
        description: [
            "Mi trabajo de final de grado fue un videojuego realizado en Unity que usaba machine learning llamado Rufidio's Adventure.",
            "El videojuego es un idle game, que viene a ser juegos donde el usuario gestiona recursos incrementales y se juegan mayormente solos.",
            "El juego usa aprendizaje automático a través de redes neuronales para controlar al personaje principal y consistía en 2 fases. La primera, donde el usuario ordenaba al protagonista en su casa aprender una habilidad usando dinero y la segunda, donde en un nivel de saltos, el protagonista intentaba completar el nivel automáticamente y conseguir dinero para aprender habilidades.",
            "Debido a la cantidad de tiempo que hace de este proyecto, la versión de Unity es muy vieja y no era compatible con algunos procesos usados, que tuve que desarrollar desde 0.",
            "El primer video enseña la parte del idle game, donde el jugador enseña al protagonista a saltar. En el segundo se puede ver al protagonista aprendiendo el mapa, volviendo a la casa para descansar ya que lo necesita y actualizando con monedas los métodos de descanso. En el tercero se pueden ver los efectos de mejorar los items. Y en el último como aprende a atacar para poder completar el juego."
        ],
        photos: [
            { label: "la parte del idle game, donde el jugador enseña al protagonista a saltar.", first: true, type: "video", url: "https://drive.google.com/file/d/0B6rsjhW1bXvvTWJQbHJLSnJJTUE/preview?resourcekey=0-FSlhOW71dvxUVaYefh4zjA" },
            { label: "Aqui se puede ver al protagonista aprendiendo el mapa, volviendo a la casa para descansar ya que lo necesita y actualizando con monedas los métodos de descanso.", type: "video", url: "https://drive.google.com/file/d/0B6rsjhW1bXvvQVFOZlJnQkZiek0/preview?resourcekey=0--DPQTI5semOwZ-EoRUYBkg" },
            { label: "3º video", type: "video", url: "https://drive.google.com/file/d/0B6rsjhW1bXvvSkZTMU4zS0RrZGc/preview?resourcekey=0-pLr46HVm265FJhxKHkCjqA" },
            { label: "4º video", type: "video", url: "https://drive.google.com/file/d/0B6rsjhW1bXvvS01Cb3hyRUVRckE/preview?resourcekey=0-NlFz6pRXGoWzPnXVlit4tA" }
        ],
        links: [
            { label: "Enlace de descarga al juego", url: "https://drive.google.com/file/d/0B6rsjhW1bXvvS3NHczExdWVmUE0/view?usp=sharing&resourcekey=0-EPB2em1doBkyDKGF4DkPnA" }
        ]
    },
    TFM: {
        shortname: "TFM",
        icon: "../img/universidad.png",
        title: "TFM",
        description: [
            "Este fue mi proyecto de final de master. Consistía en implementar RTDesk(Real Time Discrete Simulation Kernel es una librería desarrollada en C++ diseñada para la gestión temporal de eventos discretos en tiempo real. ) en Unity reemplazando los métodos de Unity de C# por métodos manejados por el motor de la UPV RTDesk.",
            "Conseguí sustituir los métodos FixedUpdate, LateUpdate and Update de Unity por los mios con una mejora de un 17% de fps y un aumento de 1000 enemigos en el mapa.",
            "Hay algunos fallos debido a que el motor de Unity que usaba no tenía expuestos sus métodos como para modificarlos, por lo que se tuvo que hacer acciones complejas para modificarlo."
        ],
        photos: [
            { label: "Foto del juego de ejemplo diseñado para probar el motor.", first: true, type: "img", url: "https://static.tumblr.com/upjk3mf/uKbql4m2r/rtdesk_game.png" }
        ],
        links: [
            { label: "Documento de tfm donde se explica mejor.", url: "https://riunet.upv.es/entities/publication/81d6b515-7f89-4a7b-a145-7007427b02a9" }
        ]
    },
    Vuf: {
        shortname: "Vuforia",
        icon: "../img/vuforia.jpg",
        title: "Juego de Vuforia",
        description: [
            "Este juego desarrollado para una asignatura de realidad aumentada usa Unity y Vuforia.",
            "El juego consiste en derribar aviones que salen de un marcador de vuforia en Realidad Aumentada."
        ],
        photos: [
            { label: "Video", first: true, type: "video", url: "https://drive.google.com/file/d/1Ty-2GTCgjkZJRwzEpY7glePIiuvQStWY/preview" }
        ],
        links: []
    },
    Jhon: {
        shortname: "Jhon",
        icon: "../img/wizard.png",
        title: "Jhon's Magical Adventures",
        description: [
            "Este juego desarrollado junto a un compañero fue el primer videojuego que hicimos en la carrera.",
            "Desarrollado en Starling (motor de código abierto de JavaScript) el juego consiste en un videojuego de aventuras donde controlas a un mago que debe llegar al final de un mapa y a parte un editor donde puedes crear tu propio mapa."
        ],
        photos: [
            { label: "Video", first: true, type: "video", url: "https://www.dropbox.com/scl/fi/3rsr97hd5tl4ohyg42k67/jhon.webm?rlkey=b3icmb3iw78p8a2lxrbp1oxpd&st=roeun2ie&raw=1" }
        ],
        links: []
    },
    Pokedex: {
        shortname: "Pokedex",
        icon: "../img/pokemon.png",
        title: "Pokedex",
        description: [
            "Esta aplicación fue el proyecto final para la asignatura de aplicaciones de android.",
            "Desarrollado en Java para Android era una app simple que llamaba a pokeapi.co para obtener la información de cada pokemon.",
            "Recreado usando Vue.js, pinia store para favoritos y indexdb para cachear la api de pokeapi.co y evitar ataques de ddos desde mi web, con una UI mas bonita."
        ],
        photos: [
            { label: "Foto de un pokemon", first: true, type: "img", url: "https://static.tumblr.com/upjk3mf/fuqohskkt/screenshot_20161207-023732.png" },
            { label: "Foto de la lista de todos los pokemon", type: "img", url: "https://static.tumblr.com/upjk3mf/o3Aohskkw/screenshot_20161207-023750.png" }
        ],
        links: [
            { label: "Remake", url: "https://drain111.github.io/pokedex/" }
        ]
    },
    Unreal: {
        shortname: "Unreal",
        icon: "../img/unreal.png",
        title: "Juego de Unreal",
        description: [
            "Este juego desarrollado junto a otro compañero, fue el proyecto final de la asignatura de IA.",
            "Desarrollado en Unreal y C++, es un juego donde compites con 3 IA para llegar a la cima. Principalmente desarrollado para aprender sobre pathfinding usando navmesh y sobre la dirección de nodos usando A*."
        ],
        photos: [
            { label: "video", first: true, type: "video", url: "https://www.dropbox.com/scl/fi/anym2tdcbxm3yoxb8u452/VulcanEscape.mp4?rlkey=w0hyloqlveolqxo7c48j8gpos&st=re6rn5f6&raw=1" }
        ],
        links: []
    },
    WebGL: {
        shortname: "WebGL",
        icon: "../img/majora.jpg",
        title: "WebGL",
        description: [
            "Esta Web fue desarrollada por mí para una asignatura de desarrollo de gráficos en 3D.",
            "Desarrollado en JavaScript y en WebGL puro sin ningún motor, es el ejemplo que se puede ver previamente donde se muestra una escena inspirada en The Legend of Zelda."
        ],
        photos: [
            { label: "Imagen del modelo", first: true, type: "img", url: "https://static.tumblr.com/upjk3mf/nnQtjtk5v/majora_s.png" }
        ],
        links: [
            { label: "Enlace a la web", url: "https://adricarb.tumblr.com/webgl" }
        ]
    },
    Android: {
        shortname: "Android",
        icon: "../img/android.png",
        title: "Android RA",
        description: [
            "Esta aplicación fue el proyecto final para la asignatura de visión por computador.",
            "Desarrollado en Java para Android era una app que enviaba la imagen de la cámara a otro servidor en Java que usaba OpenCV para analizar la imagen y detectar si el objeto, del color dicho al principio de la app, colisionaba con los objetos que caían."
        ],
        photos: [
            { label: "Video", first: true, type: "video", url: "https://www.dropbox.com/scl/fi/k04i3vfw3g3l1qmk7v1ud/final.mp4?rlkey=ot0em35bf5atfgir22p7fzc4i&st=y5qqhsco&raw=1" }
        ],
        links: []
    },
    GJ: {
        shortname: "Pengüin",
        icon: "../img/penguin.png",
        title: "Pengüin",
        description: [
            "Este videojuego fue creado para una Game Jam junto a varias personas acreditadas en la web.",
            "Desarrollado en Unity en 3 días, es un videojuego donde tenemos que ayudar a un pingüino a escapar de un barco."
        ],
        photos: [
            { label: "Primera pantalla", first: true, type: "img", url: "https://img.itch.zone/aW1hZ2UvMTE5MDk5LzUxNDcxMTQucG5n/original/8ZNKII.png" },
            { label: "Segunda pantalla", type: "img", url: "https://img.itch.zone/aW1hZ2UvMTE5MDk5LzUxNDcxMjcucG5n/original/LHu8Yn.png" }
        ],
        links: [
            { label: "Descarga el juego en itch.io", url: "https://urkaz.itch.io/penguin" }
        ]
    },
    ME: {
        shortname: "Yo",
        icon: "../img/profile3.jpg",
        title: "Yo",
        description: [
            "Mi nombre es Adrián Carboneras Mas. Soy desarrollador de software con estudios de grado en Diseño y desarrollo de videojuegos y el Máster de Inteligencia Artificial, Reconocimiento de Formas e Imagen Digital en la UPV.",
            "Hablo castellano de forma nativa y tengo el título de C1 de inglés.",
            "Trabajé 6 meses en la UPV en el proyecto AirT programando la interfaz para controlar un dron y 7 años en dypsela como desarrollador de Unity haciendo varias aplicaciones como Margon explicadas en otros iconos, full stack engineer de la web Clon Digital y administrador de sistemas usando AWS donde funcionaba Clon Digital.",
            "Si deseas ponerte en contacto conmigo, mi correo es adriacs23@gmail.com."
        ],
        photos: [
            { label: "", first: true, type: "img", url: "../img/20250402_173658.jpg" }
        ],
        links: [
            { label: "LinkedIn", url: "https://www.linkedin.com/in/adrián-carboneras-mas-b1bb36109" },
            { label: "GitHub", url: "https://github.com/drain111?tab=repositories" }
        ]
    },
    Attr: {
        shortname: "Atribuciones",
        icon: "../img/universidad.png",
        title: "Atribuciones",
        description: [
            "Algunos de los iconos de esta web provienen de Flaticon, y el diseño del carrousel fue gracias al uso de Bootstrap. Ciertos iconos provienen de Font Awesome. Aquí tienes la atribución de cada uno de los iconos de Flaticon:"
        ],
        photos: [],
        links: [
            { label: "Hospital iconos creados por Magnific - Flaticon", url: "https://www.flaticon.es/iconos-gratis/hospital" },
            { label: "Firefighter icons created by Futuer - Flaticon", url: "https://www.flaticon.com/free-icons/firefighter" },
            { label: "Universidad iconos creados por Hilmy Abiyyu A. - Flaticon", url: "https://www.flaticon.es/iconos-gratis/universidad" },
            { label: "Wizard icons created by Magnific - Flaticon", url: "https://www.flaticon.com/free-icons/wizard" },
            { label: "Android icons created by Magnific - Flaticon", url: "https://www.flaticon.com/free-icons/android" },
            { label: "Gaming icons created by Hilmy Abiyyu A. - Flaticon", url: "https://www.flaticon.com/free-icons/gaming" },
            { label: "Bootstrap", url: "https://getbootstrap.com/" },
            { label: "Font Awesome", url: "https://fontawesome.com/" }
        ]
    },
    Buscaminas: {
        shortname: "Buscaminas",
        icon: "../img/game.png",
        title: "Buscaminas",
        description: [
            "Juega al clásico Buscaminas directamente aquí dentro."
        ],
        photos: [
            { label: "Buscaminas", first: true, type: "game", url: "https://minesweeper.one/" }
        ],
        links: [
            { label: "Abrir en una pestaña nueva", url: "https://minesweeper.one/" }
        ]
    },
    Solitario: {
        shortname: "Solitario",
        icon: "../img/game.png",
        title: "Solitario",
        description: [
            "Juega al clásico Solitario directamente aquí dentro."
        ],
        photos: [
            { label: "Solitario", first: true, type: "game", url: "https://games.htmlgames.com/JSSolitaire/" }
        ],
        links: [
            { label: "Abrir en una pestaña nueva", url: "https://games.htmlgames.com/JSSolitaire/" }
        ]
    },
    SpaceCadet: {
        shortname: "Space Cadet",
        icon: "../img/game.png",
        title: "Space Cadet",
        description: [
            "Juega al clásico pinball Space Cadet directamente aquí dentro."
        ],
        photos: [
            { label: "Space Cadet", first: true, type: "game", url: "https://98.js.org/programs/pinball/space-cadet.html" }
        ],
        links: [
            { label: "Abrir en una pestaña nueva", url: "https://98.js.org/programs/pinball/space-cadet.html" }
        ]
    },
    Mediasoup: {
        shortname: "MediaSoup",
        icon: "fa-video",
        iconType: "fa",
        title: "Chat de Video/Voz MediaSoup",
        description: [
            "Una aplicación de chat de video y voz construida con Angular (frontend) y NestJS (backend), utilizando mediasoup para la comunicación WebRTC en tiempo real. La aplicación cuenta con un sistema de login con diseño hexagonal, soportando login falso, login OAuth personalizado y login con Google.",
            "Redis se utiliza para almacenar las salas creadas y los mensajes del chat, con la posibilidad de elegir entre dos librerías de Redis (ioredis o node-redis) a través del patrón hexagonal. Los usuarios pueden compartir pantalla durante las llamadas, y los administradores tienen controles para expulsar, silenciar o apagar las cámaras de otros participantes.",
            "La aplicación graba las conversaciones que se envían a un servicio de transcripción. El transcriptor también utiliza arquitectura hexagonal para soportar Whisper auto-alojado o la API de transcripción de Google (que es de pago). Se utiliza un LLM para analizar la transcripción, con múltiples opciones de modelos disponibles. El análisis se guarda como un archivo de texto y se puede enviar por correo electrónico si está configurado mediante una variable de entorno del servidor.",
            "El código fuente está disponible en GitHub. Intenté desplegarlo en un proveedor de nube para una demo en vivo pero no encontré ninguna opción de alojamiento gratuito adecuada para un SFU de mediasoup."
        ],
        photos: [
            { label: "Pantalla de login con diseño hexagonal", first: true, type: "img", url: "../img/mediasoup1.png" },
            { label: "Interfaz de creación de sala", type: "img", url: "../img/mediasoup2.png" },
            { label: "Una llamada con el chat a la derecha", type: "img", url: "../img/mediasoup3.png" }
        ],
        links: [
            { label: "Ver en GitHub", url: "https://github.com/drain111/Media-soup-angular-" }
        ]
    }
};
export function getProjects(lang) {
    return lang === "es" ? esProjects : enProjects;
}
//# sourceMappingURL=projects.js.map
