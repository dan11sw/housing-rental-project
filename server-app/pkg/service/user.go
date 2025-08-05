package service

import (
	apartmentModel "main-server/pkg/model/apartment"
	companyModel "main-server/pkg/model/company"
	objectModel "main-server/pkg/model/object"
	projectModel "main-server/pkg/model/project"
	rbacModel "main-server/pkg/model/rbac"
	resourceModel "main-server/pkg/model/resource"
	userModel "main-server/pkg/model/user"
	repository "main-server/pkg/repository"

	"github.com/gin-gonic/gin"
)

type UserService struct {
	repo repository.User
}

func NewUserService(repo repository.User) *UserService {
	return &UserService{
		repo: repo,
	}
}

func (s *UserService) GetProfile(c *gin.Context) (userModel.UserProfileModel, error) {
	return s.repo.GetProfile(c)
}

func (s *UserService) UpdateProfile(c *gin.Context, data userModel.UserProfileUpdateDataModel) (userModel.UserDataDbModel, error) {
	return s.repo.UpdateProfile(c, data)
}

func (s *UserService) UpdateProfileImage(userIdentity *userModel.UserIdentityModel, resource *resourceModel.ImageModel) (*resourceModel.ImageModel, error) {
	return s.repo.UpdateProfileImage(userIdentity, resource)
}

func (s *UserService) GetUserCompany(userIdentity *userModel.UserIdentityModel) (companyModel.CompanyInfoModelEx, error) {
	return s.repo.GetUserCompany(userIdentity)
}

func (s *UserService) AccessCheck(userId, domainId int, value rbacModel.RoleValueModel) (bool, error) {
	return s.repo.AccessCheck(userId, domainId, value)
}

func (s *UserService) GetAllRoles(user userModel.UserIdentityModel) (*userModel.UserRoleModel, error) {
	return s.repo.GetAllRoles(user)
}

func (s *UserService) GetProjects(data projectModel.ProjectCountModel) (projectModel.ProjectAnyCountModel, error) {
	return s.repo.GetProjects(data)
}

func (s *UserService) GetProject(data projectModel.ProjectUuidModel) (projectModel.ProjectLowInfoModel, error) {
	return s.repo.GetProject(data)
}

func (s *UserService) GetBuilders(data companyModel.CompanyCountModel) (companyModel.CompanyAnyCountModel, error) {
	return s.repo.GetBuilders(data)
}

func (s *UserService) GetObject(data objectModel.ObjectUuidModel) (objectModel.EntityModel, error) {
	return s.repo.GetObject(data)
}

func (s *UserService) GetApartment(data apartmentModel.ApartmentUuidModel) (apartmentModel.ApartmentModel, error) {
	return s.repo.GetApartment(data)
}

func (s *UserService) GetBuilder(data companyModel.CompanyUuidModel) (companyModel.CompanyGetResponse, error) {
	return s.repo.GetBuilder(data)
}

func (s *UserService) GetShortBuilders() ([]companyModel.CompanyShortModel, error) {
	return s.repo.GetShortBuilders()
}

func (s *UserService) GetSubjectFilter(data userModel.MapFilterModel) (userModel.MapFilterGetResponse, error) {
	return s.repo.GetSubjectFilter(data)
}
