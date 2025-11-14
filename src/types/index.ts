export interface Comment {
  id: number;
  author: string;
  content: string;
  createdAt: string;
}

export interface Tag {
  id: number;
  name: string;
}

export interface BlogPost {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  comments: Comment[];
  tags: Tag[];
  author?: string; // Optional since backend doesn't return it yet
  excerpt?: string;
}
