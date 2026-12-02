using AniDex.Models.Maps;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace AniDex.Models.Context
{
    public class AniDexContext : DbContext
    {
        static AniDexContext()
        {
            Database.SetInitializer<AniDexContext>(null);
        }
        
        public AniDexContext() : base("Name=db_anidex") { } 

        public virtual DbSet<tblRegistrationsModel> tbl_registrations { get; set; }
        public virtual DbSet<tblUserImagesModel> tbl_user_images { get; set; }
        public virtual DbSet<tblUserListsModel> tbl_user_lists { get; set; }
        public virtual DbSet<tblUserHistoriesModel> tbl_user_histories { get; set; }
        public virtual DbSet<tblAnimesModel> tbl_animes { get; set; }
        public virtual DbSet<tblRolesModel> tbl_roles { get; set; }

        protected override void OnModelCreating(DbModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            modelBuilder.Configurations.Add(new tblRegistrationsMap());
            modelBuilder.Configurations.Add(new tblUserImagesMap());
            modelBuilder.Configurations.Add(new tblUserListsMap());
            modelBuilder.Configurations.Add(new tblUserHistoriesMap());
            modelBuilder.Configurations.Add(new tblAnimesMap());
            modelBuilder.Configurations.Add(new tblRolesMap());
        }
    }
}