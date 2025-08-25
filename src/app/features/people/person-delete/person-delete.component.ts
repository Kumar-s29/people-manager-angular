import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { PeopleService } from "../../../core/people.service";
import { Person } from "../../../core/models/person";

@Component({
  selector: "app-person-delete",
  templateUrl: "./person-delete.component.html",
  styleUrls: ["./person-delete.component.scss"],
})
export class PersonDeleteComponent implements OnInit {
  id: number;
  person: Person;
  loading = false;
  error = "";

  constructor(
    private route: ActivatedRoute,
    private peopleSvc: PeopleService,
    private router: Router
  ) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get("id"));
    this.loading = true;
    this.peopleSvc.get(this.id).subscribe({
      next: (p) => {
        this.person = p;
        this.loading = false;
      },
      error: () => {
        this.error = "Failed to load person";
        this.loading = false;
      },
    });
  }

  delete() {
    this.peopleSvc.delete(this.id).subscribe({
      next: () => this.router.navigate(["/people"]),
      error: () => (this.error = "Failed to delete person"),
    });
  }

  cancel() {
    this.router.navigate(["/people"]);
  }
}
