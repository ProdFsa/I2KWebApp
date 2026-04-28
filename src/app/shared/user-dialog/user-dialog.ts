import { Component } from '@angular/core';
import { User } from '../../models/user';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Userservice } from '../../services/userservice';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-user-dialog',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './user-dialog.html',
  styleUrl: './user-dialog.css',
})
export class UserDialog {

  userForm: FormGroup;

  constructor(
    public activeModal: NgbActiveModal,
    private fb: FormBuilder,
    private userService: Userservice
  ) {
    this.userForm = this.fb.group({
      fullName: ['', Validators.required],
      employeeId: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      group: ['', Validators.required],
      importTeam: ['']
    });
  }

  save() {
    if (this.userForm.invalid) return;

    this.userService.createUser(this.userForm.value).subscribe({
      next: (res) => {
        this.activeModal.close(res);
      },
      error: (err) => {
        console.error('Error creating user', err);
      }
    });
  }

  cancel() {
    this.activeModal.dismiss();
  }
}
