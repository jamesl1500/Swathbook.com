# Enums shared by the users model (database) and schemas (API).
# Kept in their own file so importing the schemas doesn't pull in the database engine.
from enum import StrEnum


class UserType(StrEnum):
    BUSINESS_OWNER = "business_owner"
    BUSINESS_EMPLOYEE = "business_employee"
    CUSTOMER = "customer"
    ADMIN = "admin"
