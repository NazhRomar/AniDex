using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace AniDex.Models
{
    public class tblUserImagesModel
    {
        public int imageID { get; set; }
        public string imagePath { get; set; }      
        public string imageName { get; set; }
        public int isArchived { get; set; }
        public DateTime createdAt { get; set; }  
        public DateTime updatedAt { get; set; }
    }
}