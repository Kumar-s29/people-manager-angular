import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { PeopleListComponent } from "./features/people/people-list/people-list.component";
import { PersonEditComponent } from "./features/people/person-edit/person-edit.component";
import { PersonDeleteComponent } from "./features/people/person-delete/person-delete.component";

const routes: Routes = [
  { path: "people", component: PeopleListComponent },
  { path: "edit/:id", component: PersonEditComponent },
  { path: "delete/:id", component: PersonDeleteComponent },
  { path: "", redirectTo: "people", pathMatch: "full" },
  { path: "**", redirectTo: "people" },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
