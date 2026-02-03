export interface Notemodel {
  _id?: string;
  title: string;
  content: string;
  isPublic: boolean;  
  user?: { name: string };
}