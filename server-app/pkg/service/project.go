package service

import (
	apartmentModel "main-server/pkg/model/apartment"
	objectModel "main-server/pkg/model/object"
	projectModel "main-server/pkg/model/project"
	"main-server/pkg/model/user"
	userModel "main-server/pkg/model/user"
	repository "main-server/pkg/repository"
)

type ProjectService struct {
	repo repository.Project
}

func NewProjectService(repo repository.Project) *ProjectService {
	return &ProjectService{
		repo: repo,
	}
}

func (s *ProjectService) CreateProject(userIdentity *user.UserIdentityModel, data projectModel.ProjectCreateModel) (projectModel.ProjectCreateModel, error) {
	return s.repo.CreateProject(userIdentity, data)
}

func (s *ProjectService) DeleteProject(userIdentity *user.UserIdentityModel, data projectModel.ProjectDeleteModel) (projectModel.ProjectDeleteModel, error) {
	return s.repo.DeleteProject(userIdentity, data)
}

func (s *ProjectService) ProjectUpdate(user userModel.UserIdentityModel, data projectModel.ProjectUpdateModel) (projectModel.ProjectUpdateModel, error) {
	return s.repo.ProjectUpdate(user, data)
}

func (s *ProjectService) ProjectUpdateImage(userId, domainId int, data projectModel.ProjectImgModel) (projectModel.ProjectImgModel, error) {
	return s.repo.ProjectUpdateImage(userId, domainId, data)
}

func (s *ProjectService) GetProject(userId, domainId int, data projectModel.ProjectUuidModel) (projectModel.ProjectLowInfoModel, error) {
	return s.repo.GetProject(userId, domainId, data)
}

func (s *ProjectService) GetProjects(userId, domainId int, data projectModel.ProjectCountModel) (projectModel.ProjectAnyCountModel, error) {
	return s.repo.GetProjects(userId, domainId, data)
}

func (s *ProjectService) CreateObject(userIdentity *user.UserIdentityModel, data objectModel.ObjectCreateModel) (objectModel.ObjectCreateModel, error) {
	return s.repo.CreateObject(userIdentity, data)
}

func (s *ProjectService) EditObject(userIdentity *user.UserIdentityModel, data objectModel.ObjectUpdateModel) (objectModel.ObjectUpdateModel, error) {
	return s.repo.EditObject(userIdentity, data)
}

func (s *ProjectService) AddImageObject(userIdentity *user.UserIdentityModel, data objectModel.ObjectImgModel) (objectModel.ObjectImgModel, error) {
	return s.repo.AddImageObject(userIdentity, data)
}

func (s *ProjectService) CreateApartment(userIdentity *user.UserIdentityModel, data apartmentModel.ApartmentCreateModel) (apartmentModel.ApartmentCreateModel, error) {
	return s.repo.CreateApartment(userIdentity, data)
}

func (s *ProjectService) DeleteApartment(userIdentity *user.UserIdentityModel, data apartmentModel.ApartmentDeleteModel) (apartmentModel.ApartmentDeleteModel, error) {
	return s.repo.DeleteApartment(userIdentity, data)
}

func (s *ProjectService) AddImageApartment(userIdentity *user.UserIdentityModel, data apartmentModel.ApartmentImgModel) (apartmentModel.ApartmentImgModel, error) {
	return s.repo.AddImageApartment(userIdentity, data)
}

func (s *ProjectService) DeleteImageObject(userIdentity *user.UserIdentityModel, data objectModel.ObjectImgUuidModel) (objectModel.ObjectImgUuidModel, error) {
	return s.repo.DeleteImageObject(userIdentity, data)
}

func (s *ProjectService) UpdateApartment(userIdentity *user.UserIdentityModel, data apartmentModel.ApartmentUpdateModel) (apartmentModel.ApartmentUpdateModel, error) {
	return s.repo.UpdateApartment(userIdentity, data)
}

func (s *ProjectService) DeleteImageApartment(userIdentity *user.UserIdentityModel, data apartmentModel.ApartmentImgUuidModel) (apartmentModel.ApartmentImgUuidModel, error) {
	return s.repo.DeleteImageApartment(userIdentity, data)
}

func (s *ProjectService) DeleteObject(userIdentity *user.UserIdentityModel, data objectModel.ObjectDeleteModel) (objectModel.ObjectDeleteModel, error) {
	return s.repo.DeleteObject(userIdentity, data)
}
