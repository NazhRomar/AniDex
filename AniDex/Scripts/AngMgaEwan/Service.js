app.service("AniDexService", function ($http) {

    this.serviceFunction = function () {
        return $http.get("/AniDex/getData");
    };

    this.concatWords = function (name, phone) {
        return $http({
            method: "post",
            url: "/AniDex/concatSomething",
            params: {
                Name: name,
                Phone: phone
            }
        });
    };

    // ========================================
    // API via Controller
    // ========================================
    //this.fetchStatus = function () {
    //    return $http.get("/AniDex/FetchStatus")
    //        .then(response => response.data.success);
    //};

    this.fetchStatus = function () {
        return $http.get("/AniDex/FetchStatus")
            .then(function (response) {
                if (response.data && response.data.success) {
                    return true;
                } else {
                    throw new Error('API returned false');
                }
            });
    };



    this.fetchMostPopular = function (page) {
        return $http.get(`/AniDex/FetchMostPopular?page=${page}`)
            .then(response => response.data);
    };

    this.fetchRecentlyAdded = function (page) {
        return $http.get(`/AniDex/FetchRecentlyAdded?page=${page}`)
            .then(response => response.data);
    };

    this.fetchSpotlight = function () {
        return $http.get("/AniDex/FetchSpotlight")
            .then(response => response.data.data.spotlight);
    };

    this.fetchGenre = function (genre, page) {
        return $http.get(`/AniDex/FetchGenre?genre=${genre}&page=${page}`)
            .then(response => response.data);
    };

    this.fetchSearch = function (searchTerm) {
        return $http.get(`/AniDex/FetchSearch?keyword=${searchTerm}`)
            .then(response => response.data);
    };

    this.fetchAnimebyId = function (animeId) {
        return $http.get(`/AniDex/FetchAnimeById?id=${animeId}`)
            .then(response => response.data);
    };

    this.getEpisodes = function (animeId) {
        return $http.get(`/AniDex/GetEpisodes?animeId=${animeId}`);
    };
    /* API */
    //const apiBaseUrl = "http://localhost:3030/api/v1";

    //this.fetchStatus = function () {
    //    return $http.get(`${apiBaseUrl}`)
    //        .then(response => response.data.success);
    //};

    //this.fetchMostPopular = function (page) {
    //    return $http.get(`${apiBaseUrl}/animes/most-popular?page=${page}`)
    //        .then(response => response.data);
    //};

    //this.fetchRecentlyAdded = function (page) {
    //    return $http.get(`${apiBaseUrl}/animes/recently-added?page=${page}`)
    //        .then(response => response.data);
    //};

    //this.fetchGenre = function (genre, page) {
    //    return $http.get(`${apiBaseUrl}/animes/genre/${genre}?page=${page}`)
    //        .then(response => response.data);
    //};

    //this.fetchSearch = function (searchTerm) {
    //    return $http.get(`${apiBaseUrl}/search?keyword=${searchTerm}`)
    //        .then(response => response.data);
    //};

    //this.fetchAnimebyId = function (animeId) {
    //    return $http.get(`${apiBaseUrl}/anime/${animeId}`)
    //        .then(response => response.data);
    //};

    //this.getEpisodes = function (animeId) {
    //    return $http.get(`${apiBaseUrl}/episodes/${animeId}`);
    //};

    // Database
    this.archivedService = function () {
        return $http.get("/AniDex/GetNotArchivedData");
    }

    this.toArchiveService = function (regID) {
        var response = $http({
            method: "post",
            url: "/AniDex/toArchiveFunc",
            params: {
                RegistrationID: regID,
            }
        })
    }

    // =====================================================================================
    // Register
    // =====================================================================================

    // Changes:
    // registerUser = jsonReturn
    // Register = VerifyConnection
    this.registerUser = function (userInfo) {
        return $http({
            method: "post",
            url: "/AniDex/Register",
            data: userInfo
        });
    };

    // =====================================================================================
    // Login
    // =====================================================================================
    this.login = function (usernameOrEmail, password) {
        return $http({
            method: "post",
            url: "/AniDex/Login",
            data: {
                UsernameOrEmail: usernameOrEmail,
                Password: password
            }
        });
    };

    // =====================================================================================
    // Logout
    // =====================================================================================
    this.logout = function () {
        return $http.post("/AniDex/Logout");
    };

    // =====================================================================================
    // Session
    // =====================================================================================
    this.getSessionDetails = function () {
        return $http.get("/AniDex/GetSessionDetails");
    }

    // =====================================================================================
    // User Lists
    // =====================================================================================
    this.getListStatus = function (animeId) {
        return $http.get("/AniDex/GetListStatus", {
            params: { animeId: animeId }
        });
    };

    this.addToList = function (animeId, listType) {
        return $http({
            method: "post",
            url: "/AniDex/AddToList",
            params: {
                animeId: animeId,
                listType: listType
            }
        });
    };

    this.removeFromList = function (animeId, listType) {
        return $http({
            method: "post",
            url: "/AniDex/RemoveFromList",
            params: {
                animeId: animeId,
                listType: listType
            }
        });
    };

    // =====================================================================================
    // Watch History
    // =====================================================================================
    this.addToHistory = function (animeId, episodeId) {
        return $http({
            method: "post",
            url: "/AniDex/AddToHistory",
            params: {
                animeId: animeId,
                episodeId: episodeId
            }
        });
    };

    // =====================================================================================
    // Anime - Cache
    // =====================================================================================
    this.logAnimeDetails = function (animeData) {
        return $http({
            method: "POST",
            url: "/AniDex/LogAnimeDetails",
            data: animeData
        });
    };

    // =====================================================================================
    // Account Page
    // =====================================================================================

    this.getUserDetails = function () {
        return $http.get("/AniDex/GetUserDetails");
    };

    this.getUserImages = function () {
        return $http.get("/AniDex/GetUserImages");
    };

    this.updateUserImage = function (imageID) {
        return $http({
            method: "POST",
            url: "/AniDex/UpdateUserImage",
            params: { imageID: imageID }
        });
    };

    this.updateUsername = function (newUsername) {
        return $http({
            method: "POST",
            url: "/AniDex/UpdateUsername",
            params: { newUsername: newUsername }
        });
    };

    this.deleteAccount = function () {
        return $http.post("/AniDex/DeleteAccount");
    };

    this.getUserList = function (listType) {
        return $http.get("/AniDex/GetUserList", {
            params: { listType: listType }
        });
    };

    this.getUserHistory = function () {
        return $http.get("/AniDex/GetUserHistory");
    };

    this.archiveFromHistory = function (historyId) {
        return $http.post("/AniDex/ArchiveFromHistory", null, {
            params: { historyId: historyId }
        });
    };

    // =====================================================================================
    // Admin - Tables
    // =====================================================================================
    this.getTableAnimes = function () {
        return $http.get("/AniDex/GetTableAnimes");
    }

    this.getTableRegistrations = function () {
        return $http.get("/AniDex/GetTableRegistrations");
    }

    this.getTableUserLists = function () {
        return $http.get("/AniDex/GetTableUserLists");
    }

    this.getTableUserHistories = function () {
        return $http.get("/AniDex/GetTableUserHistories");
    }

    this.getTableUserImages = function () {
        return $http.get("/AniDex/GetTableUserImages");
    }

    this.addAccount = function (userInfo) {
        return $http({
            method: "post",
            url: "/AniDex/AddAccount",
            data: userInfo
        });
    };

    this.updateAccount = function (userInfo) {
        return $http({
            method: "post",
            url: "/AniDex/UpdateAccount",
            data: userInfo
        });
    };

    this.addUserImage = function (file, name) {
        var formData = new FormData();
        formData.append("imageFile", file);
        formData.append("imageName", name);

        return $http({
            method: 'POST',
            url: '/AniDex/AddUserImage',
            data: formData,
            headers: { 'Content-Type': undefined },
            transformRequest: angular.identity
        });
    };

    this.toggleImageArchive = function (imageID) {
        return $http({
            method: "POST",
            url: "/AniDex/ToggleImageArchive",
            params: { imageID: imageID }
        });
    };

    // ========================================
    // Admin - Charts
    // ========================================
    this.getGenreChartData = function () {
        return $http.get("/AniDex/GetGenreChartData");
    };

    this.getMonthlyWatchActivity = function () {
        return $http.get("/AniDex/GetMonthlyWatchActivity");
    };

    this.getMonthlyRegistrations = function () {
        return $http.get("/AniDex/GetMonthlyRegistrations");
    };

    this.getAnimeSafetyDistribution = function () {
        return $http.get("/AniDex/GetAnimeSafetyDistribution");
    };

    this.getTopAnimeThisMonth = function () {
        return $http.get("/AniDex/GetTopAnimeThisMonth");
    };

    this.getMostFavoriteAnime = function () {
        return $http.get("/AniDex/GetMostFavoriteAnime");
    };

});


