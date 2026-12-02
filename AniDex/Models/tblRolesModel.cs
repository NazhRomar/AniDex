using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace AniDex.Models
{
    public class tblRolesModel
    {
        public int roleID { get; set; }
        public string roleName { get; set; }
        public DateTime createdAt { get; set; }
        public DateTime updatedAt { get; set; }
    }
}