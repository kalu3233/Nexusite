export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "Cyber Arena Finals",
    category: "Tournaments",
    image: "https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    description: "The grand finals of our annual Cyber Arena tournament with over 10,000 viewers."
  },
  {
    id: 2,
    title: "Squad Night",
    category: "Community",
    image: "https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    description: "Weekly squad night where community members team up for epic battles."
  },
  {
    id: 3,
    title: "Speedrun Marathon",
    category: "Events",
    image: "https://images.pexels.com/photos/1174746/pexels-photo-1174746.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    description: "24-hour speedrun marathon raising funds for charity."
  },
  {
    id: 4,
    title: "LAN Party 2024",
    category: "Community",
    image: "https://images.pexels.com/photos/159393/gamepad-video-game-controller-game-controller-game-159393.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    description: "Our biggest LAN party yet with over 200 participants."
  },
  {
    id: 5,
    title: "Cosplay Contest",
    category: "Events",
    image: "https://images.pexels.com/photos/7193999/pexels-photo-7193999.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    description: "Annual cosplay contest showcasing incredible creativity and craftsmanship."
  },
  {
    id: 6,
    title: "VR Experience Day",
    category: "Events",
    image: "https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    description: "Hands-on VR gaming experience with the latest headsets and games."
  },
  {
    id: 7,
    title: "Retro Gaming Night",
    category: "Community",
    image: "https://images.pexels.com/photos/1179229/pexels-photo-1179229.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    description: "Celebrating classic games from the 80s and 90s with nostalgic tournaments."
  },
  {
    id: 8,
    title: "Strategy Showdown",
    category: "Tournaments",
    image: "https://images.pexels.com/photos/3165337/pexels-photo-3165337.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    description: "Elite strategy gamers competing for the championship title."
  },
  {
    id: 9,
    title: "Indie Game Showcase",
    category: "Events",
    image: "https://images.pexels.com/photos/3165336/pexels-photo-3165336.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    description: "Highlighting amazing indie games from up-and-coming developers."
  }
];

export const categories = ["All", "Tournaments", "Community", "Events"];
