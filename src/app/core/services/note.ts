// src/app/core/services/note.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Notemodel } from '../model/interface';

@Injectable({
  providedIn: 'root',
})
export class NoteService {
  private API =  'https://noteappbackend-2-msi3.onrender.com/api/notes';

  constructor(private http: HttpClient) {}

  getNotes(): Observable<Notemodel[]> {
    return this.http.get<Notemodel[]>(`${this.API}/my`);
  }

  getPublicNotes(): Observable<Notemodel[]> {
    return this.http.get<Notemodel[]>(`${this.API}/public`);
  }

 addNote(data: { title: string; content: string; isPublic: boolean }) {
  const token = localStorage.getItem('token');
  return this.http.post(this.API, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
}

  deleteNote(id: string) {
    return this.http.delete(`${this.API}/${id}`);
  }

  
}
