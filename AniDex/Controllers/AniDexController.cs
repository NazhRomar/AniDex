using AniDex.Models;
using AniDex.Models.Context;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Http;
using System.Threading.Tasks;
using System.Web;
using System.Web.Helpers;
using System.Web.Mvc;

namespace AniDex.Controllers
{
    public class AniDexController : Controller
    {
        public ActionResult Index()
        {
            return View();
        }

        public ActionResult MainPage()
        {
            return View();
        }

        public ActionResult DetailsPage(string id)
        {
            //ViewBag.AnimeId = id; 
            return View();
        }
        public ActionResult SeasonalPage()
        {
            ViewBag.Title = "Seasonal";
            return View();
        }
        public ActionResult TopPage()
        {
            ViewBag.Title = "Top";
            return View();
        }

        public ActionResult LatestPage()
        {
            ViewBag.Title = "Latest";
            return View();
        }

        public ActionResult SearchPage(string id)
        {
            //ViewBag.SearchId = id;
            return View();
        }

        public ActionResult WatchPage()
        {
            return View();
        }
        public ActionResult LoginPage()
        {
            return View();
        }
        public ActionResult RegisterPage()
        {
            return View();
        }

        public ActionResult account()
        {
            return View();
        }

        public ActionResult admin()
        {
            return View();
        }

        public ActionResult home()
        {
            return View();
        }


        // ========================================
        // Test
        // ========================================
        public string getData()
        {
            return "Nazh Arcedo";
        }


        // ========================================
        // API
        // ========================================
        private static readonly string ApiBaseUrl = "http://localhost:3030/api/v1";
        private static readonly HttpClient client = new HttpClient();
        public async Task<ActionResult> FetchStatus()
        {
            try
            {
                var response = await client.GetStringAsync(ApiBaseUrl);
                dynamic result = JsonConvert.DeserializeObject(response);
                return Json(new { success = result.success }, JsonRequestBehavior.AllowGet);
            }
            catch
            {
                return Json(new { success = false }, JsonRequestBehavior.AllowGet);
            }
        }

        public async Task<ActionResult> FetchMostPopular(int page = 1)
        {
            var response = await client.GetStringAsync($"{ApiBaseUrl}/animes/most-popular?page={page}");
            return Content(response, "application/json");
        }

        public async Task<ActionResult> FetchRecentlyAdded(int page = 1)
        {
            var response = await client.GetStringAsync($"{ApiBaseUrl}/animes/recently-added?page={page}");
            return Content(response, "application/json");
        }
        public async Task<ActionResult> FetchSpotlight()
        {
            var response = await client.GetStringAsync($"{ApiBaseUrl}/home");
            return Content(response, "application/json");
        }

        public async Task<ActionResult> FetchGenre(string genre, int page = 1)
        {
            var response = await client.GetStringAsync($"{ApiBaseUrl}/animes/genre/{genre}?page={page}");
            return Content(response, "application/json");
        }

        public async Task<ActionResult> FetchSearch(string keyword)
        {
            var response = await client.GetStringAsync($"{ApiBaseUrl}/search?keyword={keyword}");
            return Content(response, "application/json");
        }

        public async Task<ActionResult> FetchAnimeById(string id)
        {
            var response = await client.GetStringAsync($"{ApiBaseUrl}/anime/{id}");
            return Content(response, "application/json");
        }

        public async Task<ActionResult> GetEpisodes(string animeId)
        {
            var response = await client.GetStringAsync($"{ApiBaseUrl}/episodes/{animeId}");
            return Content(response, "application/json");
        }

        // ========================================
        // Session
        // ========================================
        public ActionResult GetSessionDetails()
        {
            if (Session["Username"] != null)
            {
                return Json(new
                {
                    isLoggedIn = true,
                    username = Session["Username"].ToString(),
                    userId = Session["UserId"],
                    userImageId = Session["UserImageID"],
                    userImagePath = Session["UserImagePath"]?.ToString() ?? "/Content/Images/Profiles/default.png",
                    userRole = Session["UserRole"]?.ToString()
                }, JsonRequestBehavior.AllowGet);
            }
            else
            {
                return Json(new { isLoggedIn = false }, JsonRequestBehavior.AllowGet);
            }
        }

        [HttpPost]
        public ActionResult Logout()
        {
            Session.Clear();
            Session.Abandon();

            return Json(new { success = true });
        }

        public ActionResult Login(LoginModel loginInfo)
        {
            try
            {
                using (var db = new AniDexContext())
                {
                    var user = (from reg in db.tbl_registrations
                                join img in db.tbl_user_images on reg.imageID equals img.imageID into imgGroup
                                from img in imgGroup.DefaultIfEmpty()
                                join role in db.tbl_roles on reg.roleID equals role.roleID
                                where (reg.userName == loginInfo.UsernameOrEmail || reg.email == loginInfo.UsernameOrEmail)
                                select new
                                {
                                    reg.registrationID,
                                    reg.userName,
                                    reg.password,
                                    reg.imageID,
                                    reg.isArchived,
                                    roleName = role.roleName,
                                    imagePath = (img != null) ? (img.imagePath + img.imageName) : "/Content/Images/Profiles/default.png"
                                }).FirstOrDefault();

                    if (user != null)
                    {
                        if (user.isArchived == 1)
                        {
                            return Json(new { success = false, message = "Account is Unavailable" });
                        }

                        if (Crypto.VerifyHashedPassword(user.password, loginInfo.Password))
                        {
                            Session["UserId"] = user.registrationID;
                            Session["Username"] = user.userName;
                            Session["UserImageID"] = user.imageID;
                            Session["UserImagePath"] = user.imagePath;
                            Session["UserRole"] = user.roleName;

                            return Json(new { success = true, username = user.userName });
                        }
                    }

                    return Json(new { success = false, message = "Invalid username or password." });
                }
            }
            catch (Exception ex)
            {
                return Json(new
                {
                    success = false,
                    message = $"An error occurred: {ex.Message}, {ex.InnerException}, {ex.StackTrace}"
                });
            }
        }

        // ========================================
        // Database - Register
        // ========================================
        // Changes:
        // void to ActionResult since need to return stuff
        // Register = VerifyConnection
        // Now checks for duplicates before submitting
        public ActionResult Register(UserInformation userInfo)
        {
            try
            {
                using (var db = new AniDexContext())
                {
                    // Check if username or email already exists
                    bool usernameExists = db.tbl_registrations.Any(u => u.userName == userInfo.Username);
                    bool emailExists = db.tbl_registrations.Any(u => u.email == userInfo.Email);

                    if (usernameExists || emailExists)
                    {
                        return Json(new
                        {
                            success = false,
                            usernameExists = usernameExists, // for error flags
                            emailExists = emailExists // same reason
                        }, JsonRequestBehavior.AllowGet);
                    }

                    // Add new user
                    var registData = new tblRegistrationsModel()
                    {
                        roleID = 1,
                        imageID = 1,
                        userName = userInfo.Username,
                        email = userInfo.Email,
                        password = Crypto.HashPassword(userInfo.Password),
                        createdAt = DateTime.Now,
                        updatedAt = DateTime.Now,
                    };

                    db.tbl_registrations.Add(registData);
                    db.SaveChanges();

                    return Json(new
                    {
                        success = true,
                        message = "Registration successful"
                    }, JsonRequestBehavior.AllowGet);
                }
            }
            catch (Exception ex)
            {
                return Json(new
                {
                    success = false,
                    message = $"An error occurred: {ex.Message}, {ex.InnerException}, {ex.StackTrace}"
                });
            }
        }

        // ========================================
        // User Lists (Favorite, Watch Later)
        // ========================================
        public ActionResult GetListStatus(string animeId)
        {
            if (Session["UserId"] == null)
            {
                // Not logged in, so cant have any status
                return Json(new { isLoggedIn = false, isFavorite = false, isWatchLater = false }, JsonRequestBehavior.AllowGet);
            }

            try
            {
                int userId = (int)Session["UserId"];
                using (var db = new AniDexContext())
                {
                    // Check for active favorite
                    bool isFavorite = db.tbl_user_lists.Any(x =>
                        x.registrationID == userId &&
                        x.animeID == animeId &&
                        x.listType == "favorite" &&
                        x.isArchived == 0
                    );

                    // Check for active watchlater
                    bool isWatchLater = db.tbl_user_lists.Any(x =>
                        x.registrationID == userId &&
                        x.animeID == animeId &&
                        x.listType == "watchlater" &&
                        x.isArchived == 0
                    );

                    return Json(new
                    {
                        isLoggedIn = true,
                        isFavorite = isFavorite,
                        isWatchLater = isWatchLater
                    }, JsonRequestBehavior.AllowGet);
                }
            }
            catch (Exception ex)
            {
                return Json(new
                {
                    success = false,
                    message = $"An error has occured  : {ex.Message} , {ex.InnerException} , {ex.StackTrace}"
                }, JsonRequestBehavior.AllowGet);
            }
        }
        [HttpPost]
        public async Task<ActionResult> AddToList(string animeId, string listType)
        {
            try
            {
                if (Session["UserId"] == null)
                {
                    return Json(new { success = false, message = "Not logged in." });
                }
                int userId = (int)Session["UserId"];

                if (string.IsNullOrEmpty(animeId) || string.IsNullOrEmpty(listType))
                {
                    return Json(new { success = false, message = "Invalid data." });
                }

                if (listType != "favorite" && listType != "watchlater")
                {
                    return Json(new { success = false, message = "Invalid list type." });
                }

                using (var db = new AniDexContext())
                {
                    await EnsureAnimeExistsInCache(animeId, db);

                    var existingEntry = db.tbl_user_lists.FirstOrDefault(x =>
                        x.registrationID == userId &&
                        x.animeID == animeId &&
                        x.listType == listType
                    );

                    if (existingEntry != null)
                    {
                        if (existingEntry.isArchived == 1)
                        {
                            existingEntry.isArchived = 0;
                            existingEntry.updatedAt = DateTime.Now;

                            await db.SaveChangesAsync();
                            return Json(new { success = true, message = "Item re-added to " + listType + " list." });
                        }
                        else
                        {
                            return Json(new { success = false, message = "This item is already in your " + listType + " list." });
                        }
                    }
                    else
                    {
                        var newListEntry = new tblUserListsModel
                        {
                            registrationID = userId,
                            animeID = animeId,
                            listType = listType,
                            isArchived = 0,
                            createdAt = DateTime.Now,
                            updatedAt = DateTime.Now
                        };

                        db.tbl_user_lists.Add(newListEntry);
                        await db.SaveChangesAsync();

                        return Json(new { success = true, message = "Successfully added to " + listType + " list." });
                    }
                }
            }
            catch (Exception ex)
            {
                return Json(new
                {
                    success = false,
                    message = $"An error has occured  : {ex.Message} , {ex.InnerException} , {ex.StackTrace}"
                });
            }
        }

        [HttpPost]
        public ActionResult RemoveFromList(string animeId, string listType)
        {
            try
            {
                if (Session["UserId"] == null)
                {
                    return Json(new { success = false, message = "Not logged in." });
                }
                int userId = (int)Session["UserId"];

                using (var db = new AniDexContext())
                {
                    // Find the active entry
                    var existingEntry = db.tbl_user_lists.FirstOrDefault(x =>
                        x.registrationID == userId &&
                        x.animeID == animeId &&
                        x.listType == listType &&
                        x.isArchived == 0 // Only find the active one
                    );

                    if (existingEntry != null)
                    {
                        // Archive (soft delete)
                        existingEntry.isArchived = 1;
                        existingEntry.updatedAt = DateTime.Now;
                        db.SaveChanges();
                        return Json(new { success = true, message = "Successfully removed from " + listType + " list." });
                    }
                    else
                    {
                        // Item not found or already archived
                        return Json(new { success = false, message = "Item not found in your list." });
                    }
                }
            }
            catch (Exception ex)
            {
                return Json(new
                {
                    success = false,
                    message = $"An error has occured  : {ex.Message} , {ex.InnerException} , {ex.StackTrace}"
                });
            }
        }

        // ========================================
        // History
        // ========================================
        [HttpPost]
        public async Task<ActionResult> AddToHistory(string animeId, int episodeId)
        {
            try
            {
                if (Session["UserId"] == null)
                {
                    return Json(new { success = false, message = "Not logged in." });
                }
                int userId = (int)Session["UserId"];

                if (string.IsNullOrEmpty(animeId) || episodeId <= 0)
                {
                    return Json(new { success = false, message = "Invalid data." });
                }

                using (var db = new AniDexContext())
                {
                    await EnsureAnimeExistsInCache(animeId, db);
                    var newHistoryEntry = new tblUserHistoriesModel
                    {
                        registrationID = userId,
                        animeID = animeId,
                        episodeID = episodeId,
                        watchedAt = DateTime.Now,
                        isArchived = 0
                    };

                    db.tbl_user_histories.Add(newHistoryEntry);

                    await db.SaveChangesAsync();
                    return Json(new { success = true, message = "History logged." });
                }
            }
            catch (Exception ex)
            {
                return Json(new
                {
                    success = false,
                    message = $"An error has occured: {ex.Message}"
                });
            }
        }

        [HttpPost]
        public ActionResult ArchiveFromHistory(int historyId)
        {
            if (Session["UserId"] == null)
            {
                return Json(new { success = false, message = "Not logged in." });
            }
            int userId = (int)Session["UserId"];

            try
            {
                using (var db = new AniDexContext())
                {
                    var historyItem = db.tbl_user_histories.FirstOrDefault(h => h.historyID == historyId && h.registrationID == userId);
                    if (historyItem != null)
                    {
                        historyItem.isArchived = 1; // Soft delete
                        db.SaveChanges();
                        return Json(new { success = true, message = "History item archived." });
                    }
                    else
                    {
                        return Json(new { success = false, message = "History item not found." });
                    }
                }
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = $"An error has occured  : {ex.Message} , {ex.InnerException} , {ex.StackTrace}" });
            }
        }

        // ========================================
        // Anime - Caching
        // ========================================
        [HttpPost]
        public ActionResult LogAnimeDetails(tblAnimesModel animeData)
        {
            try
            {
                using (var db = new AniDexContext())
                {
                    var existingAnime = db.tbl_animes.FirstOrDefault(a => a.animeID == animeData.animeID);

                    if (existingAnime == null)
                    {

                        animeData.createdAt = DateTime.Now;
                        animeData.updatedAt = DateTime.Now;
                        animeData.lastCheckedAt = DateTime.Now;

                        animeData.animeTitle = animeData.animeTitle ?? "";
                        animeData.animeAltTitle = animeData.animeAltTitle ?? "";
                        animeData.animeGenre = animeData.animeGenre ?? "";
                        animeData.animePoster = animeData.animePoster ?? "";
                        animeData.animeIs18Plus = animeData.animeIs18Plus ?? "false";

                        db.tbl_animes.Add(animeData);
                        db.SaveChanges();

                        return Json(new { success = true, message = "Anime cached successfully." });
                    }
                    else
                    {

                        bool needsContentUpdate = false;
                        string newPoster = animeData.animePoster ?? "";
                        string newGenre = animeData.animeGenre ?? "";

                        if (existingAnime.animePoster != newPoster)
                        {
                            existingAnime.animePoster = newPoster;
                            existingAnime.updatedAt = DateTime.Now;     // Update content change time
                            needsContentUpdate = true;
                        }

                        if (existingAnime.animeGenre != newGenre)
                        {
                            existingAnime.animeGenre = newGenre;
                            existingAnime.updatedAt = DateTime.Now;
                            needsContentUpdate = true;
                        }

                        existingAnime.lastCheckedAt = DateTime.Now;

                        if (needsContentUpdate)
                        {
                            db.SaveChanges();
                            return Json(new { success = true, message = "API returned new poster, database entry updated" });
                        }
                        else
                        {
                            return Json(new { success = true, message = "No new poster found, no content updates made" });
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                return Json(new
                {
                    success = false,
                    message = $"An error has occured  : {ex.Message} , {ex.InnerException} , {ex.StackTrace}"
                });
            }
        }

        private async Task EnsureAnimeExistsInCache(string animeId, AniDexContext db)
        {
            var existingAnime = db.tbl_animes.FirstOrDefault(a => a.animeID == animeId);

            if (existingAnime != null)
            {
                return;
            }

            try
            {
                var responseString = await client.GetStringAsync($"{ApiBaseUrl}/anime/{animeId}");
                dynamic apiResponse = JsonConvert.DeserializeObject(responseString);

                if (apiResponse.success == true && apiResponse.data != null)
                {
                    dynamic animeData = apiResponse.data;

                    var newAnime = new tblAnimesModel
                    {
                        animeID = animeData.id,
                        animeTitle = animeData.title?.ToString() ?? "",
                        animeAltTitle = animeData.alternativeTitle?.ToString() ?? "",
                        animePoster = animeData.poster?.ToString() ?? "",
                        animeIs18Plus = (animeData.is18Plus?.ToString() ?? "false").ToLower(),
                        createdAt = DateTime.Now,
                        updatedAt = DateTime.Now,
                        lastCheckedAt = DateTime.Now
                    };

                    db.tbl_animes.Add(newAnime);
                    await db.SaveChangesAsync();
                }
                else
                {
                    throw new Exception($"API failed to return data for animeId: {animeId}");
                }
            }
            catch (Exception ex)
            {
                throw new Exception($"Failed to cache anime {animeId}. API error: {ex.Message}, {ex.InnerException} , {ex.StackTrace}", ex);
            }
        }

        // ========================================
        // Account Page
        // ========================================
        //[HttpGet]
        //public ActionResult GetUserDetails()
        //{
        //    if (Session["UserId"] == null)
        //    {
        //        return Json(new { success = false, message = "Not logged in." }, JsonRequestBehavior.AllowGet);
        //    }
        //    int userId = (int)Session["UserId"];

        //    try
        //    {
        //        using (var db = new AniDexContext())
        //        {
        //            var user = db.tbl_registrations.FirstOrDefault(u => u.registrationID == userId && u.isArchived == 0);
        //            if (user != null)
        //            {
        //                return Json(new
        //                {
        //                    success = true,
        //                    username = user.userName,
        //                    email = user.email
        //                }, JsonRequestBehavior.AllowGet);
        //            }
        //            else
        //            {
        //                return Json(new { success = false, message = "User not found." }, JsonRequestBehavior.AllowGet);
        //            }
        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        return Json(new { success = false, message = ex.Message }, JsonRequestBehavior.AllowGet);
        //    }
        //}
        [HttpGet]
        public ActionResult GetUserDetails()
        {
            if (Session["UserId"] == null)
            {
                return Json(new { success = false, message = "Not logged in." }, JsonRequestBehavior.AllowGet);
            }
            int userId = (int)Session["UserId"];

            try
            {
                using (var db = new AniDexContext())
                {
                    var user = (from reg in db.tbl_registrations
                                join img in db.tbl_user_images on reg.imageID equals img.imageID into imgGroup
                                from img in imgGroup.DefaultIfEmpty()
                                where reg.registrationID == userId && reg.isArchived == 0
                                select new
                                {
                                    reg.userName,
                                    reg.email,
                                    imagePath = (img != null) ? (img.imagePath + img.imageName) : "/Content/Images/Profiles/default.png",
                                    imageID = reg.imageID
                                }).FirstOrDefault();

                    if (user != null)
                    {
                        return Json(new
                        {
                            success = true,
                            username = user.userName,
                            email = user.email,
                            imagePath = user.imagePath,
                            imageID = user.imageID
                        }, JsonRequestBehavior.AllowGet);
                    }
                    else
                    {
                        return Json(new { success = false, message = "User not found." }, JsonRequestBehavior.AllowGet);
                    }
                }
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = $"An error has occured  : {ex.Message} , {ex.InnerException} , {ex.StackTrace}" }, JsonRequestBehavior.AllowGet);
            }
        }

        [HttpGet]
        public ActionResult GetUserImages()
        {
            try
            {
                using (var db = new AniDexContext())
                {
                    var images = db.tbl_user_images
                                   .Where(img => img.isArchived == 0)
                                   .OrderBy(img => img.imageID)
                                   .Select(img => new {
                                       img.imageID,
                                       img.imagePath,
                                       img.imageName
                                   })
                                   .ToList();

                    return Json(new { success = true, images = images }, JsonRequestBehavior.AllowGet);
                }
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = $"An error has occured  : {ex.Message} , {ex.InnerException} , {ex.StackTrace}" }, JsonRequestBehavior.AllowGet);
            }
        }

        [HttpPost]
        public ActionResult UpdateUserImage(int imageID)
        {
            if (Session["UserId"] == null)
            {
                return Json(new { success = false, message = "Not logged in." });
            }
            int userId = (int)Session["UserId"];

            try
            {
                using (var db = new AniDexContext())
                {
                    bool imageExists = db.tbl_user_images.Any(img => img.imageID == imageID && img.isArchived == 0);
                    if (!imageExists)
                    {
                        return Json(new { success = false, message = "Invalid image selected." });
                    }

                    var user = db.tbl_registrations.FirstOrDefault(u => u.registrationID == userId);
                    if (user != null)
                    {
                        user.imageID = imageID;
                        user.updatedAt = DateTime.Now;
                        db.SaveChanges();

                        var newImage = db.tbl_user_images.FirstOrDefault(img => img.imageID == imageID);
                        if (newImage != null)
                        {
                            Session["UserImageID"] = imageID;
                            Session["UserImagePath"] = newImage.imagePath + newImage.imageName;
                        }

                        return Json(new { success = true });
                    }
                    else
                    {
                        return Json(new { success = false, message = "User not found." });
                    }
                }
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = $"An error has occured  : {ex.Message} , {ex.InnerException} , {ex.StackTrace}" });
            }
        }

        [HttpGet]
        public ActionResult GetUserList(string listType)
        {
            if (Session["UserId"] == null)
            {
                return Json(new { success = false, message = "Not logged in." }, JsonRequestBehavior.AllowGet);
            }
            int userId = (int)Session["UserId"];

            if (listType != "favorite" && listType != "watchlater")
            {
                return Json(new { success = false, message = "Invalid list type." }, JsonRequestBehavior.AllowGet);
            }

            try
            {
                using (var db = new AniDexContext())
                {
                    var userList = (from list in db.tbl_user_lists
                                    join anime in db.tbl_animes on list.animeID equals anime.animeID
                                    where list.registrationID == userId &&
                                          list.listType == listType &&
                                          list.isArchived == 0
                                    orderby list.createdAt descending // Show newest first
                                    select new
                                    {
                                        list.listID,
                                        list.animeID,
                                        anime.animeTitle,
                                        anime.animePoster,
                                        anime.animeIs18Plus
                                    }).ToList();

                    return Json(new { success = true, list = userList }, JsonRequestBehavior.AllowGet);
                }
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = $"An error has occured  : {ex.Message} , {ex.InnerException} , {ex.StackTrace}" }, JsonRequestBehavior.AllowGet);
            }
        }

        [HttpGet]
        public ActionResult GetUserHistory()
        {
            if (Session["UserId"] == null)
            {
                return Json(new { success = false, message = "Not logged in." }, JsonRequestBehavior.AllowGet);
            }
            int userId = (int)Session["UserId"];

            try
            {
                using (var db = new AniDexContext())
                {
                    var rawHistory = (from history in db.tbl_user_histories
                                      join anime in db.tbl_animes on history.animeID equals anime.animeID
                                      where history.registrationID == userId &&
                                            history.isArchived == 0
                                      orderby history.watchedAt descending
                                      select new
                                      {
                                          history.historyID,
                                          history.animeID,
                                          history.episodeID,
                                          history.watchedAt,
                                          anime.animeTitle,
                                          anime.animePoster
                                      }).ToList();

                    var distinctHistory = rawHistory
                        .GroupBy(x => x.animeID)
                        .Select(g => g.First())
                        .ToList();

                    return Json(new { success = true, history = distinctHistory }, JsonRequestBehavior.AllowGet);
                }
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = $"An error has occured: {ex.Message}" }, JsonRequestBehavior.AllowGet);
            }
        }

        [HttpPost]
        public ActionResult UpdateUsername(string newUsername)
        {
            if (Session["UserId"] == null)
            {
                return Json(new { success = false, message = "Not logged in." });
            }
            int userId = (int)Session["UserId"];

            if (string.IsNullOrWhiteSpace(newUsername) || newUsername.Length < 2 || newUsername.Length > 16)
            {
                return Json(new { success = false, message = "Username must be 2-16 characters long." });
            }

            if (!System.Text.RegularExpressions.Regex.IsMatch(newUsername, @"^[A-Za-z][A-Za-z0-9]{1,15}$"))
            {
                return Json(new { success = false, message = "Username must start with a letter and contain only letters and numbers." });
            }


            try
            {
                using (var db = new AniDexContext())
                {
                    bool usernameExists = db.tbl_registrations.Any(u => u.userName == newUsername && u.registrationID != userId);
                    if (usernameExists)
                    {
                        return Json(new { success = false, message = "Username is already taken." });
                    }

                    var user = db.tbl_registrations.FirstOrDefault(u => u.registrationID == userId);
                    if (user != null)
                    {
                        user.userName = newUsername;
                        user.updatedAt = DateTime.Now;
                        db.SaveChanges();

                        Session["Username"] = user.userName;

                        return Json(new { success = true, newUsername = user.userName });
                    }
                    else
                    {
                        return Json(new { success = false, message = "User not found." });
                    }
                }
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = $"An error has occured  : {ex.Message} , {ex.InnerException} , {ex.StackTrace}" });
            }
        }

        [HttpPost]
        public ActionResult DeleteAccount()
        {
            if (Session["UserId"] == null)
            {
                return Json(new { success = false, message = "Not logged in." });
            }
            int userId = (int)Session["UserId"];

            try
            {
                using (var db = new AniDexContext())
                {
                    var user = db.tbl_registrations.FirstOrDefault(u => u.registrationID == userId);
                    if (user != null)
                    {
                        user.isArchived = 1;
                        user.updatedAt = DateTime.Now;
                        db.SaveChanges();

                        Session.Clear();
                        Session.Abandon();

                        return Json(new { success = true, message = "Account archived successfully." });
                    }
                    else
                    {
                        return Json(new { success = false, message = "User not found." });
                    }
                }
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = $"An error has occured  : {ex.Message} , {ex.InnerException} , {ex.StackTrace}" });
            }
        }

        // ========================================
        // Admin - Tables
        // ========================================
        public JsonResult GetTableAnimes()
        {
            try
            {
                using (var db = new AniDexContext())
                {
                    var anime = db.tbl_animes.ToList();

                    if (anime != null && anime.Any())
                    {
                        return Json(new { success = true, data = anime, message = "Anime list retrieved successfully." }, JsonRequestBehavior.AllowGet);
                    }
                    else
                    {
                        return Json(new { success = false, message = "No anime found." }, JsonRequestBehavior.AllowGet);
                    }
                }
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = $"An error has occurred: {ex.Message} , {ex.InnerException} , {ex.StackTrace}" }, JsonRequestBehavior.AllowGet);
            }
        }

        public JsonResult GetTableRegistrations()
        {
            try
            {
                using (var db = new AniDexContext())
                {
                    var registrations = db.tbl_registrations
                        .Select(r => new
                        {
                            r.registrationID,
                            r.roleID,
                            r.imageID,
                            r.userName,
                            r.email,
                            r.createdAt,
                            r.updatedAt,
                            r.isArchived
                        })
                        .ToList();

                    if (registrations != null && registrations.Any())
                    {
                        return Json(new
                        {
                            success = true,
                            data = registrations,
                            message = "User registrations list retrieved successfully."
                        }, JsonRequestBehavior.AllowGet);
                    }
                    else
                    {
                        return Json(new { success = false, message = "No user registrations found." }, JsonRequestBehavior.AllowGet);
                    }
                }
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = $"An error has occurred: {ex.Message} , {ex.InnerException} , {ex.StackTrace}" }, JsonRequestBehavior.AllowGet);
            }
        }

        public JsonResult GetTableUserLists()
        {
            try
            {
                using (var db = new AniDexContext())
                {
                    var lists = db.tbl_user_lists.ToList();

                    if (lists != null && lists.Any())
                    {
                        return Json(new { success = true, data = lists, message = "User list retrieved successfully." }, JsonRequestBehavior.AllowGet);
                    }
                    else
                    {
                        return Json(new { success = false, message = "No entries found." }, JsonRequestBehavior.AllowGet);
                    }
                }
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = $"An error has occurred: {ex.Message} , {ex.InnerException} , {ex.StackTrace}" }, JsonRequestBehavior.AllowGet);
            }
        }

        public JsonResult GetTableUserHistories()
        {
            try
            {
                using (var db = new AniDexContext())
                {
                    var histories = db.tbl_user_histories.ToList();

                    if (histories != null && histories.Any())
                    {
                        return Json(new { success = true, data = histories, message = "User histories retrieved successfully." }, JsonRequestBehavior.AllowGet);
                    }
                    else
                    {
                        return Json(new { success = false, message = "No entries found." }, JsonRequestBehavior.AllowGet);
                    }
                }
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = $"An error has occurred: {ex.Message} , {ex.InnerException} , {ex.StackTrace}" }, JsonRequestBehavior.AllowGet);
            }
        }

        public JsonResult GetTableUserImages()
        {
            try
            {
                using (var db = new AniDexContext())
                {
                    var images = db.tbl_user_images.ToList();

                    if (images != null && images.Any())
                    {
                        return Json(new { success = true, data = images, message = "User images retrieved successfully." }, JsonRequestBehavior.AllowGet);
                    }
                    else
                    {
                        return Json(new { success = false, message = "No entries found." }, JsonRequestBehavior.AllowGet);
                    }
                }
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = $"An error has occurred: {ex.Message} , {ex.InnerException} , {ex.StackTrace}" }, JsonRequestBehavior.AllowGet);
            }
        }

        [HttpPost]
        public ActionResult AddAccount(string username, string email, string password, int roleID, int imageID, int isArchived)
        {
            if (Session["UserRole"]?.ToString() != "admin")
            {
                return Json(new { success = false, message = "Unauthorized." });
            }

            try
            {
                using (var db = new AniDexContext())
                {
                    bool usernameExists = db.tbl_registrations.Any(u => u.userName == username);
                    bool emailExists = db.tbl_registrations.Any(u => u.email == email);

                    if (usernameExists || emailExists)
                    {
                        return Json(new { success = false, message = "Username or Email already exists." });
                    }

                    var newAccount = new tblRegistrationsModel()
                    {
                        roleID = roleID,
                        imageID = imageID,
                        userName = username,
                        email = email,
                        password = Crypto.HashPassword(password),
                        createdAt = DateTime.Now,
                        updatedAt = DateTime.Now,
                        isArchived = isArchived
                    };

                    db.tbl_registrations.Add(newAccount);
                    db.SaveChanges();

                    return Json(new { success = true, message = "Account created successfully." });
                }
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = "Error: " + ex.Message });
            }
        }

        [HttpPost]
        public ActionResult UpdateAccount(int registrationID, string username, string email, string password, int roleID, int imageID, int isArchived)
        {
            if (Session["UserRole"]?.ToString() != "admin")
            {
                return Json(new { success = false, message = "Unauthorized." });
            }

            try
            {
                using (var db = new AniDexContext())
                {
                    bool usernameExists = db.tbl_registrations.Any(u => u.userName == username && u.registrationID != registrationID);
                    bool emailExists = db.tbl_registrations.Any(u => u.email == email && u.registrationID != registrationID);

                    if (usernameExists || emailExists)
                    {
                        return Json(new { success = false, message = "Username or Email already taken." });
                    }

                    var user = db.tbl_registrations.FirstOrDefault(u => u.registrationID == registrationID);
                    if (user != null)
                    {
                        user.userName = username;
                        user.email = email;
                        user.roleID = roleID;
                        user.imageID = imageID;
                        user.isArchived = isArchived;
                        user.updatedAt = DateTime.Now;

                        if (!string.IsNullOrEmpty(password))
                        {
                            user.password = Crypto.HashPassword(password);
                        }

                        db.SaveChanges();
                        if (Session["UserId"] != null && (int)Session["UserId"] == registrationID)
                        {
                            Session["Username"] = user.userName;

                            var role = db.tbl_roles.FirstOrDefault(r => r.roleID == user.roleID);
                            Session["UserRole"] = role?.roleName ?? "user";

                            var img = db.tbl_user_images.FirstOrDefault(i => i.imageID == user.imageID);
                            Session["UserImageID"] = user.imageID;
                            Session["UserImagePath"] = (img != null) ? (img.imagePath + img.imageName) : "/Content/Images/Profiles/default.png";
                        }

                        return Json(new { success = true, message = "Account updated successfully." });
                    }
                    else
                    {
                        return Json(new { success = false, message = "User not found." });
                    }
                }
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = $"An error has occurred: {ex.Message} , {ex.InnerException} , {ex.StackTrace}" });
            }
        }

        [HttpPost]
        public ActionResult AddUserImage(HttpPostedFileBase imageFile, string imageName)
        {
            if (Session["UserRole"]?.ToString() != "admin")
            {
                return Json(new { success = false, message = "Unauthorized." });
            }

            if (imageFile == null || imageFile.ContentLength <= 0)
            {
                return Json(new { success = false, message = "No file uploaded." });
            }

            try
            {
                var allowedExtensions = new[] { "jpg", "jpeg", "png", "gif" };
                var inputExtension = System.IO.Path.GetExtension(imageFile.FileName).ToLower().TrimStart('.');

                if (!allowedExtensions.Contains(inputExtension))
                {
                    return Json(new { success = false, message = "Invalid file type. Only JPG, PNG, and GIF are allowed." });
                }

                using (var db = new AniDexContext())
                {
                    using (var originalImage = System.Drawing.Image.FromStream(imageFile.InputStream))
                    {
                        int size = Math.Min(originalImage.Width, originalImage.Height);
                        int x = (originalImage.Width - size) / 2;
                        int y = (originalImage.Height - size) / 2;

                        using (var bitmap = new System.Drawing.Bitmap(size, size, System.Drawing.Imaging.PixelFormat.Format32bppArgb))
                        {
                            using (var g = System.Drawing.Graphics.FromImage(bitmap))
                            {
                                g.SmoothingMode = System.Drawing.Drawing2D.SmoothingMode.AntiAlias;
                                g.CompositingQuality = System.Drawing.Drawing2D.CompositingQuality.HighQuality;
                                g.InterpolationMode = System.Drawing.Drawing2D.InterpolationMode.HighQualityBicubic;

                                using (var path = new System.Drawing.Drawing2D.GraphicsPath())
                                {
                                    path.AddEllipse(0, 0, size, size);
                                    g.SetClip(path);

                                    g.DrawImage(originalImage,
                                        new System.Drawing.Rectangle(0, 0, size, size),
                                        new System.Drawing.Rectangle(x, y, size, size),
                                        System.Drawing.GraphicsUnit.Pixel);
                                }
                            }

                            string safeName = "image";
                            if (!string.IsNullOrWhiteSpace(imageName))
                            {
                                safeName = System.Text.RegularExpressions.Regex.Replace(imageName, "[^a-zA-Z0-9-_]", "");
                            }
                            if (string.IsNullOrWhiteSpace(safeName)) safeName = "image";

                            string storageFileName = safeName + "_" + Guid.NewGuid().ToString().Substring(0, 8) + ".png";
                            string virtualPath = "/Content/Images/Profiles/";
                            string physicalPath = Server.MapPath("~" + virtualPath);

                            if (!System.IO.Directory.Exists(physicalPath))
                            {
                                System.IO.Directory.CreateDirectory(physicalPath);
                            }

                            bitmap.Save(System.IO.Path.Combine(physicalPath, storageFileName), System.Drawing.Imaging.ImageFormat.Png);

                            var newImage = new tblUserImagesModel
                            {
                                imageName = storageFileName,
                                imagePath = virtualPath,
                                isArchived = 0,
                                createdAt = DateTime.Now,
                                updatedAt = DateTime.Now
                            };

                            db.tbl_user_images.Add(newImage);
                            db.SaveChanges();

                            return Json(new { success = true, message = "Image uploaded and cropped to circle successfully." });
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = $"Error: {ex.Message}" });
            }
        }

        [HttpPost]
        public ActionResult ToggleImageArchive(int imageID)
        {
            if (Session["UserRole"]?.ToString() != "admin")
            {
                return Json(new { success = false, message = "Unauthorized." });
            }

            if (imageID == 1)
            {
                return Json(new { success = false, message = "Cannot archive the default system image." });
            }

            try
            {
                using (var db = new AniDexContext())
                {
                    var image = db.tbl_user_images.FirstOrDefault(img => img.imageID == imageID);

                    if (image == null)
                    {
                        return Json(new { success = false, message = "Image not found." });
                    }

                    if (image.isArchived == 0)
                    {
                        image.isArchived = 1;
                        image.updatedAt = DateTime.Now;

                        var affectedUsers = db.tbl_registrations.Where(u => u.imageID == imageID).ToList();
                        foreach (var user in affectedUsers)
                        {
                            user.imageID = 1;
                            user.updatedAt = DateTime.Now;
                        }

                        db.SaveChanges();
                        return Json(new { success = true, message = $"Image archived. {affectedUsers.Count} user(s) reset to default." });
                    }
                    else
                    {
                        image.isArchived = 0;
                        image.updatedAt = DateTime.Now;

                        db.SaveChanges();
                        return Json(new { success = true, message = "Image unarchived and is now available for users." });
                    }
                }
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = "Error: " + ex.Message });
            }
        }


        // ========================================
        // Admin - Charts
        // ========================================
        [HttpGet]
        public JsonResult GetGenreChartData()
        {
            try
            {
                using (var db = new AniDexContext())
                {
                    DateTime now = DateTime.Now;
                    DateTime startOfMonth = new DateTime(now.Year, now.Month, 1);
                    DateTime startOfNextMonth = startOfMonth.AddMonths(1);

                    var rawGenreStrings = (from h in db.tbl_user_histories
                                           join a in db.tbl_animes on h.animeID equals a.animeID
                                           where h.isArchived == 0
                                              && h.watchedAt >= startOfMonth
                                              && h.watchedAt < startOfNextMonth
                                              && !string.IsNullOrEmpty(a.animeGenre)
                                           select a.animeGenre).ToList();

                    var genreCounts = rawGenreStrings
                        .SelectMany(g => g.Split(','))
                        .Select(g => g.Trim())         
                        .Where(g => !string.IsNullOrWhiteSpace(g))
                        .GroupBy(g => g)               
                        .Select(group => new { Genre = group.Key, Count = group.Count() })
                        .OrderByDescending(x => x.Count)
                        .ToList();

                    var labels = genreCounts.Select(x => x.Genre).ToArray();
                    var data = genreCounts.Select(x => x.Count).ToArray();

                    return Json(new { success = true, labels = labels, data = data }, JsonRequestBehavior.AllowGet);
                }
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = $"Error: {ex.Message}" }, JsonRequestBehavior.AllowGet);
            }
        }

        [HttpGet]
        public JsonResult GetMonthlyWatchActivity()
        {
            try
            {
                using (var db = new AniDexContext())
                {
                    int currentYear = DateTime.Now.Year;

                    // FIX: Fetch the raw data first (ToList), then Group in memory.
                    // This avoids the MySQL "GroupBy1.K1" translation error.
                    var rawData = db.tbl_user_histories
                        .Where(h => h.isArchived == 0 && h.watchedAt.Year == currentYear)
                        .Select(h => h.watchedAt)
                        .ToList()                 // <--- Executes the SQL query here
                        .GroupBy(date => date.Month) // Grouping happens in C# now
                        .Select(g => new { Month = g.Key, Count = g.Count() })
                        .ToList();

                    int[] data = new int[12];
                    string[] labels = System.Globalization.CultureInfo.InvariantCulture.DateTimeFormat.AbbreviatedMonthNames.Take(12).ToArray();

                    foreach (var item in rawData)
                    {
                        if (item.Month >= 1 && item.Month <= 12)
                        {
                            data[item.Month - 1] = item.Count;
                        }
                    }

                    return Json(new { success = true, labels = labels, data = data }, JsonRequestBehavior.AllowGet);
                }
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = $"Error: {ex.Message} {ex.InnerException?.Message}" }, JsonRequestBehavior.AllowGet);
            }
        }

        [HttpGet]
        public JsonResult GetMonthlyRegistrations()
        {
            try
            {
                using (var db = new AniDexContext())
                {
                    int currentYear = DateTime.Now.Year;

                    var rawData = db.tbl_registrations
                        .Where(r => r.createdAt.Year == currentYear)
                        .Select(r => r.createdAt)
                        .ToList()
                        .GroupBy(date => date.Month)
                        .Select(g => new { Month = g.Key, Count = g.Count() })
                        .ToList();

                    int[] data = new int[12];
                    string[] labels = System.Globalization.CultureInfo.InvariantCulture.DateTimeFormat.AbbreviatedMonthNames.Take(12).ToArray();

                    foreach (var item in rawData)
                    {
                        if (item.Month >= 1 && item.Month <= 12)
                        {
                            data[item.Month - 1] = item.Count;
                        }
                    }

                    return Json(new { success = true, labels = labels, data = data }, JsonRequestBehavior.AllowGet);
                }
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = $"Error: {ex.Message}" }, JsonRequestBehavior.AllowGet);
            }
        }

        [HttpGet]
        public JsonResult GetAnimeSafetyDistribution()
        {
            try
            {
                using (var db = new AniDexContext())
                {
                    DateTime now = DateTime.Now;
                    DateTime startOfMonth = new DateTime(now.Year, now.Month, 1);
                    DateTime startOfNextMonth = startOfMonth.AddMonths(1);

                    var rawFlags = (from h in db.tbl_user_histories
                                    join a in db.tbl_animes on h.animeID equals a.animeID
                                    where h.isArchived == 0
                                       && h.watchedAt >= startOfMonth
                                       && h.watchedAt < startOfNextMonth
                                    select a.animeIs18Plus).ToList();

                    int safeCount = 0;
                    int adultCount = 0;

                    foreach (var flag in rawFlags)
                    {
                        string val = (flag ?? "false").ToLower();
                        if (val == "true")
                        {
                            adultCount++;
                        }
                        else
                        {
                            safeCount++;
                        }
                    }

                    string[] labels = { "SFW (Safe)", "18+ (Adult)" };
                    int[] data = { safeCount, adultCount };

                    return Json(new { success = true, labels = labels, data = data }, JsonRequestBehavior.AllowGet);
                }
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = $"Error: {ex.Message}" }, JsonRequestBehavior.AllowGet);
            }
        }

        [HttpGet]
        public JsonResult GetTopAnimeThisMonth()
        {
            try
            {
                using (var db = new AniDexContext())
                {
                    DateTime now = DateTime.Now;
                    DateTime startOfMonth = new DateTime(now.Year, now.Month, 1);
                    DateTime startOfNextMonth = startOfMonth.AddMonths(1);

                    var rawHistory = db.tbl_user_histories
                        .Where(h => h.watchedAt >= startOfMonth && h.watchedAt < startOfNextMonth && h.isArchived == 0)
                        .Select(h => new { h.registrationID, h.animeID })
                        .ToList();

                    var uniqueViews = rawHistory
                        .Distinct()
                        .ToList();

                    var groupedData = uniqueViews
                        .GroupBy(x => x.animeID)
                        .Select(g => new { AnimeID = g.Key, Count = g.Count() })
                        .OrderByDescending(x => x.Count)
                        .Take(5)
                        .ToList();

                    var topAnimeIds = groupedData.Select(x => x.AnimeID).ToList();
                    var animeTitles = db.tbl_animes
                        .Where(a => topAnimeIds.Contains(a.animeID))
                        .Select(a => new { a.animeID, a.animeTitle })
                        .ToList();

                    var result = groupedData.Select(g => new
                    {
                        Title = animeTitles.FirstOrDefault(a => a.animeID == g.AnimeID)?.animeTitle ?? "Unknown",
                        Count = g.Count
                    }).ToList();

                    string[] labels = result.Select(x => x.Title).ToArray();
                    int[] data = result.Select(x => x.Count).ToArray();

                    return Json(new { success = true, labels = labels, data = data }, JsonRequestBehavior.AllowGet);
                }
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = $"Error: {ex.Message}" }, JsonRequestBehavior.AllowGet);
            }
        }

        [HttpGet]
        public JsonResult GetMostFavoriteAnime()
        {
            try
            {
                using (var db = new AniDexContext())
                {
                    DateTime now = DateTime.Now;
                    DateTime startOfMonth = new DateTime(now.Year, now.Month, 1);
                    DateTime startOfNextMonth = startOfMonth.AddMonths(1);

                    var rawFavorites = db.tbl_user_lists
                        .Where(l => l.listType == "favorite"
                               && l.isArchived == 0
                               && l.createdAt >= startOfMonth  
                               && l.createdAt < startOfNextMonth)
                        .Select(l => l.animeID)
                        .ToList();

                    var groupedData = rawFavorites
                        .GroupBy(id => id)
                        .Select(g => new { AnimeID = g.Key, Count = g.Count() })
                        .OrderByDescending(x => x.Count)
                        .Take(5)
                        .ToList();

                    var animeIds = groupedData.Select(x => x.AnimeID).ToList();
                    var animeDetails = db.tbl_animes
                        .Where(a => animeIds.Contains(a.animeID))
                        .Select(a => new { a.animeID, a.animeTitle })
                        .ToList();

                    var result = groupedData.Select(g => new
                    {
                        Title = animeDetails.FirstOrDefault(a => a.animeID == g.AnimeID)?.animeTitle ?? "Unknown",
                        Count = g.Count
                    }).ToList();

                    string[] labels = result.Select(x => x.Title).ToArray();
                    int[] data = result.Select(x => x.Count).ToArray();

                    return Json(new { success = true, labels = labels, data = data }, JsonRequestBehavior.AllowGet);
                }
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = $"Error: {ex.Message}" }, JsonRequestBehavior.AllowGet);
            }
        }

        // --- end --- //
    }
}