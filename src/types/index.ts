export interface Run {
  id: string;
  time: string;
  location: string;
  route: {
    latitude: number;
    longitude: number;
  }[];
  user: {
    name: string;
    profilePicture?: string;
  };
  createdAt: string;
}

export interface CreateRunData {
  time: string;
  location: string;
  route: {
    latitude: number;
    longitude: number;
  }[];
}
