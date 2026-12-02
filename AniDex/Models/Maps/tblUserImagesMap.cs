using System;
using System.Collections.Generic;
using System.Data.Entity.ModelConfiguration;
using System.Linq;
using System.Web;

namespace AniDex.Models.Maps
{
    public class tblUserImagesMap : EntityTypeConfiguration<tblUserImagesModel>
    {
        public tblUserImagesMap()
        {
            HasKey(i => i.imageID); //primary key
            ToTable("tbl_user_images");
        }
    }
}