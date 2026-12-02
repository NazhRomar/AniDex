using System;
using System.Collections.Generic;
using System.Data.Entity.ModelConfiguration;
using System.Linq;
using System.Web;

namespace AniDex.Models.Maps
{
    public class tblUserHistoriesMap : EntityTypeConfiguration<tblUserHistoriesModel>
    {
        public tblUserHistoriesMap()
        {
            HasKey(i => i.historyID);
            ToTable("tbl_user_histories");
        }
    }
}