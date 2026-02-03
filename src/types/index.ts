export interface User {
  id: string;
  name: string;
  avatar: string;
  city: string;
  isVerified: boolean;
}

export interface Comment {
  id: string;
  userName: string;
  userAvatar: string;
  text: string;
  time: string;
}

export interface TruckPost {
  id: string;
  user: User;
  timeAgo: string;
  title: string;
  description: string;
  images: string[];
  price: number;
  likes: number;
  commentsCount: number;
  recentComment?: Comment;
}
