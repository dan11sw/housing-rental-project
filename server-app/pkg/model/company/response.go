package company

type CompanyCreateResponse struct {
	Title            string   `json:"title" binding:"required"`
	Phone            string   `json:"phone" binding:"required"`
	EmailCompany     string   `json:"email_company" binding:"required"`
	UuidAdmin        string   `json:"uuid_admin" binding:"required"`
	YearFoundation   int      `json:"year_foundation" binding:"required"`
	RegionCollection []string `json:"region_collection" bingind:"required"`
}

type Region struct {
	Name string  `json:"title" binding:"required"`
	City string  `json:"city" binding:"required"`
	Lat  float64 `json:"lat" binding:"required"`
	Lng  float64 `json:"lng" binding:"required"`
}
