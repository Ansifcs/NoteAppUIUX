import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { AddNoteDialog } from './addnote.diologue.js/addnote.dialog';
import { Router } from '@angular/router';
import { Notemodel } from '../../../core/model/interface';
import { NoteService } from '../../../core/services/note';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss'],
})
export class Dashboard implements OnInit {

  showMyNotes = false;
  notes: Notemodel[] = [];

  constructor(
    private noteService: NoteService,
    private dialog: MatDialog,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.showMyNotes =false;
    this.loadPublicNotes();
  }

  loadPublicNotes(): void {
    this.noteService.getPublicNotes().subscribe((res: Notemodel[]) => {
      this.notes = res;
    });
  }

  loadMyNotes(): void {
    this.noteService.getNotes().subscribe((res: Notemodel[]) => {
      this.notes = res;
    });
  }

  toggleNotes(): void {
    this.showMyNotes = !this.showMyNotes;
    this.showMyNotes ? this.loadMyNotes() : this.loadPublicNotes();
  }

  deleteNote(id: string): void {
    this.noteService.deleteNote(id).subscribe(() => {
      this.showMyNotes ? this.loadMyNotes() : this.loadPublicNotes();
    });
  }

  openAddNote(): void {
    const dialogRef = this.dialog.open(AddNoteDialog, {
      width: '400px'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.showMyNotes ? this.loadMyNotes() : this.loadPublicNotes();
      }
    });
  }

  logout(): void {
  localStorage.clear();
  this.router.navigate(['/login']);
}
  
}
