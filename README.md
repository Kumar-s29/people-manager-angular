# 📂 File Tree

```
people-manager-angular/
│
├── db.json                   # Mock REST API (json-server)
├── package.json
├── angular.json
├── tsconfig.json
│
├── src/
│   ├── index.html
│   ├── main.ts
│   ├── styles.scss
│   │
│   ├── app/
│   │   ├── app.module.ts
│   │   ├── app-routing.module.ts
│   │   ├── app.component.ts
│   │   ├── app.component.html
│   │   ├── app.component.scss
│   │   │
│   │   ├── core/
│   │   │   ├── people.service.ts
│   │   │   └── models/person.ts
│   │   │
│   │   └── features/
│   │       └── people/
│   │           ├── people-list/
│   │           │   ├── people-list.component.ts
│   │           │   ├── people-list.component.html
│   │           │   └── people-list.component.scss
│   │           │
│   │           ├── person-edit/
│   │           │   ├── person-edit.component.ts
│   │           │   ├── person-edit.component.html
│   │           │   └── person-edit.component.scss
│   │           │
│   │           └── person-delete/
│   │               ├── person-delete.component.ts
│   │               ├── person-delete.component.html
│   │               └── person-delete.component.scss
│   │
│   └── environments/
│       ├── environment.ts
│       └── environment.prod.ts
│
└── README.md   ← (this file)
```

---

# 📄 README.md

```markdown
# 👥 People Manager (Angular 7/8)

A simple **Single Page Application (SPA)** built with **Angular 7/8** that manages a list of people.  
It supports:

- ✅ List all people
- ✅ Add a new person
- ✅ Edit an existing person
- ✅ Delete a person (confirmation)

This project was built as part of a **MEAN Stack internship assignment**.

---

## 🚀 Tech Stack

- Angular 7/8
- RxJS (Observables for API calls)
- Reactive Forms
- Mock REST API with **json-server**
- Later, can be integrated with a **Node + MongoDB backend**

---

## 📂 Project Structure

See the file tree below for the main files:
```

src/app/
├── core/
│ ├── people.service.ts # API service (CRUD)
│ └── models/person.ts # Person model interface
│
└── features/people/
├── people-list/ # List + Add view
├── person-edit/ # Edit view
└── person-delete/ # Delete confirmation view

````

---

## 🛠️ Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/Kumar-s29/people-manager-angular.git
cd people-manager-angular
````

### 2. Install dependencies

```bash
npm install
```

### 3. Run Mock REST API

We use **json-server** to serve `db.json` as a fake backend.

```bash
npm run api
```

- Runs at `http://localhost:3000`
- Endpoints:

  - GET `/person`
  - GET `/person/:id`
  - POST `/person`
  - PUT `/person/:id`
  - DELETE `/person/:id`

### 4. Run Angular app

In another terminal:

```bash
npm start
```

- Opens at `http://localhost:4200`

---

## 📌 Author

👤 [Your Name](https://github.com/Kumar-s29)
📧 [swamykumar29603@gmail.com](mailto:swamykumar29603@gmail.com)

```

```
