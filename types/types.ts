export type Article = {
  id: number
  title: string
  slug: string
  recap: string
  content: string
  coverImage?: string | null
  tags?: string | null
  createdAt: string
  updatedAt: string
  views: number
  likes: number
  saves: number
  comments?: Comment[]
}

export type Comment = {
  id: number
  articleId: number
  parentId?: number | null
  userName?: string | null
  userEmail?: string | null
  content: string
  createdAt: string
  likes: number
  replies?: Comment[]
}
