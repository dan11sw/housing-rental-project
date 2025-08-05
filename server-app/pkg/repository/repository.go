package repository

import (
	"database/sql"
	adminModel "main-server/pkg/model/admin"
	apartmentModel "main-server/pkg/model/apartment"
	companyModel "main-server/pkg/model/company"
	emailModel "main-server/pkg/model/email"
	excelModel "main-server/pkg/model/excel"
	objectModel "main-server/pkg/model/object"
	projectModel "main-server/pkg/model/project"
	rbacModel "main-server/pkg/model/rbac"
	resourceModel "main-server/pkg/model/resource"
	"main-server/pkg/model/user"
	userModel "main-server/pkg/model/user"
	workerModel "main-server/pkg/model/worker"
	infoModel "main-server/pkg/module/excel_analysis/model"

	"github.com/casbin/casbin/v2"
	"github.com/gin-gonic/gin"
	"github.com/jmoiron/sqlx"
	"golang.org/x/oauth2"
)

type Authorization interface {
	CreateUser(user userModel.UserSignUpModel) (userModel.UserAuthDataModel, error)
	UploadProfileImage(c *gin.Context, filepath string) (bool, error)
	LoginUser(user userModel.UserSignInModel) (userModel.UserAuthDataModel, error)
	LoginUserOAuth2(code string) (userModel.UserAuthDataModel, error)
	CreateUserOAuth2(user userModel.UserRegisterOAuth2Model, token *oauth2.Token) (userModel.UserAuthDataModel, error)
	Refresh(data userModel.TokenLogoutDataModel, refreshToken string, token userModel.TokenOutputParse) (userModel.UserAuthDataModel, error)
	Logout(tokens userModel.TokenLogoutDataModel) (bool, error)
	Activate(link string) (bool, error)
	GetUser(column, value string) (userModel.UserModel, error)
	GetRole(column, value string) (rbacModel.RoleModel, error)
	RecoveryPassword(email string) (bool, error)
	ResetPassword(data userModel.ResetPasswordModel, token userModel.ResetTokenOutputParse) (bool, error)
}

type Role interface {
	HasRole(usersId, domainsId int, roleValue string) (bool, error)
	HasRoleWithSubject(userId, domainId int, roleValue, subjectId string) (bool, error)

	// CRUD
	Get(column string, value interface{}, check bool) (*rbacModel.RoleModel, error)
}

type Domain interface {

	// CRUD
	Get(column string, value interface{}, check bool) (*rbacModel.DomainModel, error)
}

type User interface {
	GetProfile(c *gin.Context) (userModel.UserProfileModel, error)
	UpdateProfile(c *gin.Context, data userModel.UserProfileUpdateDataModel) (userModel.UserDataDbModel, error)
	UpdateProfileImage(userIdentity *userModel.UserIdentityModel, resource *resourceModel.ImageModel) (*resourceModel.ImageModel, error)
	GetUserCompany(userIdentity *userModel.UserIdentityModel) (companyModel.CompanyInfoModelEx, error)
	AccessCheck(userId, domainId int, value rbacModel.RoleValueModel) (bool, error)
	GetAllRoles(user userModel.UserIdentityModel) (*userModel.UserRoleModel, error)
	GetProjects(data projectModel.ProjectCountModel) (projectModel.ProjectAnyCountModel, error)
	GetProject(data projectModel.ProjectUuidModel) (projectModel.ProjectLowInfoModel, error)
	GetObject(data objectModel.ObjectUuidModel) (objectModel.EntityModel, error)
	GetApartment(data apartmentModel.ApartmentUuidModel) (apartmentModel.ApartmentModel, error)
	GetBuilders(data companyModel.CompanyCountModel) (companyModel.CompanyAnyCountModel, error)
	GetBuilder(data companyModel.CompanyUuidModel) (companyModel.CompanyGetResponse, error)

	// CRUD
	Get(column string, value interface{}, check bool) (*userModel.UserModel, error)
	GetCompany(column string, value interface{}, check bool) (*companyModel.CompanyDbModel, error)
	GetShortBuilders() ([]companyModel.CompanyShortModel, error)
	GetSubjectFilter(data userModel.MapFilterModel) (userModel.MapFilterGetResponse, error)
}

type Admin interface {
	GetAllUsers(c *gin.Context) (adminModel.UsersResponseModel, error)
	CreateCompany(userIdentity *userModel.UserIdentityModel, data adminModel.CompanyModel) (adminModel.CompanyModel, error)
	AddUserAccess(user *userModel.UserIdentityModel, data adminModel.SystemPermissionModel) (bool, error)
}

type AuthType interface {

	// CRUD
	Get(column string, value interface{}, check bool) (*userModel.AuthTypeModel, error)
}

type Project interface {
	CreateProject(userIdentity *user.UserIdentityModel, data projectModel.ProjectCreateModel) (projectModel.ProjectCreateModel, error)
	DeleteProject(userIdentity *user.UserIdentityModel, data projectModel.ProjectDeleteModel) (projectModel.ProjectDeleteModel, error)
	ProjectUpdate(user userModel.UserIdentityModel, data projectModel.ProjectUpdateModel) (projectModel.ProjectUpdateModel, error)
	ProjectUpdateImage(userId, domainId int, data projectModel.ProjectImgModel) (projectModel.ProjectImgModel, error)
	GetProject(userId, domainId int, data projectModel.ProjectUuidModel) (projectModel.ProjectLowInfoModel, error)
	GetProjects(userId, domainId int, data projectModel.ProjectCountModel) (projectModel.ProjectAnyCountModel, error)

	// Objects
	CreateObject(userIdentity *user.UserIdentityModel, data objectModel.ObjectCreateModel) (objectModel.ObjectCreateModel, error)
	DeleteObject(userIdentity *user.UserIdentityModel, data objectModel.ObjectDeleteModel) (objectModel.ObjectDeleteModel, error)
	EditObject(userIdentity *user.UserIdentityModel, data objectModel.ObjectUpdateModel) (objectModel.ObjectUpdateModel, error)
	AddImageObject(userIdentity *user.UserIdentityModel, data objectModel.ObjectImgModel) (objectModel.ObjectImgModel, error)
	DeleteImageObject(userIdentity *user.UserIdentityModel, data objectModel.ObjectImgUuidModel) (objectModel.ObjectImgUuidModel, error)

	// Apartments
	CreateApartment(userIdentity *user.UserIdentityModel, data apartmentModel.ApartmentCreateModel) (apartmentModel.ApartmentCreateModel, error)
	UpdateApartment(userIdentity *user.UserIdentityModel, data apartmentModel.ApartmentUpdateModel) (apartmentModel.ApartmentUpdateModel, error)
	DeleteApartment(userIdentity *user.UserIdentityModel, data apartmentModel.ApartmentDeleteModel) (apartmentModel.ApartmentDeleteModel, error)
	AddImageApartment(userIdentity *user.UserIdentityModel, data apartmentModel.ApartmentImgModel) (apartmentModel.ApartmentImgModel, error)
	DeleteImageApartment(userIdentity *user.UserIdentityModel, data apartmentModel.ApartmentImgUuidModel) (apartmentModel.ApartmentImgUuidModel, error)

	// CRUD
	GetByWorker(id int, check bool) ([]projectModel.ProjectDbModel, error)
	Get(column string, value interface{}, check bool) (*projectModel.ProjectDbModel, error)
	Delete(column string, value interface{}, tx *sql.Tx) (bool, error)
}

type Entity interface {
	Get(column string, value interface{}, check bool) (*objectModel.EntityModel, error)
	GetAll(column string, value interface{}, check bool) ([]objectModel.EntityModel, error)
	GetImagesAll(column string, value interface{}, check bool) ([]objectModel.EntityImageModel, error)
	GetImage(column string, value interface{}, check bool) (*objectModel.EntityImageModel, error)
	Delete(column string, value interface{}, tx *sql.Tx) (bool, error)
	DeleteImage(column string, value interface{}, tx *sql.Tx) (bool, error)
}

type Apartment interface {
	Get(column string, value interface{}, check bool) (*apartmentModel.ApartmentModel, error)
	GetAll(column string, value interface{}, check bool) ([]apartmentModel.ApartmentModel, error)
	GetImagesAll(column string, value interface{}, check bool) ([]apartmentModel.ApartmentImageModel, error)
	Delete(column string, value interface{}, tx *sql.Tx) (bool, error)
	DeleteImage(column string, value interface{}, tx *sql.Tx) (bool, error)
}

type Company interface {
	GetManagers(userId, domainId int, data companyModel.ManagerCountModel) (companyModel.ManagerAnyCountModel, error)
	GetManager(user userModel.UserIdentityModel, data companyModel.ManagerUuidModel) (companyModel.ManagerCompanyModel, error)
	CompanyUpdateImage(user userModel.UserIdentityModel, data companyModel.CompanyImageModel) (companyModel.CompanyImageModel, error)
	CompanyUpdate(user userModel.UserIdentityModel, data companyModel.CompanyUpdateModel) (companyModel.CompanyUpdateModel, error)

	// CRUD
	Get(column string, value interface{}, check bool) (*companyModel.CompanyDbModel, error)
	GetAll(data *companyModel.CompanyLimitModel) (companyModel.CompanyListModel, error)
	GetByWorker(id int, check bool) ([]companyModel.CompanyDbModel, error)
}

type Wrapper interface {

	// CRUD
	Get(table, column string, value interface{}, check bool) (*interface{}, error)
}

type ServiceMain interface {
	SendEmail(*userModel.UserIdentityModel, *emailModel.MessageInputModel) (bool, error)
}

type ExcelAnalysis interface {
	GetHeaderInfoDocument(document excelModel.DocumentIdModel) (infoModel.HeaderInfoModel, error)
}

/* Интерфейс репозитория для таблицы ac_objects */
type Object interface {
	AddResource(resource *rbacModel.ResourceModel, tx *sql.Tx) (*rbacModel.ObjectDbModel, error)

	// CRUD
	Get(column string, value interface{}, check bool) (*rbacModel.ObjectDbModel, error)
}

/* Интерфейс репозитория для таблицы ac_types_objects */
type TypeObject interface {

	// CRUD
	Get(column string, value interface{}, check bool) (*rbacModel.TypeObjectDbModel, error)
}

type Worker interface {

	// CRUD
	Get(column string, value interface{}, check bool) (*workerModel.WorkerModel, error)
}

type Repository struct {
	Authorization
	Role
	Domain
	User
	Admin
	AuthType
	Project
	Entity
	Apartment
	Company
	Wrapper
	ServiceMain
	ExcelAnalysis
	Object
	TypeObject
	Worker
}

/* Создание нового экземпляра глобального репозитория */
func NewRepository(db *sqlx.DB, enforcer *casbin.Enforcer) *Repository {
	wrapper := NewWrapperPostgres(db)
	domain := NewDomainPostgres(db)
	acTypeObject := NewTypeObjectPostgres(db)
	object := NewObjectPostgres(db, acTypeObject)
	role := NewRolePostgres(db, enforcer)
	user := NewUserPostgres(db, enforcer, domain, role)
	admin := NewAdminPostgres(db, enforcer, domain, role, user)
	company := NewCompanyPostgres(db, enforcer, role, user, wrapper)
	entity := NewEntityPostgres(db)
	apartment := NewApartmentPostgres(db)
	project := NewProjectPostgres(db, enforcer, role, user, object, company, entity, apartment)
	serviceMain := NewServiceMainRepository(db, enforcer, user)
	worker := NewWorkerPostgres(db, company)

	return &Repository{
		Authorization: NewAuthPostgres(db, enforcer, *user),
		Role:          role,
		Domain:        domain,
		User:          user,
		Admin:         admin,
		AuthType:      NewAuthTypePostgres(db),
		Project:       project,
		Company:       company,
		Wrapper:       wrapper,
		ServiceMain:   serviceMain,
		ExcelAnalysis: NewExcelAnalysis(),
		Object:        object,
		TypeObject:    acTypeObject,
		Worker:        worker,
		Entity:        entity,
		Apartment:     apartment,
	}
}
