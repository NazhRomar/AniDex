using System;
using System.Collections.Generic;
using System.Data.Entity.ModelConfiguration;
using System.Linq;
using System.Web;

namespace AniDex.Models.Maps
{
    public class tblAnimesMap : EntityTypeConfiguration<tblAnimesModel>
    {
        public tblAnimesMap()
        {
            HasKey(i => i.animeID);
            ToTable("tbl_animes");
        }
    }
}