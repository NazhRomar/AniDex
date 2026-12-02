# AniDex

An anime discovery and tracking web app built as a third-year college project. Users can browse seasonal, top, and latest anime, search titles, view details, watch episodes, and keep personal watch lists and viewing history. Admins get a dashboard with charts and account management.

> **Project status: archived.** AniDex got its anime data from a self-hosted copy of the unofficial [hianime-API](https://github.com/yahyaMomin/hianime-API), which scraped a site that no longer exists. Without it, the browsing, search, details, and episode pages can't load data. Accounts, lists, history, and the admin dashboard run on the app's own MySQL database. This repository keeps the source code for reference.

## Features

- **Browse**: home page with a spotlight carousel, plus Seasonal, Top, and Latest pages
- **Search & details**: keyword and genre search, detail pages with a MyAnimeList search link
- **Watch page**: episode list and an embedded player
- **Accounts**: register and log in (passwords hashed with `System.Web.Helpers.Crypto`), change username, pick a profile picture, delete account
- **Lists & history**: add anime to personal lists, track watched episodes, archive history entries
- **Admin dashboard**: manage accounts and profile images, plus charts (Chart.js) for genre distribution, monthly watch activity, monthly registrations, content-rating breakdown, top anime of the month, and most-favorited anime

## Tech stack

| Layer | Technology |
| --- | --- |
| Backend | ASP.NET MVC 5 on .NET Framework 4.8 (C#) |
| ORM / DB | Entity Framework 6 + MySQL (`MySql.Data.EntityFramework`) |
| Frontend | AngularJS 1.8, Bootstrap 5.3, jQuery, Chart.js |
| Data source | [hianime-API](https://github.com/yahyaMomin/hianime-API) (Bun), proxied through the MVC controller |

## Project structure

```
AniDex/
├── Controllers/AniDexController.cs   # Page actions, API proxy, auth, lists, admin endpoints
├── Models/                           # EF entity models
│   ├── Maps/                         # EF table mappings
│   └── Context/AniDexContext.cs      # DbContext (connection string: db_anidex)
├── Scripts/AngMgaEwan/               # AngularJS app: Module.js, Service.js, Controller.js
├── Views/AniDex/                     # Razor pages (home, details, watch, account, admin, ...)
└── Content/                          # CSS overrides, images, thumbnails
```

### Database tables

`tbl_animes`, `tbl_registrations`, `tbl_roles`, `tbl_user_lists`, `tbl_user_histories`, `tbl_user_images`

## Running it locally

1. Open `AniDex.sln` in Visual Studio 2022. NuGet packages restore automatically on build.
2. Create a MySQL database named `db_anidex` with the tables above. Update the `db_anidex` connection string in `AniDex/Web.config` if your MySQL server isn't `root@127.0.0.1:3306` with no password.
3. (Formerly) run the data API on port 3030:
   ```powershell
   git clone https://github.com/yahyaMomin/hianime-API.git
   cd hianime-API
   bun install
   bun run dev
   ```
   The controller expects it at `http://localhost:3030/api/v1`. Its upstream source is gone, so this step no longer returns data.
4. Run the project with IIS Express (F5).
