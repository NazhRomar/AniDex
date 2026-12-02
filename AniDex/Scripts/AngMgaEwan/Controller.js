app.controller("AniDexController", function ($scope, $sce, $timeout, AniDexService) {
    // =====================================================================================
    /*
        Install API:
        git clone https://github.com/yahyaMomin/hianime-API.git
        powershell -c "irm bun.sh/install.ps1 | iex"

        Run the API:
        cd hianime-API
        bun run dev
    */
    // =====================================================================================

    //entry limit per page
    $scope.getLimit = function () {
        switch ($scope.page) {
            case 'home': $scope.pageLimit = 7; break;
            case 'account': $scope.pageLimit = 6; break;
            case 'expanded': $scope.pageLimit = 21; break;
            case 'search': $scope.pageLimit = 20; break;
            default: $scope.pageLimit = 7; break;
        }
    };

    //check if API is working
    $scope.apiStatus = 'loading';
    //$scope.checkApiStatus = function () {
    //    AniDexService.fetchStatus()
    //        .then(function (success) {
    //            console.log('[checkApiStatus] API status:', success);
    //            $scope.apiStatus = success ? 'ok' : 'error';
    //        })
    //        .catch(function (error) {
    //            console.error('[checkApiStatus] API error:', error);
    //            $scope.apiStatus = 'error';
    //            alert(
    //                'API is not responding. Some features may be limited, such as viewing or navigating content. Check your internet connection and if the API is running.\n\n' +
    //                'Install the API:\n' +
    //                'git clone https://github.com/yahyaMomin/hianime-API.git\n' +
    //                'powershell -c "irm bun.sh/install.ps1 | iex"\n\n' +
    //                'Run the API:\n' +
    //                'cd hianime-API\n' +
    //                'bun run dev'
    //            );
    //        });
    //};
    $scope.checkApiStatus = function () {
        AniDexService.fetchStatus()
            .then(function () {
                console.log('[checkApiStatus] API status: ok');
                $scope.apiStatus = 'ok';
            })
            .catch(function (error) {
                //console.error('[checkApiStatus] API error:', error);
                $scope.apiStatus = 'error';
                alert(
                    'API is not responding. Some features may be limited...\n\n' +
                    'Install the API:\n' +
                    'git clone https://github.com/yahyaMomin/hianime-API.git\n' +
                    'powershell -c "irm bun.sh/install.ps1 | iex"\n\n' +
                    'Run the API:\n' +
                    'cd hianime-API\n' +
                    'bun run dev'
                );
            });
    };


    // =====================================================================================
    // Carousel Section
    // =====================================================================================
    $scope.carouselStart = {};
    $scope.otherSections = ["seasonal", "mostPopular", "recentlyAdded"];
    $scope.genres = ["isekai", "slice of life", "comedy", "fantasy", "horror", "school"];
    //$scope.genres = ["action", "adventure", "cars", "comedy", "dementia", "demons", "drama", "ecchi", "fantasy", "game", "harem", "historical", "horror", "isekai", "josei", "kids", "magic", "martial arts", "mecha", "military", "music", "mystery", "parody", "police", "psychological", "romance", "samurai", "school", "sci-fi", "seinen", "shoujo", "shoujo ai", "shounen", "shounen ai", "slice of life", "space", "sports", "super power", "supernatural", "thriller", "vampire"]

    $scope.initializeCarouselStart = function () {
        ($scope.genres.concat($scope.otherSections)).forEach(function (section) {
            if (!$scope.carouselStart[section]) $scope.carouselStart[section] = 0;
        });
    };

    $scope.nextCarouselItem = function (genre) {
        const entries = $scope.carouselSections[genre];
        if (!entries || !entries.length) return;
        if ($scope.carouselStart[genre] + $scope.pageLimit < entries.length)
            $scope.carouselStart[genre]++;
    };

    $scope.prevCarouselItem = function (genre) {
        if ($scope.carouselStart[genre] > 0)
            $scope.carouselStart[genre]--;
    };

    // =====================================================================================
    // Static Sections (Seasonal)
    // =====================================================================================
    $scope.seasonal = [
        {
            img: "/Content/Images/Thumbnails/Seasonal_Anime/pokemon-horizons.jpg",
            title: "Pokémon Horizons: The Series",
            type: "TV",
            episodes: 112,
            link: "/AniDex/DetailsPage?id=pokemon-horizons-the-series-18397"
        },
        {
            img: "/Content/Images/Thumbnails/Seasonal_Anime/aobuta-s2.png",
            title: "Rascal Does Not Dream of Santa Claus",
            type: "TV",
            episodes: 13,
            link: "/AniDex/DetailsPage?id=rascal-does-not-dream-of-santa-claus-19788"
        },
        {
            img: "/Content/Images/Thumbnails/Seasonal_Anime/fragrant-flower.jpg",
            title: "The Fragrant Flower Blooms with Dignity",
            type: "TV",
            episodes: 13,
            link: "/AniDex/DetailsPage?id=the-fragrant-flower-blooms-with-dignity-19789"
        },
        {
            img: "/Content/Images/Thumbnails/Seasonal_Anime/dress-up-darling-s2.jpg",
            title: "My Dress-Up Darling Season 2",
            type: "TV",
            episodes: 12,
            link: "/AniDex/DetailsPage?id=my-dress-up-darling-season-2-19794"
        },
        {
            img: "/Content/Images/Thumbnails/Seasonal_Anime/takopi.jpg",
            title: "Takopi's Original Sin",
            type: "ONA",
            episodes: 6,
            link: "/AniDex/DetailsPage?id=takopis-original-sin-19799"
        },
        {
            img: "/Content/Images/Thumbnails/Seasonal_Anime/the-apothecary-diaries.jpg",
            title: "The Apothecary Diaries",
            type: "TV",
            episodes: 24,
            link: "/AniDex/DetailsPage?id=the-apothecary-diaries-18578"
        },
        {
            img: "/Content/Images/Thumbnails/Seasonal_Anime/Kimetsu_no_Yaiba_Movie_1__Mugenjou-hen_-_Akaza_Sairai.png",
            title: "Demon Slayer: Kimetsu no Yaiba Infinity Castle",
            type: "Movie",
            episodes: 1,
            link: "/AniDex/DetailsPage?id=demon-slayer-kimetsu-no-yaiba-infinity-castle-19722",
            is18Plus: true
        }
    ];

    // Placeholder generator
    $scope.generatePlaceholders = function (count) {
        var placeholders = [];
        for (var i = 0; i < count; i++) {
            placeholders.push({ img: "/Content/Images/Thumbnails/Placeholder/placeholder-thumbnail.png", title: "Placeholder Anime " + (i + 1), type: "X", episodes: 0, link: "#" });
        }
        return placeholders;
    };

    // Add placeholders
    $scope.seasonal = $scope.seasonal.concat($scope.generatePlaceholders(20));

    // =====================================================================================
    // Anime List & Genre Section
    // =====================================================================================
    $scope.carouselSections = {};
    $scope.swipers = {};

    $scope.otherSections.forEach(section => {
        $scope.carouselSections[section] = $scope[section];
    });


    $scope.loadGenres = function () {
        $scope.genres.forEach(function (genre) {
            AniDexService.fetchGenre(genre, 1) //replace 1 with page selector next time
                .then(function (data) {
                    $scope.carouselSections[genre] = data.data.response;

                    //$timeout(function () {
                    //    if (!$scope.swipers[genre]) {
                    //        $scope.swipers[genre] = new Swiper(`.testSwiper-${genre}`, {
                    //            slidesPerView: 7,
                    //            slidesPerGroup: 1,
                    //            spaceBetween: 15,
                    //            loop: false,
                    //            navigation: {
                    //                nextEl: `.ctrl-swiper-next-${genre}`,
                    //                prevEl: `.ctrl-swiper-prev-${genre}`,
                    //                disabledClass: 'swiper-disabled'
                    //            },
                    //            pagination: {
                    //                el: `.swiper-pagination-${genre}`,
                    //                clickable: true,
                    //            },
                    //            breakpoints: {
                    //                1400: { slidesPerView: 7, spaceBetween: 15 },
                    //                1250: { slidesPerView: 6, spaceBetween: 20 },
                    //                1000: { slidesPerView: 4, spaceBetween: 20 },
                    //                768: { slidesPerView: 3, spaceBetween: 12 },
                    //                576: { slidesPerView: 2, spaceBetween: 10 },
                    //                0: { slidesPerView: 1, spaceBetween: 8 }
                    //            },
                    //            roundLengths: true,
                    //            watchOverflow: true,

                    //        });
                    //    } else {
                    //        // Update existing Swiper after new slides are loaded
                    //        $scope.swipers[genre].update();
                    //    }
                    //}, 300);

                    //    new Swiper(".testSwiper", {
                    //        slidesPerView: 7,       // 7 cards per view on large screens
                    //        spaceBetween: 15,       // gap between slides
                    //        slidesPerGroup: 1,      // scroll 1 slide at a time
                    //        loop: false,
                    //        navigation: {
                    //            nextEl: '.test-swiper-next',
                    //            prevEl: '.test-swiper-prev',
                    //            disabledClass: 'test-swiper-disabled'
                    //        },
                    //        pagination: {
                    //            el: ".swiper-pagination",
                    //            clickable: true,
                    //        },
                    //        breakpoints: {           // responsive
                    //            1400: { slidesPerView: 7 },
                    //            1200: { slidesPerView: 6 },
                    //            992: { slidesPerView: 5 },
                    //            768: { slidesPerView: 4 },
                    //            576: { slidesPerView: 3 },
                    //            0: { slidesPerView: 1 }
                    //        }
                    //    });
                    //}, 300);

                    const count18Plus = data.data.response.filter(item => item.is18Plus).length;
                    console.groupCollapsed(`[loadGenres] ${genre}`);
                    console.log(`18+ total: ${count18Plus}`);
                    console.table($scope.carouselSections[genre]);
                    console.groupEnd();
                })
                .catch(function (err) {
                    console.warn(`[loadGenres] Failed to fetch ${genre} check API or internet connection`);
                    $scope.carouselSections[genre] = [];
                })
                .finally(function () {
                    $scope.initializeCarouselStart();
                });
        });
    };

    $scope.loadMostPopular = function () {
        AniDexService.fetchMostPopular(1) //replace 1 with page selector next time
            .then(function (data) {
                $scope.carouselSections['mostPopular'] = data.data.response
                const count18Plus = data.data.response.filter(item => item.is18Plus).length;
                console.groupCollapsed("[loadMostPopular]");
                console.log(`18+ total: ${count18Plus}`);
                console.log("Contents of mostPopular: ", $scope.carouselSections['mostPopular']);
                console.groupEnd();
            })
            .catch(function (err) {
                console.warn("[mostPopular] Failed to fetch mostPopular, check API or internet connection");
                $scope.carouselSections['mostPopular'] = [];
            })
            .finally(function () {
                $scope.initializeCarouselStart();
            });
    };

    $scope.loadRecentlyAdded = function () {
        AniDexService.fetchRecentlyAdded(1) //replace 1 with page selector next time
            .then(function (data) {
                $scope.carouselSections['recentlyAdded'] = data.data.response
                const count18Plus = data.data.response.filter(item => item.is18Plus).length;
                console.groupCollapsed("[loadRecentlyAdded]");
                console.log(`18+ total: ${count18Plus}`);
                console.log("Contents of recentlyAdded: ", $scope.carouselSections['recentlyAdded']);
                console.groupEnd();
            })
            .catch(function (err) {
                console.warn("[recentlyAdded] Failed to fetch recentlyAdded, check API or internet connection");
                $scope.carouselSections['recentlyAdded'] = [];
            })
            .finally(function () {
                $scope.initializeCarouselStart();
            });
    };

    $scope.loadSpotlight = function () {
        AniDexService.fetchSpotlight()
            .then(function (spotlightData) {
                $scope.spotlight = spotlightData;
                console.groupCollapsed("[loadSpotlight]");
                console.log("[loadSpotlight] Contents of Spotlight:", $scope.spotlight);
                console.groupEnd();
            })
            .catch(function (err) {
                console.warn("[loadSpotlight] Failed to fetch spotlight:", err);
                $scope.spotlight = [];
            });
    };

    // =====================================================================================
    // Search Section
    // =====================================================================================
    $scope.searchInput = "";
    $scope.searchQuery = "";
    $scope.searchResults = [];
    $scope.searchResultsFromApi = [];
    $scope.searchId = null;

    // Search bar handler
    $scope.performSearch = function () {
        console.log("[performSearch] Search input: " + $scope.searchInput);
        var searchUrl = '/AniDex/SearchPage?id=' + $scope.searchInput;
        window.location.href = searchUrl;
    };

    // SearchPage handler
    $scope.loadSearchFromUrl = function () {
        var params = new URLSearchParams(window.location.search);
        var searchId = params.get("id");

        if (searchId) {
            console.log("[loadSearchFromUrl] SearchID from URL:", searchId);
            $scope.searchInput = searchId;   // used to keep text in search bar
            $scope.searchQuery = searchId;   // used for heading display

            $scope.loading = true;

            AniDexService.fetchSearch(searchId)
                .then(function (data) {
                    const results = data.data?.response || [];
                    const searchLower = searchId.toLowerCase();

                    const exactMatches = results.filter(r => r.title.toLowerCase() === searchLower);
                    const startsWithMatches = results.filter(r =>
                        r.title.toLowerCase().startsWith(searchLower) &&
                        r.title.toLowerCase() !== searchLower
                    );
                    const others = results.filter(r => !r.title.toLowerCase().startsWith(searchLower));

                    $scope.searchResultAPI = [...exactMatches, ...startsWithMatches, ...others];
                    console.log("[loadSearchFromUrl] Sorted Search Results:");
                    console.table($scope.searchResultAPI);
                })
                .catch(function (error) {
                    console.error("[loadSearchFromUrl] Search failed:", error);
                    $scope.searchResultAPI = [];
                })
                .finally(function () {
                    $scope.loading = false;
                });
        }
    };

    // =====================================================================================
    // Anime Details Section
    // =====================================================================================
    $scope.fetchAnimeDetails = function () {
        //if (!animeId) return;
        var params = new URLSearchParams(window.location.search);
        var animeId = params.get("id");


        $scope.animeId = animeId;

        AniDexService.fetchAnimebyId(animeId)
            .then(function (response) {
                $scope.animeDetails = response.data;
                console.groupCollapsed("[fetchAnimeDetails]");
                console.log("Anime ID: ", animeId)
                console.log("Anime Details: ", $scope.animeDetails);

                var title = $scope.animeDetails.title;
                console.log("Selected title for MAL search:", title);

                $scope.animeDetails.malSearchUrl = "https://myanimelist.net/search/all?q=" + encodeURIComponent(title);
                console.log("Generated MAL Search URL:", $scope.animeDetails.malSearchUrl);

                const genres = $scope.animeDetails.genres || [];
                const genreString = genres.join(', ');

                var animeData = {
                    animeID: $scope.animeDetails.id,
                    animeTitle: $scope.animeDetails.title,
                    animeAltTitle: $scope.animeDetails.alternativeTitle,
                    animeGenre: genreString,
                    animePoster: $scope.animeDetails.poster,
                    animeIs18Plus: $scope.animeDetails.is18Plus.toString()
                };

                AniDexService.logAnimeDetails(animeData)
                    .then(function (logResponse) {
                        console.log("[logAnimeDetails] Cache status:", logResponse.data.message);
                    })
                    .catch(function (logError) {
                        console.error("[logAnimeDetails] Failed to cache anime:", logError);
                    });

                console.groupEnd();

                $scope.checkListStatus();

                if ($scope.AnimeDetails) {
                    $scope.loading = false; //replaced in some pages with ng-show="animeDetails.title"
                }
            })
            .catch(function (err) {
                console.error("[fetchAnimeDetails] Failed to fetch anime details: ", err);
            })
    };

    //DetailsPage to WatchPage, load first episode
    $scope.getFirstEpisode = function () {
        let queryParams = new URLSearchParams(window.location.search);
        let animeId = queryParams.get("id");
        $scope.animeId = animeId;
        console.log("[getFirstEpisode] Anime ID: ", animeId);

        AniDexService.getEpisodes(animeId)
            .then(function (response) {
                if (response.data && response.data.data && response.data.data.length > 0) {
                    $scope.episodeList = response.data.data;
                    console.groupCollapsed("[getFirstEpisode]");
                    //console.log("Episode list:", $scope.episodeList);

                    let firstEpisode = $scope.episodeList[0];
                    $scope.firstEpisode = firstEpisode;
                    console.log("First episode:", firstEpisode);

                    let fullId = firstEpisode.id;
                    let episodeId = fullId.split("::ep=")[1];
                    $scope.firstEpisodeId = episodeId;
                    console.log("Episode ID:", $scope.firstEpisodeId);
                    console.groupEnd();

                } else {
                    console.log("[getFirstEpisode] No episodes found");
                }
            })
            .catch(function (error) {
                console.error("[getFirstEpisode] Failed to load episodes:", error);
            });
    };

    // Go to WatchPage from DetailsPage, load first episode
    $scope.navigateToWatchPage = function () {
        if ($scope.animeId && $scope.firstEpisodeId) {
            let url = `/AniDex/WatchPage?id=${$scope.animeId}&ep=${$scope.firstEpisodeId}`;

            window.location.href = url;
        } else {
            console.log("Anime ID or Episode ID not loaded yet.");
        }
    };

    // =====================================================================================
    // Video Player & Related Section
    // =====================================================================================
    $scope.loadEpisodeVideo = function (episodeId) {
        const params = new URLSearchParams(window.location.search);
        const currentAnime = $scope.animeId || params.get("id");
        const currentEp = episodeId || params.get("ep");

        // if no ep in url
        if (!currentEp) {
            console.warn("[loadEpisodeVideo] No episode id found in URL");
            return;
        }

        console.log("[loadEpisodeVideo] Current episode:", currentEp);

        $scope.addToHistory(currentAnime, currentEp);

        const rawLink = `https://megaplay.buzz/stream/s-2/${currentEp}/sub`;
        $scope.iframeUrl = $sce.trustAsResourceUrl(rawLink);
        $scope.currentEpisodeId = currentEp;

        // update url if selected from selector
        if (episodeId) {
            params.set("ep", currentEp);
            window.history.replaceState({}, '', `${window.location.pathname}?${params}`);
        }
    };

    // Get all episodes for anime
    $scope.fetchAllEpisodes = function () {
        let queryParams = new URLSearchParams(window.location.search);
        let animeId = queryParams.get("id");
        let currentEpisode = queryParams.get("ep");

        if (!animeId) {
            console.warn("[fetchAllEpisodes] Anime ID not found in URL");
            return;
        }

        $scope.animeId = animeId;

        AniDexService.getEpisodes(animeId)
            .then(function (response) {
                if (response.data && response.data.data && response.data.data.length > 0) {
                    $scope.episodeList = response.data.data;

                    console.groupCollapsed("[fetchAllEpisodes]");
                    console.log("Anime ID:", animeId);
                    console.table($scope.episodeList);
                    console.groupEnd();

                    $scope.currentEpisodeId = currentEpisode;
                } else {
                    console.log("[fetchAllEpisodes] No episodes found");
                    $scope.episodeList = [];
                }
            })
            .catch(function (error) {
                console.error("[fetchAllEpisodes] Failed to load episodes:", error);
            });
    };

    // =====================================================================================
    // Episode Pagination (Safe Namespaced Version)
    // =====================================================================================

    //$scope.episodePagination_pageSize = 100;             // max episodes per page
    //$scope.episodePagination_currentPage = 1;            // init for current shown page
    //$scope.episodePagination_totalPages = 1;             // int for total page count
    //$scope.episodePagination_ranges = [];                // init for dropdown range list
    //$scope.episodePagination_selectedRange = null;       // init currently selected range
    //$scope.episodePagination_visibleList = [];           // init episodes shown in UI

    //// Called after episodeList is fetched
    //$scope.episodePagination_setup = function () {
    //    if (!$scope.episodeList || !$scope.episodeList.length) {
    //        console.warn("[episodePagination_setup] No episodes to paginate");
    //        $scope.episodePagination_visibleList = [];
    //        return;
    //    }

    //    const total = $scope.episodeList.length;
    //    $scope.episodePagination_totalPages = Math.ceil(total / $scope.episodePagination_pageSize);
    //    $scope.episodePagination_ranges = [];

    //    for (let i = 0; i < $scope.episodePagination_totalPages; i++) {
    //        const start = i * $scope.episodePagination_pageSize + 1;
    //        const end = Math.min((i + 1) * $scope.episodePagination_pageSize, total);
    //        $scope.episodePagination_ranges.push({
    //            start,
    //            end,
    //            label: `${start} - ${end}`,
    //            page: i + 1
    //        });
    //    }

    //    $scope.episodePagination_changePage($scope.episodePagination_ranges[0]);
    //};

    //$scope.episodePagination_changePage = function (range) {
    //    if (!range) return;

    //    $scope.episodePagination_currentPage = range.page;
    //    const startIndex = (range.page - 1) * $scope.episodePagination_pageSize;
    //    $scope.episodePagination_visibleList = $scope.episodeList.slice(startIndex, startIndex + $scope.episodePagination_pageSize);
    //    $scope.episodePagination_selectedRange = range;
    //};

    //$scope.episodePagination_next = function () {
    //    if ($scope.episodePagination_currentPage < $scope.episodePagination_totalPages) {
    //        const nextRange = $scope.episodePagination_ranges[$scope.episodePagination_currentPage];
    //        $scope.episodePagination_changePage(nextRange);
    //    }
    //};

    //$scope.episodePagination_prev = function () {
    //    if ($scope.episodePagination_currentPage > 1) {
    //        const prevRange = $scope.episodePagination_ranges[$scope.episodePagination_currentPage - 2];
    //        $scope.episodePagination_changePage(prevRange);
    //    }
    //};

    //// Hook pagination setup after episodes load
    //const originalFetchAllEpisodes = $scope.fetchAllEpisodes;
    //$scope.fetchAllEpisodes = function () {
    //    originalFetchAllEpisodes.call(this);

    //    // Watch for when episodeList updates
    //    const unwatch = $scope.$watch('episodeList', function (newVal) {
    //        if (newVal && newVal.length > 0) {
    //            $scope.episodePagination_setup();
    //            unwatch();
    //        }
    //    });
    //};


    // =====================================================================================
    // =====================================================================================
    // =====================================================================================
    // =====================================================================================
    // =====================================================================================

    // lecture practice
    $scope.newProcess = function () {
        var response = AniDexService.serviceFunction();
        response.then(function (result) {
            alert(result.data)
        })
    }

    // passing a parameter
    $scope.concatProcess = function () {
        var response = AniDexService.concatWords($scope.inputName, $scope.inputPhone);
        response.then(function (result) {
            alert(result.data)
        })
    }

    // =====================================================================================
    // Register - Inits
    // =====================================================================================
    $scope.accountArray = [];

    $scope.usernameRegex = /^[A-Za-z][A-Za-z0-9]{1,15}$/; // total 2–16 chars
    $scope.emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    $scope.passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]).{8,128}$/;
    $scope.passwordMessage = "Password must include at least 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character such as: !\"#$%&'()*+,-./:;<=>?@[\\]^_`~|{}";

    $scope.registrationProgress = false;

    $scope.registrationSuccess = null;
    $scope.usernameExists = false;
    $scope.emailExists = false;

    $scope.showPassword = false;
    $scope.showConfirmPassword = false;

    // =====================================================================================
    // Register - Validations
    // =====================================================================================
    $scope.isUsernameValid = function () {
        if ($scope.username) {
            return $scope.usernameRegex.test($scope.username);
        } else {
            return false;
        }
    };

    $scope.isUsernameUnique = function () {
        if ($scope.username) {
            return !$scope.accountArray.some(function (u) {
                return u.Username === $scope.username;
            });
        } else {
            return true;
        }
    };

    $scope.isEmailValid = function () {
        if (!$scope.email) {
            return false;
        } else {
            return $scope.emailRegex.test($scope.email);
        }
    };

    $scope.isEmailUnique = function () {
        if (!$scope.email) {
            return true;
        } else {
            for (var i = 0; i < $scope.accountArray.length; i++) {
                if ($scope.accountArray[i].Email === $scope.email) {
                    return false;
                }
            }
            return true;
        }
    };

    $scope.isPasswordValid = function () {
        if ($scope.password) {
            return $scope.passwordRegex.test($scope.password);
        }
        return false;
    };

    $scope.isPasswordLengthValid = function () {
        var password = $scope.password || "";
        if (password.length >= 8 && password.length <= 128) {
            return true;
        }
        return false;
    };

    $scope.isPasswordPatternValid = function () {
        if ($scope.password) {
            if ($scope.passwordRegex.test($scope.password)) {
                return true;
            }
            return false;
        }
        return false;
    };

    $scope.isPasswordMatch = function () {
        if ($scope.password && $scope.confirmPassword) {
            if ($scope.password === $scope.confirmPassword) {
                return true;
            }
            return false;
        }
        return false;
    };

    $scope.isFormValid = function () {
        if (
            $scope.isUsernameValid() &&
            $scope.isUsernameUnique() &&
            $scope.isEmailValid() &&
            $scope.isEmailUnique() &&
            $scope.isPasswordValid() &&
            $scope.isPasswordMatch()
        ) {
            return true;
        } else {
            return false;
        }
    };

    // =====================================================================================
    // Register - Submission
    // =====================================================================================
    $scope.getRegisterData = function () {
        if (!$scope.isFormValid()) {
            return;
        }

        const userInfo = {
            Username: $scope.username,
            Email: $scope.email,
            Password: $scope.password,
            ConfirmPassword: $scope.confirmPassword
        };

        $scope.registrationProgress = true;

        //Renamed:
        //registerRequest = getData
        //registerUser = jsonReturn
        AniDexService.registerUser(userInfo).then(function (response) {
            const data = response.data;

            // Flags for frontend
            $scope.registrationSuccess = data.success;
            $scope.usernameExists = data.usernameExists || false;
            $scope.emailExists = data.emailExists || false;

            // Clear form if successful
            //if (data.success) {
            //    $scope.username = '';
            //    $scope.email = '';
            //    $scope.password = '';
            //    $scope.confirmPassword = '';
            //    $scope.registerForm.$setPristine();
            //    $scope.registerForm.$setUntouched();
            //}

            // ^ no need to clear form just log them in duh
            if (data.success) {
                console.log("Registration successful. Attempting auto-login...");

                AniDexService.login(userInfo.Username, userInfo.Password)
                    .then(function (loginResponse) {
                        if (loginResponse.data.success) {
                            window.location.href = "/AniDex/MainPage";
                        } else {
                            console.error("Auto-login failed after registration.");
                            $scope.registrationProgress = false;
                            window.location.href = "/AniDex/LoginPage";
                        }
                    })
                    .catch(function (loginError) {
                        console.error("Auto-login service error:", loginError);
                        $scope.registrationProgress = false;
                        alert('Registration successful! Please log in.');
                        window.location.href = "/AniDex/LoginPage";
                    });


            } else {
                $scope.registrationProgress = false;
            }

            $scope.registrationProgress = false;

        }).catch(function () {
            $scope.registrationSuccess = false;
            $scope.usernameExists = false;
            $scope.emailExists = false;

            $scope.registrationProgress = false;
        });
    };


    // =====================================================================================
    // Database - Other
    // =====================================================================================

    // c# to scope, get isArchived from dbase
    $scope.archivedScope = function () {
        var getData = animeId.archivedService();
        getData.then(function (rturendData) {

        })
    };

    $scope.toArchive = function (regID) {
        var archivedData = AniDexService.toArchiveService(regID);
        archivedData.then(function (returnData) {

        })
    };

    // =====================================================================================
    // Login
    // =====================================================================================
    $scope.loginUsername = "";
    $scope.loginPassword = "";
    // $scope.showPassword = false; 

    $scope.loginProgress = false;
    $scope.loginError = false;
    $scope.loginErrorMessage = "";

    $scope.loginButton = function () {
        window.location.href = "/AniDex/LoginPage";
    }

    $scope.login = function () {
        $scope.loginError = false;
        $scope.loginErrorMessage = "";
        $scope.loginProgress = true;


        AniDexService.login($scope.loginUsername, $scope.loginPassword)
            .then(function (response) {
                console.log("Server response:", response.data);

                if (response.data.success) {
                    window.location.href = "/AniDex/MainPage";
                } else {
                    $scope.loginError = true;
                    $scope.loginErrorMessage = response.data.message || "Invalid credentials.";
                }
            })
            .catch(function (error) {
                console.error("Login failed:", error);
                $scope.loginError = true;
                $scope.loginErrorMessage = "A network error occurred. Please try again.";
            })
            .finally(function () {
                $scope.loginProgress = false;
            });
    };

    // =====================================================================================
    // Logout
    // =====================================================================================
    $scope.logoutBtnProgress = false;

    // VERY LAGGY IDK WHY
    $scope.logoutButton = function () {
        console.log("Logout button clicked. Attempting to log out...");
        $scope.logoutBtnProgress = true;


        AniDexService.logout()
            .then(function (response) {
                if (response.data.success) {
                    console.log("Logout successful on server. Redirecting.");
                    window.location.href = "/AniDex/MainPage";
                } else {
                    console.warn("Forcing redirect.");
                    window.location.href = "/AniDex/MainPage";
                }
            })
            .catch(function (error) {
                console.error("Logout failed on server:", error);
                console.log("Forcing redirect to MainPage.");
                window.location.href = "/AniDex/MainPage";
                $scope.logoutBtnProgress = false;
            });
    };

    // =====================================================================================
    // Session
    // =====================================================================================
    $scope.adminLoading = false;
    $scope.isAdmin = false;
    $scope.currentUser = {
        isLoggedIn: false
    };

    $scope.checkSessionStatus = function () {
        AniDexService.getSessionDetails().then(function (response) {
            $scope.currentUser = response.data;

            console.groupCollapsed("[checkSessionStatus]");
            console.log("Session JSON from C#:", $scope.currentUser);
            console.warn("This log is only for debugging purposes, session details is not supposed to be visible to user.")
            console.groupEnd();

            $scope.checkListStatus();
        });
    }

    $scope.kickLoggedIn = function () {
        AniDexService.getSessionDetails().then(function (response) {
            $scope.isLoggedIn = response.data.isLoggedIn;
            if ($scope.isLoggedIn) {
                window.location.href = "/AniDex/MainPage";
            };
        });
    }

    $scope.kickLoggedOut = function () {
        AniDexService.getSessionDetails().then(function (response) {
            $scope.isLoggedIn = response.data.isLoggedIn;
            if (!$scope.isLoggedIn) {
                window.location.href = "/AniDex/MainPage";
            };
        });
    }

    $scope.kickNonAdmin = function () {
        $scope.adminLoading = true;

        AniDexService.getSessionDetails().then(function (response) {
            $scope.currentUser = response.data;

            var userRole = $scope.currentUser.userRole?.toLowerCase();
            var isLoggedIn = $scope.currentUser.isLoggedIn;

            $scope.isAdmin = false;

            if (isLoggedIn && userRole === "admin") {
                $scope.isAdmin = true;
            } else {
                window.location.href = "/AniDex/MainPage";
            };
        })
            .catch(function (error) {
                console.error("Session check failed:", error);
                window.location.href = "/AniDex/MainPage";
            });
    }

    // =====================================================================================
    // User List
    // =====================================================================================
    $scope.listStatus = {
        isFavorite: false,
        isWatchLater: false,
        checked: false
    }

    $scope.checkListStatus = function () {
        if ($scope.currentUser.isLoggedIn && $scope.animeId && !$scope.listStatus.checked) {

            $scope.listStatus.checked = true;

            AniDexService.getListStatus($scope.animeId)
                .then(function (response) {
                    if (response.data) {
                        $scope.listStatus.isFavorite = response.data.isFavorite;
                        $scope.listStatus.isWatchLater = response.data.isWatchLater;
                        console.log("[checkListStatus] Initial List status:", $scope.listStatus);
                    }
                })
                .catch(function (err) {
                    console.error("[checkListStatus]", err);
                });
        }
    }

    $scope.addToList = function (listType) {
        if (!$scope.currentUser || !$scope.currentUser.isLoggedIn) {
            window.location.href = "/AniDex/LoginPage";
            console.warn("[addToList] No session existing, cannot add to list.");
            return;
        }

        // Get animeId
        var animeId = $scope.animeId;
        if (!animeId) {
            console.warn("[addToList] No animeId loaded yet! Cannot add to list.");
            return;
        }

        console.log("[addToList] Adding to list:", listType, "Anime ID:", animeId);

        AniDexService.addToList(animeId, listType)
            .then(function (response) {
                if (response.data.success) {
                    console.log("[addToList]", response.data.message);
                    if (listType === 'favorite') {
                        $scope.listStatus.isFavorite = true;
                    }
                    if (listType === 'watchlater') {
                        $scope.listStatus.isWatchLater = true;
                    }

                } else {
                    console.warn("[addToList]", response.data.message);
                }
            })
            .catch(function (error) {
                console.error("[addToList]", error);
            });
    }

    $scope.removeFromList = function (listType) {
        if (!$scope.currentUser || !$scope.currentUser.isLoggedIn) {
            console.warn("[removeFromList] No session existing.");
            return;
        }
        var animeId = $scope.animeId;
        if (!animeId) {
            console.warn("[removeFromList] No animeId loaded yet!");
            return;
        }

        console.log("[removeFromList] Removing from list:", listType, "Anime ID:", animeId);

        AniDexService.removeFromList(animeId, listType)
            .then(function (response) {
                if (response.data.success) {
                    console.log("[removeFromList]", response.data.message);

                    if (listType === 'favorite') {
                        $scope.listStatus.isFavorite = false;
                    }
                    if (listType === 'watchlater') {
                        $scope.listStatus.isWatchLater = false;
                    }

                } else {
                    console.warn("[removeFromList]", response.data.message);
                }
            })
            .catch(function (error) {
                console.error("[removeFromList]:", error);
            });
    }

    // =====================================================================================
    // Watch History (called from loadEpisodeVideo, refer to loadEpisodeVideo lmao)
    // =====================================================================================
    $scope.addToHistory = function (animeId, episodeId) {

        if (animeId && episodeId) {
            AniDexService.addToHistory(animeId, episodeId)
                .then(function (response) {
                    console.log("[addToHistory]", response.data.message);
                })
                .catch(function (error) {
                    console.error("[addToHistory]", error);
                });
        }
    }



    // =====================================================================================
    // Account Page
    // =====================================================================================
    $scope.accountButton = function () {
        window.location.href = "/AniDex/account";
    }

    $scope.initAccountPage = function () {
        console.log("[initAccountPage] Initializing account page...");
        $scope.activeTab = 'account';
        $scope.showDeleteModal = false;
        $scope.deleteInProgress = false;
        $scope.updateInProgress = false;

        $scope.getLimit();

        $scope.carouselStart = $scope.carouselStart || {};
        $scope.carouselSections = $scope.carouselSections || {};

        $scope.carouselSections['favorite'] = [];
        $scope.carouselSections['watchlater'] = [];
        $scope.carouselSections['history'] = [];
        $scope.carouselStart['favorite'] = 0;
        $scope.carouselStart['watchlater'] = 0;
        $scope.carouselStart['history'] = 0;

        $scope.userDetails = {};
        $scope.newUsername = '';
        $scope.usernameUpdateResult = { success: null, message: '' };

        $scope.loadingDetails = true;
        $scope.loadingFavorites = true;
        $scope.loadingWatchLater = true;
        $scope.loadingHistory = true;

        $scope.userImages = [];
        $scope.showPfpModal = false;
        $scope.selectedImageId = 1;
        $scope.pfpUpdateInProgress = false;
        $scope.pfpUpdateResult = { success: null, message: '' };

        $scope.loadUserDetails();
        $scope.loadUserList('favorite');
        $scope.loadUserList('watchlater');
        $scope.loadUserHistory();

        $scope.loadUserImages();
    };

    $scope.setActiveTab = function (tabName) {
        $scope.activeTab = tabName;
    };

    $scope.loadUserDetails = function () {
        AniDexService.getUserDetails()
            .then(function (response) {
                if (response.data.success) {
                    $scope.userDetails = response.data;
                    $scope.newUsername = response.data.username;
                    $scope.selectedImageId = response.data.imageID;
                    console.log("[loadUserDetails] User details loaded:", $scope.userDetails);
                } else {
                    console.error("[loadUserDetails] Failed to load user details:", response.data.message);
                }
            })
            .catch(function (error) {
                console.error("[loadUserDetails] Error:", error);
            })
            .finally(function () {
                $scope.loadingDetails = false;
            });
    };

    $scope.loadUserImages = function () {
        AniDexService.getUserImages()
            .then(function (response) {
                if (response.data.success) {
                    $scope.userImages = response.data.images;
                    console.log("[loadUserImages] Images loaded:", $scope.userImages);
                } else {
                    console.error("[loadUserImages] Failed to load images:", response.data.message);
                }
            })
            .catch(function (error) {
                console.error("[loadUserImages] Error:", error);
            });
    };

    $scope.openPfpModal = function () {
        $scope.showPfpModal = true;
        $scope.pfpUpdateResult = { success: null, message: '' };
        $scope.selectedImageId = $scope.userDetails.imageID;
    };

    $scope.closePfpModal = function () {
        $scope.showPfpModal = false;
    };

    $scope.selectImage = function (imageId) {
        $scope.selectedImageId = imageId;
        console.log("Selected image ID:", imageId);
    };

    $scope.saveUserImage = function () {
        if ($scope.selectedImageId === $scope.userDetails.imageID) {
            $scope.pfpUpdateResult = { success: false, message: 'This is already your profile picture.' };
            return;
        }

        $scope.pfpUpdateInProgress = true;
        $scope.pfpUpdateResult = { success: null, message: '' };

        AniDexService.updateUserImage($scope.selectedImageId)
            .then(function (response) {
                if (response.data.success) {
                    $scope.pfpUpdateResult = { success: true, message: 'Profile picture updated! This window will close automatically. Refresh to view all changes.' };
                    $scope.loadUserDetails();
                    $timeout(function () {
                        $scope.closePfpModal();
                    }, 3000);
                } else {
                    $scope.pfpUpdateResult = { success: false, message: response.data.message };
                }
            })
            .catch(function (error) {
                console.error("[saveUserImage] Error:", error);
                $scope.pfpUpdateResult = { success: false, message: 'An error occurred.' };
            })
            .finally(function () {
                $scope.pfpUpdateInProgress = false;
            });
    };

    $scope.updateUsername = function () {
        $scope.usernameUpdateResult = { success: null, message: '' };

        if (!$scope.usernameForm.$valid) {
            $scope.usernameUpdateResult = { success: false, message: 'Please fix the errors in the form.' };
            return;
        }
        if ($scope.newUsername === $scope.userDetails.username) {
            $scope.usernameUpdateResult = { success: false, message: 'This is already your username.' };
            return;
        }

        $scope.updateInProgress = true;

        AniDexService.updateUsername($scope.newUsername)
            .then(function (response) {
                if (response.data.success) {
                    $scope.userDetails.username = response.data.newUsername;
                    $scope.usernameUpdateResult = { success: true, message: 'Username updated successfully! Refresh to view all changes.' };
                    $scope.checkSessionStatus();
                } else {
                    $scope.usernameUpdateResult = { success: false, message: response.data.message || 'Failed to update username.' };
                }
            })
            .catch(function (error) {
                console.error("[updateUsername] Error:", error);
                $scope.usernameUpdateResult = { success: false, message: 'An error occurred. Please try again.' };
            })
            .finally(function () {
                $scope.updateInProgress = false;
            });
    };

    $scope.deleteAccount = function () {
        $scope.showDeleteModal = true;
    };

    $scope.confirmDeleteAccount = function () {
        $scope.deleteInProgress = true;
        AniDexService.deleteAccount()
            .then(function (response) {
                if (response.data.success) {
                    window.location.href = "/AniDex/MainPage";
                } else {
                    console.error("[confirmDeleteAccount] Failed to delete:", response.data.message);
                    alert("Failed to delete account: " + response.data.message);
                }
            })
            .catch(function (error) {
                console.error("[confirmDeleteAccount] Error:", error);
                alert("An error occurred while deleting your account.");
            })
            .finally(function () {
                $scope.showDeleteModal = false;
                $scope.deleteInProgress = false;
            });
    };

    $scope.loadUserList = function (listType) {
        if (listType === 'favorite') $scope.loadingFavorites = true;
        if (listType === 'watchlater') $scope.loadingWatchLater = true;

        AniDexService.getUserList(listType)
            .then(function (response) {
                if (response.data.success) {
                    $scope.carouselSections[listType] = response.data.list;
                    if (listType === 'favorite') {
                        console.log("[loadUserList] Favorites loaded:", $scope.carouselSections['favorite']);
                    } else if (listType === 'watchlater') {
                        console.log("[loadUserList] Watch Later loaded:", $scope.carouselSections['watchlater']);
                    }
                } else {
                    console.error("[loadUserList] Failed to load " + listType + ":", response.data.message);
                }
            })
            .catch(function (error) {
                console.error("[loadUserList] Error loading " + listType + ":", error);
            })
            .finally(function () {
                if (listType === 'favorite') $scope.loadingFavorites = false;
                if (listType === 'watchlater') $scope.loadingWatchLater = false;
            });
    };

    $scope.loadUserHistory = function () {
        $scope.loadingHistory = true;
        AniDexService.getUserHistory()
            .then(function (response) {
                if (response.data.success) {
                    $scope.carouselSections['history'] = response.data.history;
                    console.log("[loadUserHistory] History loaded:", $scope.carouselSections['history']);
                } else {
                    console.error("[loadUserHistory] Failed to load history:", response.data.message);
                }
            })
            .catch(function (error) {
                console.error("[loadUserHistory] Error:", error);
            })
            .finally(function () {
                $scope.loadingHistory = false;
            });
    };

    $scope.removeFromListOnAccountPage = function (animeId, listType) {
        console.log(`[removeFromListOnAccountPage] Removing ${animeId} from ${listType}`);
        AniDexService.removeFromList(animeId, listType)
            .then(function (response) {
                if (response.data.success) {
                    console.log("[removeFromListOnAccountPage] Success:", response.data.message);
                    if (listType === 'favorite' || listType === 'watchlater') {
                        $scope.carouselSections[listType] = $scope.carouselSections[listType].filter(item => item.animeID !== animeId);
                    }
                } else {
                    console.warn("[removeFromListOnAccountPage] Failed:", response.data.message);
                    alert("Could not remove item: " + response.data.message);
                }
            })
            .catch(function (error) {
                console.error("[removeFromListOnAccountPage] Error:", error);
                alert("An error occurred. Please try again.");
            });
    };

    $scope.archiveHistoryItem = function (historyId) {
        console.log(`[archiveHistoryItem] Archiving history item ${historyId}`);
        AniDexService.archiveFromHistory(historyId)
            .then(function (response) {
                if (response.data.success) {
                    console.log("[archiveHistoryItem] Success:", response.data.message);
                    $scope.carouselSections['history'] = $scope.carouselSections['history'].filter(item => item.historyID !== historyId);
                } else {
                    console.warn("[archiveHistoryItem] Failed:", response.data.message);
                    alert("Could not remove item: " + response.data.message);
                }
            })
            .catch(function (error) {
                console.error("[archiveHistoryItem] Error:", error);
                alert("An error occurred. Please try again.");
            });
    };


    // =====================================================================================
    // Admin - Tables
    // =====================================================================================

    $scope.loadingTableAnimes = true;
    $scope.loadingTableRegistrations = true;
    $scope.loadingTableUserLists = true;
    $scope.loadingTableUserHistories = true;
    $scope.loadingTableUserImages = true;

    $scope.getTableAnimes = function () {
        $scope.loadingTableAnimes = true;
        AniDexService.getTableAnimes()
            .then(function (response) {
                $scope.tableAnimesData = response.data.data;
                console.log("Animes:", $scope.tableAnimesData);

                $timeout(function () {
                    $('#animesTable').DataTable({
                        columnControl: ['order', ['orderAsc', 'orderDesc', 'search']]
                    });
                });
            })
            .finally(function () {
                $scope.loadingTableAnimes = false;
            });
    };

    $scope.getTableRegistrations = function () {
        $scope.loadingTableRegistrations = true;

        AniDexService.getTableRegistrations()
            .then(function (response) {
                $scope.tableRegistrationsData = response.data.data;

                $scope.loadingTableRegistrations = false;
                console.log("Registrations:", $scope.getTableRegistrations);

                $timeout(function () {
                    $('#registrationsTable').DataTable({
                        columnControl: ['order', ['orderAsc', 'orderDesc', 'search']],
                        columnDefs: [
                            {
                                targets: [0, 1, 2, 5],
                                className: 'dt-left'
                            },
                            {
                                targets: [8],
                                orderable: false,
                                searchable: false
                            }
                        ]
                    });
                }, 200);
            })
            .catch(function (error) {
                console.error("Error loading table:", error);
                $scope.loadingTableRegistrations = false;
            });
    }

    $scope.getTableUserLists = function () {
        $scope.loadingTableUserLists = true;
        AniDexService.getTableUserLists()
            .then(function (response) {
                $scope.tableUserListsData = response.data.data;
                console.log("Lists:", $scope.tableUserListsData);

                $timeout(function () {
                    $('#listTable').DataTable({
                        columnControl: ['order', ['orderAsc', 'orderDesc', 'search']],
                        columnDefs: [
                            {
                                targets: [0, 1, 4],
                                className: 'dt-left'
                            }
                        ]
                    });
                });
            })
            .finally(function () {
                $scope.loadingTableUserLists = false;
            });
    };


    $scope.getTableUserHistories = function () {
        $scope.loadingTableUserHistories = true;
        AniDexService.getTableUserHistories()
            .then(function (response) {
                $scope.tableUserHistoriesData = response.data.data;
                console.log("Histories:", $scope.tableUserHistoriesData);

                $timeout(function () {
                    $('#historyTable').DataTable({
                        columnControl: ['order', ['orderAsc', 'orderDesc', 'search']],
                        columnDefs: [
                            {
                                targets: [0, 1, 3, 4],
                                className: 'dt-left'
                            }
                        ]
                    });
                });
            })
            .finally(function () {
                $scope.loadingTableUserHistories = false;
            });
    };


    $scope.getTableUserImages = function () {
        $scope.loadingTableUserImages = true;

        AniDexService.getTableUserImages()
            .then(function (response) {

                $scope.tableUserImagesData = response.data.data;
                console.log("Images:", $scope.tableUserImagesData);

                $scope.loadingTableUserImages = false;

                $timeout(function () {
                    $('#imagesTable').DataTable({
                        columnControl: ['order', ['orderAsc', 'orderDesc', 'search']],
                        columnDefs: [
                            {
                                targets: [0, 4],
                                className: 'dt-left'
                            },
                            {
                                targets: [7],
                                orderable: false,
                                searchable: false
                            }
                        ]
                    });
                }, 200);
            })
            .catch(function (error) {
                console.error("Error loading images table:", error);
                $scope.loadingTableUserImages = false;
            });
    };

    // =====================================================================================
    // Admin - Add & Edit Account
    // =====================================================================================

    $scope.showAddAccountModal = false;
    $scope.showEditAccountModal = false;
    $scope.showProfilePicModal = false;

    $scope.addAccountRole = "1";
    $scope.addAccountStatus = "0";
    $scope.addAccountImageId = 1;
    $scope.availableImages = [];

    $scope.editRegistrationID = 0;
    $scope.editUsername = "";
    $scope.editEmail = "";
    $scope.editPassword = "";
    $scope.editAccountRole = "1";
    $scope.editAccountStatus = "0";
    $scope.editAccountImageId = 1;
    $scope.isEditing = false;

    $scope.openAddAccountModal = function () {
        $scope.username = "";
        $scope.email = "";
        $scope.password = "";
        $scope.confirmPassword = "";

        $scope.showPassword = false;
        $scope.showConfirmPassword = false;

        $scope.addAccountRole = "1";
        $scope.addAccountStatus = "0";
        $scope.addAccountImageId = 1;
        $scope.showProfilePicModal = false;

        if ($scope.registerForm) {
            $scope.registerForm.$setPristine();
            $scope.registerForm.$setUntouched();
        }

        AniDexService.getUserImages().then(function (response) {
            if (response.data.success) {
                $scope.availableImages = response.data.images;
            }
        });

        $scope.showAddAccountModal = true;
    };

    $scope.getAddAccountPreview = function () {
        var img = $scope.availableImages.find(i => i.imageID === $scope.addAccountImageId);
        return img ? (img.imagePath + img.imageName) : "/Content/Images/Profiles/default.png";
    };

    $scope.setAddAccountImage = function (id) {
        $scope.addAccountImageId = id;
    };

    $scope.openProfilePicModal = function () {
        $scope.showProfilePicModal = true;
    };

    $scope.closeProfilePicModal = function () {
        $scope.showProfilePicModal = false;
    };

    $scope.selectProfilePic = function (id) {
        $scope.setAddAccountImage(id);
        $scope.closeProfilePicModal();
    };

    $scope.closeAddAccountModal = function () {
        $scope.showAddAccountModal = false;
    };

    $scope.submitAddAccount = function () {
        if (!$scope.isFormValid()) return;

        var userInfo = {
            username: $scope.username,
            email: $scope.email,
            password: $scope.password,
            roleID: parseInt($scope.addAccountRole),
            imageID: $scope.addAccountImageId,
            isArchived: parseInt($scope.addAccountStatus)
        };

        AniDexService.addAccount(userInfo)
            .then(function (response) {
                if (response.data.success) {
                    alert("Account created successfully!");
                    $scope.closeAddAccountModal();
                    $scope.getTableRegistrations();
                } else {
                    alert("Failed: " + response.data.message);
                }
            })
            .catch(function (error) {
                console.error(error);
                alert("An error occurred.");
            });
    };

    $scope.openEditAccountModal = function (user) {
        $scope.isEditing = true;

        $scope.editRegistrationID = user.registrationID;
        $scope.editUsername = user.userName;
        $scope.editEmail = user.email;
        $scope.editPassword = "";
        $scope.editAccountRole = user.roleID.toString();
        $scope.editAccountStatus = user.isArchived.toString();
        $scope.editAccountImageId = user.imageID;

        if ($scope.availableImages.length === 0) {
            AniDexService.getUserImages().then(function (response) {
                if (response.data.success) {
                    $scope.availableImages = response.data.images;
                }
            });
        }

        $scope.showEditAccountModal = true;
    };

    $scope.closeEditAccountModal = function () {
        $scope.showEditAccountModal = false;
        $scope.isEditing = false;
    };

    $scope.getAddAccountPreview = function () {
        var img = $scope.availableImages.find(i => i.imageID === $scope.addAccountImageId);
        return img ? (img.imagePath + img.imageName) : "/Content/Images/Profiles/default.png";
    };

    $scope.getEditAccountPreview = function () {
        var img = $scope.availableImages.find(i => i.imageID === $scope.editAccountImageId);
        return img ? (img.imagePath + img.imageName) : "/Content/Images/Profiles/default.png";
    };

    $scope.selectProfilePic = function (id) {
        if ($scope.isEditing) {
            $scope.editAccountImageId = id;
        } else {
            $scope.addAccountImageId = id;
        }
        $scope.closeProfilePicModal();
    };

    $scope.submitEditAccount = function () {
        if (!$scope.editUsername || !$scope.editEmail) {
            alert("Username and Email are required.");
            return;
        }

        if ($scope.editPassword && !$scope.passwordRegex.test($scope.editPassword)) {
            alert($scope.passwordMessage);
            return;
        }

        var userInfo = {
            registrationID: $scope.editRegistrationID,
            username: $scope.editUsername,
            email: $scope.editEmail,
            password: $scope.editPassword,
            roleID: parseInt($scope.editAccountRole),
            imageID: $scope.editAccountImageId,
            isArchived: parseInt($scope.editAccountStatus)
        };

        AniDexService.updateAccount(userInfo)
            .then(function (response) {
                if (response.data.success) {

                    alert("Account updated successfully!");
                    $scope.closeEditAccountModal();
                    if ($scope.currentUser && $scope.currentUser.userId == $scope.editRegistrationID) {
                        alert("Account updated was current session. Refreshing the page...");
                        window.location.reload();
                    }
                    else {
                        alert("Account updated successfully!");
                        $scope.getTableRegistrations();
                        $scope.checkSessionStatus();
                    }

                } else {
                    alert("Failed: " + response.data.message);
                }
            })
            .catch(function (error) {
                console.error(error);
                alert("An error occurred somewhere.");
            });
    };

    //

    // =====================================================================================
    // Admin - Add Image
    // =====================================================================================
    $scope.showAddImageModal = false;
    $scope.selectedFile = null;
    $scope.addImagePreview = null;
    $scope.imageError = null;
    $scope.imageWarning = null;
    $scope.addImageName = "";

    $scope.openAddImageModal = function () {
        $scope.showAddImageModal = true;
        $scope.resetImageForm();
    };

    $scope.closeAddImageModal = function () {
        $scope.showAddImageModal = false;
        $scope.resetImageForm();
    };

    $scope.resetImageForm = function () {
        $scope.selectedFile = null;
        $scope.addImagePreview = null;
        $scope.imageError = null;
        $scope.imageWarning = null;
        $scope.addImageName = "";
        var fileInput = document.getElementById('fileUploadInput');
        if (fileInput) fileInput.value = '';
    };

    $scope.imageSelected = function (element) {
        $scope.$apply(function () {
            $scope.imageError = null;
            $scope.imageWarning = null;
            $scope.selectedFile = null;
            $scope.addImagePreview = null;

            if (element.files && element.files[0]) {
                var file = element.files[0];

                var nameWithoutExt = file.name.split('.').slice(0, -1).join('.');
                $scope.addImageName = nameWithoutExt;

                if (!file.type.match('image.*')) {
                    $scope.imageError = "Only image files are allowed.";
                    return;
                }

                var reader = new FileReader();
                reader.onload = function (e) {
                    $scope.$apply(function () {
                        var img = new Image();
                        img.src = e.target.result;

                        img.onload = function () {
                            $scope.$apply(function () {
                                $scope.selectedFile = file;
                                $scope.addImagePreview = e.target.result;

                                if (img.width !== img.height) {
                                    $scope.imageWarning = "Image is not square (" + img.width + "x" + img.height + "). It will be automatically cropped to the center.";
                                }
                            });
                        };
                    });
                };
                reader.readAsDataURL(file);
            }
        });
    };

    $scope.submitAddImage = function () {
        if (!$scope.selectedFile) return;

        AniDexService.addUserImage($scope.selectedFile, $scope.addImageName)
            .then(function (response) {
                if (response.data.success) {
                    alert(response.data.message);
                    $scope.closeAddImageModal();
                    $scope.getTableUserImages();
                } else {
                    alert("Upload failed: " + response.data.message);
                }
            })
            .catch(function (error) {
                console.error("Upload error:", error);
                alert("An error occurred during upload.");
            });
    };

    $scope.toggleImageArchive = function (image) {
        var isArchiving = (image.isArchived == 0);
        var confirmMessage = isArchiving
            ? "Are you sure you want to ARCHIVE this? Any users currently using it will be reset to default."
            : "Are you sure you want to UNARCHIVE this image?";

        if (!confirm(confirmMessage)) {
            return;
        }

        AniDexService.toggleImageArchive(image.imageID)
            .then(function (response) {
                if (response.data.success) {
                    alert(response.data.message);
                    $scope.getTableUserImages(); 
                } else {
                    alert("Failed: " + response.data.message);
                }
            })
            .catch(function (error) {
                console.error(error);
                alert("An error occurred.");
            });
    };

    // =====================================================================================
    // Admin - Charts
    // =====================================================================================

    // --- 1. Genre Chart ---
    $scope.genreLabels = [];
    $scope.genreData = [];
    $scope.loadingGenreChart = true;
    $scope.noDataGenreChart = false;

    const GENRE_COLOR_MAP = {
        'Action': '#FF4500', 'Adventure': '#FFA500', 'Cars': '#808080', 'Comedy': '#FFD700',
        'Dementia': '#4B0082', 'Demons': '#8B0000', 'Drama': '#00008B', 'Ecchi': '#FF69B4',
        'Fantasy': '#DA70D6', 'Game': '#008000', 'Harem': '#FF1493', 'Historical': '#8B4513',
        'Horror': '#000000', 'Isekai': '#00BFFF', 'Josei': '#D8BFD8', 'Kids': '#ADD8E6',
        'Magic': '#9370DB', 'Martial Arts': '#A52A2A', 'Mecha': '#708090', 'Military': '#556B2F',
        'Music': '#FF00FF', 'Mystery': '#483D8B', 'Parody': '#ADFF2F', 'Police': '#0000CD',
        'Psychological': '#2F4F4F', 'Romance': '#FFC0CB', 'Samurai': '#B22222', 'School': '#F0E68C',
        'Sci-Fi': '#00CED1', 'Seinen': '#778899', 'Shoujo': '#FFB6C1', 'Shoujo Ai': '#FFB6C1',
        'Shounen': '#FF4500', 'Shounen Ai': '#FA8072', 'Slice of Life': '#98FB98', 'Space': '#191970',
        'Sports': '#FF8C00', 'Super Power': '#DC143C', 'Supernatural': '#9932CC', 'Thriller': '#2F2F2F',
        'Vampire': '#800000'
    };

    $scope.setGenreColors = function () {
        if ($scope.genreLabels) {
            var colors = $scope.genreLabels.map(function (label) {
                return GENRE_COLOR_MAP[label] || '#CCCCCC';
            });

            $scope.genreDatasetOverride = [{
                backgroundColor: colors,
                hoverBackgroundColor: colors,
                borderColor: '#ffffff',
                borderWidth: 1
            }];
        }
    };

    $scope.loadGenreChart = function () {
        $scope.loadingGenreChart = true;
        $scope.noDataGenreChart = false;
        AniDexService.getGenreChartData()
            .then(function (response) {
                if (response.data.success) {
                    if (response.data.labels && response.data.labels.length > 0) {
                        $scope.genreLabels = response.data.labels;
                        $scope.genreData = [response.data.data];
                        $scope.setGenreColors();
                        $scope.noDataGenreChart = false;
                    } else {
                        $scope.noDataGenreChart = true;
                    }
                }
            })
            .catch(function (error) {
                console.error("[loadGenreChart]", error);
                $scope.noDataGenreChart = true;
            })
            .finally(function () {
                $scope.loadingGenreChart = false;
            });
    };

    // --- 2. Monthly Activity Chart ---
    $scope.chartMonthlyLabels = [];
    $scope.chartMonthlySeries = ['Total Watched'];
    $scope.chartMonthlyData = [];
    $scope.loadingActivityChart = true;
    $scope.noDataActivityChart = false;

    $scope.loadMonthlyActivityChart = function () {
        $scope.loadingActivityChart = true;
        $scope.noDataActivityChart = false;
        AniDexService.getMonthlyWatchActivity()
            .then(function (response) {
                if (response.data.success) {
                    var total = 0;
                    if (response.data.data) total = response.data.data.reduce((a, b) => a + b, 0);

                    if (total > 0) {
                        $scope.chartMonthlyLabels = response.data.labels;
                        $scope.chartMonthlyData = [response.data.data];
                        $scope.noDataActivityChart = false;
                    } else {
                        $scope.noDataActivityChart = true;
                    }
                }
            })
            .catch(function (error) {
                console.error("[loadMonthlyActivityChart] Error:", error);
                $scope.noDataActivityChart = true;
            })
            .finally(function () {
                $scope.loadingActivityChart = false;
            });
    };

    // --- 3. New Users Chart ---
    $scope.regLabels = [];
    $scope.regSeries = ['New Users'];
    $scope.regData = [];
    $scope.loadingRegChart = true;
    $scope.noDataRegChart = false;

    $scope.loadRegistrationChart = function () {
        $scope.loadingRegChart = true;
        $scope.noDataRegChart = false;
        AniDexService.getMonthlyRegistrations()
            .then(function (response) {
                if (response.data.success) {
                    var total = 0;
                    if (response.data.data) total = response.data.data.reduce((a, b) => a + b, 0);

                    if (total > 0) {
                        $scope.regLabels = response.data.labels;
                        $scope.regData = [response.data.data];
                        $scope.noDataRegChart = false;
                    } else {
                        $scope.noDataRegChart = true;
                    }
                }
            })
            .catch(function (error) {
                console.error("[loadRegistrationChart] Error:", error);
                $scope.noDataRegChart = true;
            })
            .finally(function () {
                $scope.loadingRegChart = false;
            });
    };

    // --- 4. Content Safety Chart ---
    $scope.safetyLabels = ["SFW", "18+"];
    $scope.safetyData = [0, 0];
    $scope.safetyColors = ['#198754', '#dc3545'];
    $scope.loadingSafetyChart = true;
    $scope.noDataSafetyChart = false;

    $scope.loadSafetyChart = function () {
        $scope.loadingSafetyChart = true;
        $scope.noDataSafetyChart = false;
        AniDexService.getAnimeSafetyDistribution()
            .then(function (response) {
                if (response.data.success) {
                    var total = 0;
                    if (response.data.data) total = response.data.data.reduce((a, b) => a + b, 0);

                    if (total > 0) {
                        $scope.safetyLabels = response.data.labels;
                        $scope.safetyData = response.data.data;
                        $scope.noDataSafetyChart = false;
                    } else {
                        $scope.noDataSafetyChart = true;
                    }
                }
            })
            .catch(function (error) {
                console.error("[loadSafetyChart] Error:", error);
                $scope.noDataSafetyChart = true;
            })
            .finally(function () {
                $scope.loadingSafetyChart = false;
            });
    };

    // --- 5. Top Anime Chart ---
    $scope.topAnimeLabels = [];
    $scope.topAnimeData = [];
    $scope.loadingTopAnime = true;
    $scope.noDataTopAnime = false;

    $scope.loadTopAnimeChart = function () {
        $scope.loadingTopAnime = true;
        $scope.noDataTopAnime = false;
        AniDexService.getTopAnimeThisMonth()
            .then(function (response) {
                if (response.data.success) {
                    if (response.data.labels && response.data.labels.length > 0) {
                        $scope.topAnimeLabels = response.data.labels;
                        $scope.topAnimeData = response.data.data;
                        $scope.noDataTopAnime = false;
                    } else {
                        $scope.noDataTopAnime = true;
                    }
                }
            })
            .catch(function (error) {
                console.error("[loadTopAnimeChart] Error:", error);
                $scope.noDataTopAnime = true;
            })
            .finally(function () {
                $scope.loadingTopAnime = false;
            });
    };

    // --- 6. Top Favorites Chart ---
    $scope.mostFaveLabels = [];
    $scope.mostFaveData = [];
    $scope.loadingFaveChart = true;
    $scope.noDataFaveChart = false;

    $scope.loadMostFavoriteChart = function () {
        $scope.loadingFaveChart = true;
        $scope.noDataFaveChart = false;
        AniDexService.getMostFavoriteAnime()
            .then(function (response) {
                if (response.data.success) {
                    if (response.data.labels && response.data.labels.length > 0) {
                        $scope.mostFaveLabels = response.data.labels;
                        $scope.mostFaveData = response.data.data;
                        $scope.noDataFaveChart = false;
                    } else {
                        $scope.noDataFaveChart = true;
                    }
                }
            })
            .catch(function (error) {
                console.error("[loadMostFavoriteChart] Error:", error);
                $scope.noDataFaveChart = true;
            })
            .finally(function () {
                $scope.loadingFaveChart = false;
            });
    };


    $scope.currentMonthName = new Date().toLocaleString('default', { month: 'long' })
    $scope.currentYear = new Date().getFullYear();


    $scope.gatherAdmin = function () {
        $scope.getTableAnimes();
        $scope.getTableRegistrations();
        $scope.getTableUserLists();
        $scope.getTableUserHistories();
        $scope.getTableUserImages();

        $scope.loadGenreChart();
        $scope.loadMonthlyActivityChart();
        $scope.loadRegistrationChart();
        $scope.loadSafetyChart();
        $scope.loadTopAnimeChart();
        $scope.loadMostFavoriteChart();
    }

    // =====================================================================================
    // PDF Report Generation
    // =====================================================================================
    $scope.isReportLoading = function () {
        return $scope.loadingActivityChart ||
            $scope.loadingRegChart ||
            $scope.loadingGenreChart ||
            $scope.loadingSafetyChart ||
            $scope.loadingTopAnime ||
            $scope.loadingFaveChart ||
            $scope.loadingTableAnimes ||
            $scope.loadingTableRegistrations ||
            $scope.loadingTableUserLists ||
            $scope.loadingTableUserHistories;
    };

    $scope.generateReport = function () {
        const safeGet = (dataArray, index) => (dataArray && dataArray[index]) ? dataArray[index] : 0;
        const currentDate = new Date().toLocaleString();

        function buildChartTable(headers, labels, data, showZeros = false) {
            var body = [];
            body.push(headers.map(h => ({ text: h, style: 'tableHeader' })));

            var hasData = false;

            if (labels && data) {
                var safeData = Array.isArray(data[0]) ? data[0] : data;

                for (var i = 0; i < labels.length; i++) {
                    var val = safeData[i] || 0;

                    if (val > 0 || showZeros) {
                        body.push([
                            { text: labels[i], style: 'tableCell' },
                            { text: val, style: 'tableCell', alignment: 'right' }
                        ]);
                        hasData = true;
                    }
                }
            }

            if (!hasData) {
                body.push([
                    { text: 'No activity recorded', colSpan: 2, alignment: 'center', style: 'tableCell', italics: true },
                    {}
                ]);
            }

            return {
                table: {
                    headerRows: 1,
                    widths: ['*', 'auto'],
                    body: body
                },
                layout: 'lightHorizontalLines',
                margin: [0, 5, 0, 15]
            };
        }

        function getSplitGenreData() {
            var activeGenres = [];
            var rawData = Array.isArray($scope.genreData[0]) ? $scope.genreData[0] : $scope.genreData;

            if ($scope.genreLabels && rawData) {
                $scope.genreLabels.forEach((label, index) => {
                    if (rawData[index] > 0) {
                        activeGenres.push({ label: label, value: rawData[index] });
                    }
                });
            }

            var mid = Math.ceil(activeGenres.length / 2);
            var left = activeGenres.slice(0, mid);
            var right = activeGenres.slice(mid);

            return {
                left: { labels: left.map(g => g.label), data: left.map(g => g.value) },
                right: { labels: right.map(g => g.label), data: right.map(g => g.value) }
            };
        }

        var splitGenres = getSplitGenreData();

        var docDefinition = {
            pageSize: 'A4',
            pageMargins: [40, 60, 40, 60],

            header: {
                margin: [40, 20, 40, 0],
                columns: [
                    { text: 'AniDex Admin Report', style: 'headerTitle' },
                    { text: currentDate, alignment: 'right', style: 'headerSub' }
                ]
            },

            content: [
                { text: 'System Summary', style: 'sectionHeader' },
                {
                    table: {
                        widths: ['*', '*', '*', '*'],
                        body: [[
                            { text: 'Total Animes', style: 'cardLabel' },
                            { text: 'Total Users', style: 'cardLabel' },
                            { text: 'Total Lists', style: 'cardLabel' },
                            { text: 'Total History', style: 'cardLabel' }
                        ], [
                            { text: $scope.tableAnimesData ? $scope.tableAnimesData.length : 0, style: 'cardValue' },
                            { text: $scope.tableRegistrationsData ? $scope.tableRegistrationsData.length : 0, style: 'cardValue' },
                            { text: $scope.tableUserListsData ? $scope.tableUserListsData.length : 0, style: 'cardValue' },
                            { text: $scope.tableUserHistoriesData ? $scope.tableUserHistoriesData.length : 0, style: 'cardValue' }
                        ]]
                    },
                    layout: 'noBorders',
                    margin: [0, 0, 0, 20]
                },

                { text: `Activity Overview (${$scope.currentYear})`, style: 'sectionHeader' },
                {
                    columns: [
                        {
                            stack: [
                                { text: 'Monthly Watch Activity', style: 'subHeader' },
                                buildChartTable(['Month', 'Views'], $scope.chartMonthlyLabels, $scope.chartMonthlyData)
                            ]
                        },
                        {
                            stack: [
                                { text: 'New Registrations', style: 'subHeader' },
                                buildChartTable(['Month', 'New Users'], $scope.regLabels, $scope.regData)
                            ],
                            margin: [20, 0, 0, 0]
                        }
                    ]
                },

                { text: `Content Analysis (${$scope.currentMonthName})`, style: 'sectionHeader', margin: [0, 15, 0, 5] },

                { text: 'Genre Distribution', style: 'subHeader' },
                {
                    columns: [
                        buildChartTable(['Genre', 'Count'], splitGenres.left.labels, splitGenres.left.data),

                        (splitGenres.right.labels.length > 0 ?
                            buildChartTable(['Genre', 'Count'], splitGenres.right.labels, splitGenres.right.data) :
                            {}
                        )
                    ],
                    columnGap: 20
                },

                { text: 'Safety Rating', style: 'subHeader', margin: [0, 15, 0, 0] },
                buildChartTable(['Rating', 'Count'], $scope.safetyLabels, $scope.safetyData, true),

                { text: `Rankings (${$scope.currentMonthName})`, style: 'sectionHeader', pageBreak: 'before' },
                {
                    columns: [
                        {
                            stack: [
                                { text: 'Top Animes by Viewers', style: 'subHeader' },
                                buildChartTable(['Anime Title', 'Views'], $scope.topAnimeLabels, $scope.topAnimeData)
                            ]
                        },
                        {
                            stack: [
                                { text: 'Most Favorited', style: 'subHeader' },
                                buildChartTable(['Anime Title', 'Favorites'], $scope.mostFaveLabels, $scope.mostFaveData)
                            ],
                            margin: [20, 0, 0, 0]
                        }
                    ]
                }
            ],

            styles: {
                headerTitle: { fontSize: 18, bold: true, color: '#2c3e50' },
                headerSub: { fontSize: 10, italics: true, color: '#7f8c8d', margin: [0, 5, 0, 0] },
                sectionHeader: { fontSize: 14, bold: true, color: '#0d6efd', margin: [0, 10, 0, 10], decoration: 'underline' },
                subHeader: { fontSize: 11, bold: true, margin: [0, 5, 0, 5], color: '#495057' },
                tableHeader: { bold: true, fontSize: 10, color: 'black', fillColor: '#f8f9fa' },
                tableCell: { fontSize: 9, color: '#212529' },
                cardLabel: { fontSize: 9, bold: true, color: '#6c757d', alignment: 'center' },
                cardValue: { fontSize: 16, bold: true, color: '#198754', alignment: 'center', margin: [0, 5, 0, 10] }
            },

            footer: function (currentPage, pageCount) {
                return {
                    margin: [40, 10, 40, 0],
                    columns: [
                        {
                            text: 'AniDex © ' + $scope.currentYear + ' NzhRmr',
                            alignment: 'left',
                            fontSize: 8,
                            color: '#7f8c8d'
                        },
                        {
                            text: 'Page ' + currentPage.toString() + ' of ' + pageCount,
                            alignment: 'right',
                            fontSize: 8,
                            color: '#7f8c8d'
                        }
                    ]
                };
            },
        };

        pdfMake.createPdf(docDefinition).open();
    };
    
    //=== end ===
});