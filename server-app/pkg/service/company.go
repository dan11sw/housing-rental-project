package service

import (
	companyModel "main-server/pkg/model/company"
	userModel "main-server/pkg/model/user"
	repository "main-server/pkg/repository"
)

type CompanyService struct {
	repo repository.Company
}

func NewCompanyService(repo repository.Company) *CompanyService {
	return &CompanyService{
		repo: repo,
	}
}

func (s *CompanyService) GetManagers(userId, domainId int, data companyModel.ManagerCountModel) (companyModel.ManagerAnyCountModel, error) {
	return s.repo.GetManagers(userId, domainId, data)
}

func (s *CompanyService) CompanyUpdateImage(user userModel.UserIdentityModel, data companyModel.CompanyImageModel) (companyModel.CompanyImageModel, error) {
	return s.repo.CompanyUpdateImage(user, data)
}

func (s *CompanyService) CompanyUpdate(user userModel.UserIdentityModel, data companyModel.CompanyUpdateModel) (companyModel.CompanyUpdateModel, error) {
	return s.repo.CompanyUpdate(user, data)
}

func (s *CompanyService) GetManager(user userModel.UserIdentityModel, data companyModel.ManagerUuidModel) (companyModel.ManagerCompanyModel, error) {
	return s.repo.GetManager(user, data)
}

func (s *CompanyService) GetAll(data *companyModel.CompanyLimitModel) (companyModel.CompanyListModel, error) {
	return s.repo.GetAll(data)
}
