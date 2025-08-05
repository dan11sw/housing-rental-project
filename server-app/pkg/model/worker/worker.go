package worker

import (
	companyModel "main-server/pkg/model/company"
	projectModel "main-server/pkg/model/project"
)

type WorkerModel struct {
	Worker   *WorkerDbModel                `json:"worker"`
	Company  *companyModel.CompanyDbModel  `json:"company"`
	Projects *projectModel.ProjectDbDataEx `json:"projects"`
}
