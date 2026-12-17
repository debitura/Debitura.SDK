# DebituraDomainServicesCompanyLookupsDebtorFoundDetailsDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**company_registration_number** | [**DebituraDomainServicesCompanyLookupsFoundDetailDto**](DebituraDomainServicesCompanyLookupsFoundDetailDto.md) |  | [optional] 
**company_status** | [**DebituraDomainServicesCompanyLookupsFoundDetailDto**](DebituraDomainServicesCompanyLookupsFoundDetailDto.md) |  | [optional] 
**website** | [**DebituraDomainServicesCompanyLookupsFoundDetailDto**](DebituraDomainServicesCompanyLookupsFoundDetailDto.md) |  | [optional] 
**phone** | [**DebituraDomainServicesCompanyLookupsFoundDetailDto**](DebituraDomainServicesCompanyLookupsFoundDetailDto.md) |  | [optional] 
**email** | [**DebituraDomainServicesCompanyLookupsFoundDetailDto**](DebituraDomainServicesCompanyLookupsFoundDetailDto.md) |  | [optional] 
**contact_person** | [**DebituraDomainServicesCompanyLookupsFoundDetailDto**](DebituraDomainServicesCompanyLookupsFoundDetailDto.md) |  | [optional] 
**additional_emails** | [**List[DebituraDomainServicesCompanyLookupsFoundDetailDto]**](DebituraDomainServicesCompanyLookupsFoundDetailDto.md) |  | [optional] 
**additional_phones** | [**List[DebituraDomainServicesCompanyLookupsFoundDetailDto]**](DebituraDomainServicesCompanyLookupsFoundDetailDto.md) |  | [optional] 
**additional_contact_persons** | [**List[DebituraDomainServicesCompanyLookupsFoundDetailDto]**](DebituraDomainServicesCompanyLookupsFoundDetailDto.md) |  | [optional] 

## Example

```python
from debitura_debt_collection.models.debitura_domain_services_company_lookups_debtor_found_details_dto import DebituraDomainServicesCompanyLookupsDebtorFoundDetailsDto

# TODO update the JSON string below
json = "{}"
# create an instance of DebituraDomainServicesCompanyLookupsDebtorFoundDetailsDto from a JSON string
debitura_domain_services_company_lookups_debtor_found_details_dto_instance = DebituraDomainServicesCompanyLookupsDebtorFoundDetailsDto.from_json(json)
# print the JSON string representation of the object
print(DebituraDomainServicesCompanyLookupsDebtorFoundDetailsDto.to_json())

# convert the object into a dict
debitura_domain_services_company_lookups_debtor_found_details_dto_dict = debitura_domain_services_company_lookups_debtor_found_details_dto_instance.to_dict()
# create an instance of DebituraDomainServicesCompanyLookupsDebtorFoundDetailsDto from a dict
debitura_domain_services_company_lookups_debtor_found_details_dto_from_dict = DebituraDomainServicesCompanyLookupsDebtorFoundDetailsDto.from_dict(debitura_domain_services_company_lookups_debtor_found_details_dto_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


