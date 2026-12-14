export interface gameNeed {
  id: number;
  name: string;
}

export interface gameType {
  cover: { id: number; url: string };
  id: number;
  first_release_date: number;
  name: string;
  summary?: string;
  total_rating?: number;
  involved_companies?: {
    company: { id: number; name: string };
    id: number;
    developer: boolean;
  }[];
}

export interface gameCardProps {
  game: gameType;
}
