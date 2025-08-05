package company

import "errors"

func (h *CompanyHandler) hasRolesWithSubject(userId, domainId int, subjectId string, roles []string) error {
	count := 0

	for _, item := range roles {
		flag, err := h.services.HasRoleWithSubject(userId, domainId, item, subjectId)
		if err != nil {
			return err
		}

		if flag {
			count++
		}
	}

	if count == 0 {
		return errors.New("Ошибка: нет доступа")
	}

	return nil
}
