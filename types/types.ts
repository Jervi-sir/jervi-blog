export interface Article {
  id: string; // UUID or auto-increment
  title: string;
  slug: string;
  content: string;
  coverImage?: string;
  tags?: string[];
  createdAt: Date;
  updatedAt: Date;
  views: number;
  likes: number;
}

export interface Comment {
  id: string;
  articleId: string;
  parentId?: string; // for nested replies
  userName?: string; // anonymous if not logged in
  userEmail?: string; // optional, for gravatar, not shown
  content: string;
  createdAt: Date;
  likes: number;
}

export interface User {
  id: string;
  email: string;
  passwordHash: string;
  role: 'admin'; // you only
}
