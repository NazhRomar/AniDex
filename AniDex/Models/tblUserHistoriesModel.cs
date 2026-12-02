using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace AniDex.Models
{
    public class tblUserHistoriesModel
    {
        public int historyID { get; set; }
        public int registrationID { get; set; }
        public string animeID { get; set; }
        public int episodeID { get; set; }
        public int isArchived { get; set; }
        public DateTime watchedAt { get; set; }
    }
}