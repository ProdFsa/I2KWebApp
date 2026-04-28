import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { Userservice } from '../../services/userservice';
import { User } from '../../models/user';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UserDialog } from '../../shared/user-dialog/user-dialog';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user.html',
  styleUrls: ['./user.css'],
})
export class UserComponent implements OnInit {

  users: User[] = [];
  filteredUsers: User[] = [];

  // ✅ Reactive Form
  searchForm!: FormGroup;

  constructor(
    private userService: Userservice,
    private fb: FormBuilder,
    private modalService: NgbModal
  ) { }

  ngOnInit(): void {
    this.initForm();

    this.users = this.userService.getUsers();
    this.filteredUsers = [...this.users];
  }

  // ✅ Initialize form
  initForm() {
    this.searchForm = this.fb.group({
      employeeId: [''],
      fullName: [''],
    });
  }

  // ✅ Search
  search() {
    const { employeeId, fullName } = this.searchForm.value;

    this.filteredUsers = this.users.filter(u =>
      (employeeId ? u.employeeId.includes(employeeId) : true) &&
      (fullName ? u.fullName.toLowerCase().includes(fullName.toLowerCase()) : true)
    );
  }

  // ✅ Reset
  reset() {
    this.searchForm.reset();
    this.filteredUsers = [...this.users];
  }

  // ✅ Delete
  deleteUser(user: User) {
    this.filteredUsers = this.filteredUsers.filter(u => u.id !== user.id);
  }



  openCreateUserDialog() {
    const modalRef = this.modalService.open(UserDialog, {
      size: 'lg',
      backdrop: 'static'
    });

    modalRef.result.then(
      (result) => {
        console.log('User created:', result);
        // refresh table here
      },
      (dismissed) => {
        console.log('Modal dismissed');
      }
    );
  }
}