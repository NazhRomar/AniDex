using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace AniDex.Models
{
    public class tblAnimesModel
    {
        public string animeID { get; set; }
        public string animeTitle { get; set; }
        public string animeAltTitle { get; set; }
        public string animeGenre { get; set; }
        public string animePoster { get; set; }
        public string animeIs18Plus { get; set; }
        public DateTime createdAt { get; set; }
        public DateTime updatedAt { get; set; }
        public DateTime lastCheckedAt { get; set; }
    }
}