using System;
using System.Collections.Generic;
using System.Data.Entity.ModelConfiguration;
using System.Linq;
using System.Web;

namespace AniDex.Models.Maps
{
    public class tblUserListsMap : EntityTypeConfiguration<tblUserListsModel>
    {
        public tblUserListsMap()
        {
            HasKey(i => i.listID);
            ToTable("tbl_user_lists");
        }
    }
}