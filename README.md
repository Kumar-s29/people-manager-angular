# 👥 People Manager (Angular 7/8)

![Angular](https://img.shields.io/badge/Angular-7%2F8-red?logo=angular)
![RxJS](https://img.shields.io/badge/RxJS-6-purple?logo=reactivex)
![License](https://img.shields.io/badge/license-MIT-green)

A simple **Single Page Application (SPA)** built with **Angular 7/8** to manage a list of people.  
It demonstrates **CRUD operations** using **Reactive Forms**, **RxJS Observables**, and a **Mock REST API** with `json-server`.  

---

## ✨ Features

- ✅ List all people  
- ✅ Add a new person  
- ✅ Edit an existing person  
- ✅ Delete a person (with confirmation)  
- ✅ Mock REST API (with `db.json`)  

---

## 🚀 Tech Stack

- **Angular 7/8** – Frontend framework  
- **RxJS** – Reactive programming & Observables  
- **Reactive Forms** – Form handling  
- **json-server** – Mock REST API  
- *(Future Scope)* Integration with **Node.js + MongoDB** backend  

---

## 📂 Project Structure

```bash
people-manager-angular/
│
├── db.json                   # Mock REST API (json-server)
├── package.json              # Project dependencies
├── angular.json              # Angular project config
├── tsconfig.json             # TypeScript config
│
├── src/
│   ├── index.html
│   ├── main.ts
│   ├── styles.scss
│   │
│   ├── app/
│   │   ├── app.module.ts
│   │   ├── app-routing.module.ts
│   │   ├── app.component.ts / .html / .scss
│   │   │
│   │   ├── core/
│   │   │   ├── people.service.ts      # API service (CRUD)
│   │   │   └── models/person.ts       # Person model interface
│   │   │
│   │   └── features/people/
│   │       ├── people-list/           # List + Add view
│   │       ├── person-edit/           # Edit view
│   │       └── person-delete/         # Delete confirmation view
│   │
│   └── environments/
│       ├── environment.ts
│       └── environment.prod.ts
│
└── README.md
````

---

## 🛠️ Setup Instructions

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Kumar-s29/people-manager-angular.git
cd people-manager-angular
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Run Mock REST API

We use **json-server** to serve `db.json` as a fake backend.

```bash
npm run api
```

Runs at: `http://localhost:3000`

**Available Endpoints:**

* `GET    /person`
* `GET    /person/:id`
* `POST   /person`
* `PUT    /person/:id`
* `DELETE /person/:id`

### 4️⃣ Run Angular app

In another terminal, start the Angular dev server:

```bash
npm start
```

Opens at: `http://localhost:4200`


---

## 📌 Author

👤 [Kumara Swamy Swayamvarapu](https://github.com/Kumar-s29)
📧 [swamykumar29603@gmail.com](mailto:swamykumar29603@gmail.com)

---

