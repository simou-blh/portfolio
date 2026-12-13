export interface Game {
  title: string;
  steamId?: number; // pour la cover Steam (optionnel)
  cover?: string;   // ou une image locale: "/games/xxx.jpg"
  note?: string;
}

export const favouriteGame: Game = { title: "Resident Evil 7: Biohazard", steamId: 418370, note: "My all-time favourite." };

export const inRotation: Game[] = [
  { title: "Grand Theft Auto V Enhanced", steamId: 271590 },
  { title: "Ghost of Tsushima: Director's Cut", steamId: 2215430, note: "Love it" },
];

export const wantToPlay: Game[] = [
  { title: "Grand Theft Auto VI", cover: "/games/gta6.png" },
  { title: "Outlast Trinity", cover: "/games/outlast.jpg" },
  { title: "Hogwarts Legacy", steamId: 990080 },
];

export const gamesILike: Game[] = [
  { title: "Resident Evil Village", steamId: 1196590 },
  { title: "Counter-Strike 2", steamId: 730 },
  { title: "Fortnite", cover: "/games/fortnite.svg" },
  { title: "Grand Theft Auto V", steamId: 271590 },
  { title: "Resident Evil 2", steamId: 883710 },
  { title: "Assassin's Creed Syndicate", steamId: 368500 },
  { title: "Assassin's Creed II", cover: "/games/ac2.jpg" },
  { title: "Assassin's Creed Origins", steamId: 582160 },
];