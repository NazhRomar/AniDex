using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace AniDex.Models
{
    public class tblUserListsModel
    {
        public int listID { get; set; }
        public int registrationID { get; set; }
        public string animeID { get; set; }
        public string listType { get; set; }
        public int isArchived { get; set; }
        public DateTime createdAt { get; set; }
        public DateTime updatedAt { get; set; }
    }
}