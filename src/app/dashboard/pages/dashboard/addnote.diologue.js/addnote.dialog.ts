import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NoteService } from '../../../../core/services/note';


@Component({
  selector: 'add-note-dialog',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <h2>Add Note</h2>
    <form [formGroup]="form">
      <input formControlName="title" placeholder="Title">
      <textarea formControlName="content" placeholder="Content"></textarea>
    </form>
    <div class="actions">
      <button (click)="createNote(false)">Private Note</button>
      <button (click)="createNote(true)">Public Note</button>
    </div>
  `,
  styles: [`
    form {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    input, textarea {
      width: 100%;
      padding: 8px;
      border-radius: 6px;
      border: 1px solid #ccc;
    }
    .actions {
      display: flex;
      justify-content: space-between;
      margin-top: 12px;
    }
    button {
      padding: 6px 12px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
    }
  `]
})
export class AddNoteDialog {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private noteService: NoteService,
    private dialogRef: MatDialogRef<AddNoteDialog>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.form = this.fb.group({
      title: [''],
      content: ['']
    });
  }

 createNote(isPublic: boolean) {
  if (!this.form.value.title || !this.form.value.content) {
    alert('Please enter title and content!');
    return;
  }

  const payload = {
    title: this.form.value.title,
    content: this.form.value.content,
    isPublic
  };

  this.noteService.addNote(payload).subscribe({
    next: () => {
      this.dialogRef.close(true); // refresh dashboard
    },
    error: (err) => {
      console.error('Error adding note', err);
      alert('Failed to add note!');
    }
  });
}

}
