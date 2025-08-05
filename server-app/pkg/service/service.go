package service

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
	infoModel "main-server/pkg/module/excel_analysis/model"
	repository "main-server/pkg/repository"

	"github.com/gin-gonic/gin"
)

type Authorization interface {
	CreateUser(user userModel.UserSignUpModel) (userModel.UserAuthDataModel, error)
	UploadProfileImage(c *gin.Context, filepath string) (bool, error)
	LoginUser(user userModel.UserSignInModel) (userModel.UserAuthDataModel, error)
	LoginUserOAuth2(code string) (userModel.UserAuthDataModel, error)
	Refresh(data userModel.TokenLogoutDataModel, refreshToken string) (userModel.UserAuthDataModel, error)
	Logout(tokens userModel.TokenLogoutDataModel) (bool, error)
	Activate(link string) (bool, error)
	RecoveryPassword(email string) (bool, error)
	ResetPassword(data userModel.ResetPasswordModel) (bool, error)
}

type Token interface {
	ParseToken(token, signingKey string) (userModel.TokenOutputParse, error)
	ParseTokenWithoutValid(token, signingKey string) (userModel.TokenOutputParse, error)
	ParseResetToken(pToken, signingKey string) (userModel.ResetTokenOutputParse, error)
}

type AuthType interface {

	// CRUD
	Get(column string, value interface{}, check bool) (*userModel.AuthTypeModel, error)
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
	GetShortBuilders() ([]companyModel.CompanyShortModel, error)
	GetSubjectFilter(data userModel.MapFilterModel) (userModel.MapFilterGetResponse, error)
}

type Admin interface {
	GetAllUsers(c *gin.Context) (adminModel.UsersResponseModel, error)
	CreateCompany(userIdentity *userModel.UserIdentityModel, data adminModel.CompanyModel) (adminModel.CompanyModel, error)
	AddUserAccess(user *userModel.UserIdentityModel, data adminModel.SystemPermissionModel) (bool, error)
}

type Domain interface {

	// CRUD
	Get(column string, value interface{}, check bool) (*rbacModel.DomainModel, error)
}

type Role interface {
	HasRole(usersId, domainsId int, roleValue string) (bool, error)
	HasRoleWithSubject(userId, domainId int, roleValue, subjectId string) (bool, error)

	// CRUD
	Get(column string, value interface{}, check bool) (*rbacModel.RoleModel, error)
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
}

type Company interface {
	GetManagers(userId, domainId int, data companyModel.ManagerCountModel) (companyModel.ManagerAnyCountModel, error)
	GetManager(user userModel.UserIdentityModel, data companyModel.ManagerUuidModel) (companyModel.ManagerCompanyModel, error)
	CompanyUpdateImage(user userModel.UserIdentityModel, data companyModel.CompanyImageModel) (companyModel.CompanyImageModel, error)
	CompanyUpdate(user userModel.UserIdentityModel, data companyModel.CompanyUpdateModel) (companyModel.CompanyUpdateModel, error)
	GetAll(data *companyModel.CompanyLimitModel) (companyModel.CompanyListModel, error)
}

type ServiceMain interface {
	SendEmail(user *userModel.UserIdentityModel, body *emailModel.MessageInputModel) (bool, error)
}

type ExcelAnalysis interface {
	GetHeaderInfoDocument(document excelModel.DocumentIdModel) (infoModel.HeaderInfoModel, error)
}

type Object interface {
	AddResource(resource *rbacModel.ResourceModel, tx *sql.Tx) (*rbacModel.ObjectDbModel, error)

	// CRUD
	Get(column string, value interface{}, check bool) (*rbacModel.ObjectDbModel, error)
}

type Service struct {
	Authorization
	Token
	User
	Admin
	Domain
	Role
	Project
	Company
	ServiceMain
	ExcelAnalysis
	Object
}

func NewService(repos *repository.Repository) *Service {
	tokenService := NewTokenService(repos.Role, repos.User, repos.AuthType)

	return &Service{
		Token:         tokenService,
		Authorization: NewAuthService(repos.Authorization, *tokenService),
		User:          NewUserService(repos.User),
		Admin:         NewAdminService(repos.Admin),
		Domain:        NewDomainService(repos.Domain),
		Role:          NewRoleService(repos.Role),
		Project:       NewProjectService(repos.Project),
		Company:       NewCompanyService(repos.Company),
		ServiceMain:   NewServiceMainService(repos.ServiceMain),
		ExcelAnalysis: NewExcelAnalysisService(repos.ExcelAnalysis),
		Object:        NewObjectService(repos.Object),
	}
}
