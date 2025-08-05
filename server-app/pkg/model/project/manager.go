package project

type ManagerInfoModel struct {
	Email string `json:"email" db:"email"`
}

type ManagerModel struct {
	Uuid       string `json:"uuid" db:"uuid"`
	Email      string `json:"email" db:"email"`
	Nickname   string `json:"nickname" db:"nickname"`
	Name       string `json:"name" db:"name"`
	Surname    string `json:"surname" db:"surname"`
	Patronymic string `json:"patronymic" db:"patronymic"`
	Avatar     string `json:"avatar" db:"avatar"`
}
