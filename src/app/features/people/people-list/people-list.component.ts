import { Component, OnInit } from "@angular/core";
import { PeopleService } from "../../../core/people.service";
import { Person } from "../../../core/models/person";
import { FormBuilder, Validators } from "@angular/forms";
import { Router } from "@angular/router";

@Component({
  selector: "app-people-list",
  templateUrl: "./people-list.component.html",
  styleUrls: ["./people-list.component.scss"],
})
export class PeopleListComponent implements OnInit {
  people: Person[] = [];
  loading = false;
  error = "";

  addForm = this.fb.group({
    name: ["", [Validators.required, Validators.minLength(2)]],
    age: [null, [Validators.required, Validators.min(0)]],
    gender: ["Male", [Validators.required]],
    mobile: ["", [Validators.required, Validators.pattern(/^\d{10}$/)]],
  });

  constructor(
    private peopleSvc: PeopleService,
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit() {
    this.fetch();
  }

  fetch() {
    this.loading = true;
    this.peopleSvc.list().subscribe({
      next: (res) => {
        this.people = res;
        this.loading = false;
      },
      error: () => {
        this.error = "Failed to load people";
        this.loading = false;
      },
    });
  }

  submit() {
    if (this.addForm.invalid) return;
    this.peopleSvc.create(this.addForm.value as Person).subscribe({
      next: () => {
        this.addForm.reset({ gender: "Male" });
        this.fetch();
      },
      error: () => {
        this.error = "Failed to add person";
      },
    });
  }

  edit(p: Person) {
    this.router.navigate(["/edit", p.id]);
  }
  confirmDelete(p: Person) {
    this.router.navigate(["/delete", p.id]);
  }
}
