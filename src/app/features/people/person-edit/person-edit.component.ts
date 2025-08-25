import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { PeopleService } from "../../../core/people.service";
import { FormBuilder, Validators } from "@angular/forms";
import { Person } from "../../../core/models/person";

@Component({
  selector: "app-person-edit",
  templateUrl: "./person-edit.component.html",
  styleUrls: ["./person-edit.component.scss"],
})
export class PersonEditComponent implements OnInit {
  id: number;
  loading = false;
  error = "";

  form = this.fb.group({
    name: ["", [Validators.required, Validators.minLength(2)]],
    age: [null, [Validators.required, Validators.min(0)]],
    gender: ["Male", [Validators.required]],
    mobile: ["", [Validators.required, Validators.pattern(/^\d{10}$/)]],
  });

  constructor(
    private route: ActivatedRoute,
    private peopleSvc: PeopleService,
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get("id"));
    this.loading = true;
    this.peopleSvc.get(this.id).subscribe({
      next: (p: Person) => {
        this.form.patchValue(p);
        this.loading = false;
      },
      error: () => {
        this.error = "Failed to load person";
        this.loading = false;
      },
    });
  }

  save() {
    if (this.form.invalid) return;
    this.peopleSvc.update(this.id, this.form.value as Person).subscribe({
      next: () => this.router.navigate(["/people"]),
      error: () => (this.error = "Failed to update person"),
    });
  }

  cancel() {
    this.router.navigate(["/people"]);
  }
}
